import express from 'express';
import admin from 'firebase-admin';
import { randomUUID } from 'node:crypto';
import { existsSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const envFilePath = path.join(__dirname, '.env');
if (existsSync(envFilePath)) process.loadEnvFile(envFilePath);

const app = express();
app.set('trust proxy', 1);
app.use(express.json({ limit: '600kb' }));

const serviceAccountJson = process.env.FIREBASE_SERVICE_ACCOUNT_JSON;
const environmentServiceAccount = (() => {
    const project = process.env.FIREBASE_PROJECT_ID?.trim();
    const clientEmail = process.env.FIREBASE_CLIENT_EMAIL?.trim();
    const privateKey = process.env.FIREBASE_PRIVATE_KEY?.replace(/\\n/g, '\n').trim();
    return project && clientEmail && privateKey
        ? { project_id: project, client_email: clientEmail, private_key: privateKey }
        : null;
})();
const serviceAccount = serviceAccountJson ? JSON.parse(serviceAccountJson) : environmentServiceAccount;
const projectId = serviceAccount?.project_id ||
    process.env.FIREBASE_PROJECT_ID?.trim() ||
    process.env.GOOGLE_CLOUD_PROJECT ||
    process.env.GCLOUD_PROJECT ||
    process.env.VITE_FIREBASE_PROJECT_ID;

if (!admin.apps.length) {
    admin.initializeApp({
        credential: serviceAccount
            ? admin.credential.cert(serviceAccount)
            : admin.credential.applicationDefault(),
        ...(projectId ? { projectId } : {})
    });
}

const PRIMARY_ADMIN_EMAIL = 'momenhilal6942@gmail.com';
const firestore = admin.firestore();
const adsCollection = firestore.collection('ads');
const adPackages = Object.freeze({
    top_banner: Object.freeze({ label: 'شريط إعلاني علوي', prices: Object.freeze({ 7: 200, 14: 360, 30: 650 }) }),
    featured_card: Object.freeze({ label: 'بطاقة مميزة', prices: Object.freeze({ 7: 120, 14: 220, 30: 400 }) })
});
const adRequestWindows = new Map();
const geminiApiKey = process.env.GEMINI_API_KEY?.trim() || '';
if (!geminiApiKey) {
    console.warn('[AI] GEMINI_API_KEY is not configured; Gemini services are disabled.');
}
const geminiRequestWindows = new Map();
const GEMINI_REQUEST_LIMIT = 10;
const GEMINI_REQUEST_WINDOW_MS = 60_000;
let geminiQuotaCooldownUntil = 0;

function consumeAdRequestLimit(request, action, limit, windowMs) {
    const address = request.ip || request.socket.remoteAddress || 'unknown';
    const key = `${action}:${address}`;
    const now = Date.now();
    const currentWindow = adRequestWindows.get(key);
    if (!currentWindow || currentWindow.resetAt <= now) {
        adRequestWindows.set(key, { count: 1, resetAt: now + windowMs });
    } else if (currentWindow.count >= limit) {
        return Math.ceil((currentWindow.resetAt - now) / 1000);
    } else {
        currentWindow.count += 1;
    }

    if (adRequestWindows.size > 2000) {
        for (const [windowKey, window] of adRequestWindows) {
            if (window.resetAt <= now) adRequestWindows.delete(windowKey);
        }
    }
    return 0;
}

function adRateLimitMiddleware(action, limit, windowMs) {
    return (request, response, next) => {
        const retryAfterSeconds = consumeAdRequestLimit(request, action, limit, windowMs);
        if (retryAfterSeconds) {
            response.set('Retry-After', String(retryAfterSeconds));
            return response.status(429).json({ error: 'تم تجاوز عدد محاولات الإعلان. حاول مجدداً لاحقاً.' });
        }
        return next();
    };
}

function cleanAdText(value, maxLength) {
    if (typeof value !== 'string') return null;
    const text = value.normalize('NFKC').replace(/[\u0000-\u001f\u007f]/g, '').trim();
    return text && text.length <= maxLength ? text : null;
}

function isSafeHttpsUrl(value, maxLength = 2048) {
    if (typeof value !== 'string' || value.length > maxLength) return false;
    try {
        const url = new URL(value);
        const hostname = url.hostname.toLowerCase().replace(/^\[|\]$/g, '');
        const ipv4 = hostname.split('.').map(Number);
        const isPrivateIpv4 = ipv4.length === 4 && ipv4.every(part => Number.isInteger(part) && part >= 0 && part <= 255) &&
            (ipv4[0] === 10 ||
                ipv4[0] === 127 ||
                (ipv4[0] === 169 && ipv4[1] === 254) ||
                (ipv4[0] === 172 && ipv4[1] >= 16 && ipv4[1] <= 31) ||
                (ipv4[0] === 192 && ipv4[1] === 168));
        const isPrivateIpv6 = hostname.includes(':') &&
            (hostname === '::1' || hostname.startsWith('::ffff:') ||
                /^f[cd][0-9a-f]{2}:/i.test(hostname) || /^fe80:/i.test(hostname));
        return url.protocol === 'https:' &&
            !url.username &&
            !url.password &&
            hostname !== 'localhost' &&
            !hostname.endsWith('.localhost') &&
            !hostname.endsWith('.local') &&
            !isPrivateIpv4 &&
            !isPrivateIpv6;
    } catch {
        return false;
    }
}

const MAX_AD_IMAGE_BYTES = 360 * 1024;
const MAX_AD_IMAGE_DATA_URL_LENGTH = 500 * 1024;
const adImageTypes = new Map([
    ['image/jpeg', buffer => buffer.length >= 3 && buffer[0] === 0xff && buffer[1] === 0xd8 && buffer[2] === 0xff],
    ['image/jpg', buffer => buffer.length >= 3 && buffer[0] === 0xff && buffer[1] === 0xd8 && buffer[2] === 0xff],
    ['image/png', buffer => buffer.length >= 8 && buffer.subarray(0, 8).equals(Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]))],
    ['image/webp', buffer => buffer.length >= 12 && buffer.toString('ascii', 0, 4) === 'RIFF' && buffer.toString('ascii', 8, 12) === 'WEBP'],
    ['image/gif', buffer => buffer.length >= 6 && ['GIF87a', 'GIF89a'].includes(buffer.toString('ascii', 0, 6))]
]);

function isValidAdImageDataUrl(value) {
    if (typeof value !== 'string' || value.length > MAX_AD_IMAGE_DATA_URL_LENGTH) return false;
    const match = /^data:(image\/(?:jpeg|jpg|png|webp|gif));base64,([A-Za-z0-9+/]+={0,2})$/i.exec(value);
    if (!match) return false;
    const contentType = match[1].toLowerCase();
    const encodedImage = match[2];
    const imageBuffer = Buffer.from(encodedImage, 'base64');
    return imageBuffer.length > 0 &&
        imageBuffer.length <= MAX_AD_IMAGE_BYTES &&
        imageBuffer.toString('base64') === encodedImage &&
        adImageTypes.get(contentType)?.(imageBuffer) === true;
}

function isSafeAdImageUrl(value) {
    return isSafeHttpsUrl(value) || isValidAdImageDataUrl(value);
}

function getAdsPaymentInstructions() {
    const normalizePhone = value => {
        const phone = String(value || '').trim().replace(/[()\s-]/g, '');
        if (/^01[0125]\d{8}$/.test(phone)) return phone;
        return /^\+?[1-9]\d{7,14}$/.test(phone) ? phone.replace(/^\+/, '') : null;
    };
    const vodafoneCashNumber = normalizePhone(process.env.ADS_VODAFONE_CASH_NUMBER || '01096429739');
    const instaPayRecipient = String(process.env.ADS_INSTAPAY_RECIPIENT || '01096429739').trim();
    const validInstaPayRecipient = /^(?:[A-Z0-9._-]{3,30}@instapay|01[0125]\d{8}|\+?[1-9]\d{7,14})$/i.test(instaPayRecipient)
        ? instaPayRecipient
        : null;
    const whatsappNumber = normalizePhone(process.env.ADS_WHATSAPP_NUMBER) || '201024863950';
    return { vodafoneCashNumber, instaPayRecipient: validInstaPayRecipient, whatsappNumber };
}

function timestampToIso(value) {
    return value && typeof value.toDate === 'function' ? value.toDate().toISOString() : null;
}

function serializeAd(document, now = Date.now()) {
    const data = document.data();
    const expiresAt = data.expiresAt;
    const expired = data.status === 'approved' &&
        expiresAt &&
        typeof expiresAt.toMillis === 'function' &&
        expiresAt.toMillis() <= now;
    return {
        ...data,
        id: document.id,
        status: expired ? 'expired' : data.status,
        createdAt: timestampToIso(data.createdAt),
        approvedAt: timestampToIso(data.approvedAt),
        expiresAt: timestampToIso(expiresAt),
        pausedAt: timestampToIso(data.pausedAt)
    };
}

function getGeminiRetryAfterSeconds(upstreamResponse, result) {
    const retryAfterHeader = upstreamResponse.headers.get('retry-after');
    const retryAfterSeconds = Number(retryAfterHeader);
    if (Number.isFinite(retryAfterSeconds) && retryAfterSeconds > 0) {
        return Math.ceil(retryAfterSeconds);
    }

    const retryAt = Date.parse(retryAfterHeader || '');
    if (Number.isFinite(retryAt) && retryAt > Date.now()) {
        return Math.ceil((retryAt - Date.now()) / 1000);
    }

    const retryInfo = result?.error?.details?.find(detail =>
        String(detail['@type'] || '').endsWith('google.rpc.RetryInfo')
    )?.retryDelay;
    const retryDelaySeconds = Number.parseFloat(String(retryInfo || '').replace(/s$/, ''));
    if (Number.isFinite(retryDelaySeconds) && retryDelaySeconds > 0) {
        return Math.ceil(retryDelaySeconds);
    }

    const retryMessage = String(result?.error?.message || '').match(/retry in\s+(\d+(?:\.\d+)?)s/i);
    return retryMessage ? Math.max(1, Math.ceil(Number(retryMessage[1]))) : 60;
}

function consumeGeminiRequest(ipAddress) {
    const now = Date.now();
    const currentWindow = geminiRequestWindows.get(ipAddress);
    if (!currentWindow || currentWindow.resetAt <= now) {
        geminiRequestWindows.set(ipAddress, { count: 1, resetAt: now + GEMINI_REQUEST_WINDOW_MS });
    } else if (currentWindow.count >= GEMINI_REQUEST_LIMIT) {
        return Math.ceil((currentWindow.resetAt - now) / 1000);
    } else {
        currentWindow.count += 1;
    }

    if (geminiRequestWindows.size > 1000) {
        for (const [ip, window] of geminiRequestWindows) {
            if (window.resetAt <= now) geminiRequestWindows.delete(ip);
        }
    }
    return 0;
}

app.post('/api/ai/generate', async (request, response) => {
    const prompt = typeof request.body?.prompt === 'string' ? request.body.prompt.trim() : '';
    if (!prompt || prompt.length > 16_000) {
        return response.status(400).json({ error: 'نص الطلب غير صالح.' });
    }
    if (!geminiApiKey) {
        return response.status(503).json({ error: 'خدمة الاقتراحات الذكية غير مهيأة على الخادم.' });
    }

    const quotaCooldownSeconds = Math.ceil((geminiQuotaCooldownUntil - Date.now()) / 1000);
    if (quotaCooldownSeconds > 0) {
        response.set('Retry-After', String(quotaCooldownSeconds));
        return response.status(429).json({
            error: 'بلغت خدمة Gemini حد الاستخدام المؤقت؛ أوقفنا الطلبات حتى موعد إعادة المحاولة.',
            code: 'GEMINI_QUOTA_EXCEEDED',
            retryAfterSeconds: quotaCooldownSeconds
        });
    }

    const retryAfterSeconds = consumeGeminiRequest(request.ip || request.socket.remoteAddress || 'unknown');
    if (retryAfterSeconds) {
        response.set('Retry-After', String(retryAfterSeconds));
        return response.status(429).json({
            error: 'تم تجاوز الحد المؤقت لطلبات المساعد الذكي.',
            code: 'AI_RATE_LIMITED',
            retryAfterSeconds
        });
    }

    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 20_000);
    try {
        const upstreamResponse = await fetch(
            'https://generativelanguage.googleapis.com/v1beta/models/gemini-3.6-flash:generateContent',
            {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'x-goog-api-key': geminiApiKey
                },
                body: JSON.stringify({ contents: [{ parts: [{ text: prompt }] }] }),
                signal: controller.signal
            }
        );
        const result = await upstreamResponse.json().catch(() => null);
        if (upstreamResponse.status === 429) {
            const retryAfter = getGeminiRetryAfterSeconds(upstreamResponse, result);
            geminiQuotaCooldownUntil = Math.max(
                geminiQuotaCooldownUntil,
                Date.now() + retryAfter * 1000
            );
            response.set('Retry-After', String(retryAfter));
            return response.status(429).json({
                error: 'بلغت خدمة Gemini حد الاستخدام المؤقت؛ تحقق من الحصة المتاحة ثم أعد المحاولة.',
                code: 'GEMINI_QUOTA_EXCEEDED',
                retryAfterSeconds: retryAfter
            });
        }
        if (!upstreamResponse.ok) {
            console.error(`Gemini request failed with status ${upstreamResponse.status}.`);
            return response.status(502).json({ error: 'تعذر إنشاء الاقتراحات الذكية حالياً.' });
        }

        const text = result?.candidates?.[0]?.content?.parts?.[0]?.text?.trim();
        if (!text) return response.status(502).json({ error: 'لم تُرجع خدمة Gemini نصاً صالحاً.' });
        response.set('Cache-Control', 'no-store');
        return response.status(200).json({ text });
    } catch (error) {
        console.error('Gemini request failed:', error.name === 'AbortError' ? 'request timed out' : error.message);
        return response.status(error.name === 'AbortError' ? 504 : 502)
            .json({ error: 'تعذر الاتصال بخدمة الاقتراحات الذكية.' });
    } finally {
        clearTimeout(timeoutId);
    }
});

async function requireAdmin(request, response, next) {
    try {
        const authorization = request.headers.authorization || '';
        const token = authorization.startsWith('Bearer ')
            ? authorization.slice(7).trim()
            : '';
        if (!token) return response.status(401).json({ error: 'Authentication required.' });

        const decodedToken = await admin.auth().verifyIdToken(token);
        const roleDocument = await firestore.collection('users').doc(decodedToken.uid).get();
        const isAdmin = decodedToken.email?.toLowerCase() === PRIMARY_ADMIN_EMAIL
            || roleDocument.data()?.role === 'admin';

        if (!isAdmin) return response.status(403).json({ error: 'Admin access required.' });
        request.adminUid = decodedToken.uid;
        next();
    } catch (error) {
        console.error('Admin authorization failed:', error);
        return response.status(401).json({ error: 'Invalid or expired authentication token.' });
    }
}

function isCompletedOrder(order) {
    const status = String(order.status || '').trim().toLowerCase();
    const deliveryStage = String(order.deliveryStage || '').trim().toLowerCase();
    return status === 'completed' || status === 'delivered' || deliveryStage === 'delivered';
}

function isCountableOrder(order) {
    const returnStatus = String(order.returnRequest?.status || '').trim().toLowerCase();
    return isCompletedOrder(order) && !['approved', 'completed', 'returned', 'refunded'].includes(returnStatus);
}

function parseProductId(value) {
    if (typeof value !== 'string' || !/^[1-9]\d*$/.test(value)) return null;
    const productId = Number(value);
    return Number.isSafeInteger(productId) ? productId : null;
}

async function requireAuthenticatedUser(request, response, next) {
    try {
        const authorization = request.headers.authorization || '';
        const token = authorization.startsWith('Bearer ')
            ? authorization.slice(7).trim()
            : '';
        if (!token) return response.status(401).json({ error: 'يجب تسجيل الدخول أولاً.' });
        request.authUser = await admin.auth().verifyIdToken(token);
        return next();
    } catch (error) {
        console.error('User authorization failed:', error);
        return response.status(401).json({ error: 'انتهت صلاحية جلسة الدخول. سجّل الدخول مجدداً.' });
    }
}

app.get('/api/ads/packages', (_request, response) => {
    response.set('Cache-Control', 'no-store');
    return response.status(200).json({
        packages: adPackages,
        paymentInstructions: getAdsPaymentInstructions()
    });
});

app.post(
    '/api/ads/upload',
    adRateLimitMiddleware('upload', 10, 10 * 60_000),
    express.raw({ type: 'image/*', limit: '1.5mb' }),
    async (request, response) => {
        const contentType = String(request.get('content-type') || '').split(';')[0].trim().toLowerCase();
        const matchesImageType = adImageTypes.get(contentType);
        if (!matchesImageType || !Buffer.isBuffer(request.body) || !request.body.length ||
            !matchesImageType(request.body)) {
            return response.status(400).json({ error: 'ارفع صورة PNG أو JPEG أو WebP أو GIF صالحة.' });
        }
        if (request.body.length > MAX_AD_IMAGE_BYTES) {
            return response.status(413).json({ error: 'تعذر رفع الصورة بعد ضغطها؛ يجب ألا يتجاوز حجمها 360 كيلوبايت.' });
        }

        const imageUrl = `data:${contentType === 'image/jpg' ? 'image/jpeg' : contentType};base64,${request.body.toString('base64')}`;
        return response.status(201).json({ imageUrl });
    }
);

app.use('/api/ads/upload', (error, _request, response, next) => {
    if (error?.type === 'entity.too.large') {
        return response.status(413).json({ error: 'يجب ألا يتجاوز حجم الصورة الأصلية 1.5 ميجابايت.' });
    }
    if (error?.type === 'encoding.unsupported') {
        return response.status(415).json({ error: 'صيغة الصورة غير مدعومة.' });
    }
    return next(error);
});

app.post('/api/ads', async (request, response) => {
    const retryAfterSeconds = consumeAdRequestLimit(request, 'submit', 5, 10 * 60_000);
    if (retryAfterSeconds) {
        response.set('Retry-After', String(retryAfterSeconds));
        return response.status(429).json({ error: 'تم تجاوز عدد الطلبات. حاول مجدداً بعد قليل.' });
    }

    const body = request.body && typeof request.body === 'object' && !Array.isArray(request.body)
        ? request.body
        : {};
    const companyName = cleanAdText(body.companyName, 120);
    const contactName = cleanAdText(body.contactName, 100);
    const phone = cleanAdText(body.phone, 32);
    const email = cleanAdText(body.email, 254);
    const adTitle = cleanAdText(body.adTitle, 100);
    const adDescription = cleanAdText(body.adDescription, 800);
    const packageType = body.packageType;
    const durationDays = Number(body.durationDays);
    const packageDefinition = Object.prototype.hasOwnProperty.call(adPackages, packageType)
        ? adPackages[packageType]
        : null;
    const priceEGP = packageDefinition?.prices[durationDays];
    const phoneDigits = phone?.replace(/\D/g, '') || '';

    if (!companyName || !contactName || !phone || !/^\+?[0-9()\s-]+$/.test(phone) ||
        phoneDigits.length < 8 || phoneDigits.length > 15 ||
        !email || email.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ||
        !adTitle || !adDescription || adDescription.length < 10 ||
        !packageDefinition || !Number.isInteger(durationDays) || !priceEGP ||
        !isSafeAdImageUrl(body.imageUrl) || !isSafeHttpsUrl(body.targetUrl)) {
        return response.status(400).json({ error: 'راجع بيانات الشركة والتواصل والإعلان، واختر باقة صالحة وأضف رابطَي صورة ووجهة آمنين.' });
    }

    const id = randomUUID();
    const now = admin.firestore.Timestamp.now();
    const ad = {
        id,
        companyName,
        contactName,
        phone,
        email,
        packageType,
        durationDays,
        priceEGP,
        adTitle,
        adDescription,
        imageUrl: body.imageUrl.trim(),
        targetUrl: body.targetUrl.trim(),
        status: 'pending',
        impressions: 0,
        clicks: 0,
        createdAt: now,
        approvedAt: null,
        expiresAt: null,
        pausedAt: null,
        remainingDurationMs: null
    };

    try {
        await adsCollection.doc(id).create(ad);
        response.set('Cache-Control', 'no-store');
        return response.status(201).json({
            requestId: id,
            priceEGP,
            status: ad.status,
            paymentInstructions: getAdsPaymentInstructions()
        });
    } catch (error) {
        console.error('Advertising request creation failed:', error);
        return response.status(500).json({ error: 'تعذر حفظ طلب الإعلان حالياً. حاول مجدداً لاحقاً.' });
    }
});

app.get('/api/ads/active', async (_request, response) => {
    try {
        const now = admin.firestore.Timestamp.now();
        const snapshot = await adsCollection.where('status', '==', 'approved').get();
        const ads = snapshot.docs
            .filter(document => {
                const expiresAt = document.data().expiresAt;
                return expiresAt && typeof expiresAt.toMillis === 'function' &&
                    expiresAt.toMillis() > now.toMillis();
            })
            .map(document => {
                const data = document.data();
                return {
                    id: document.id,
                    packageType: data.packageType,
                    adTitle: data.adTitle,
                    adDescription: data.adDescription,
                    imageUrl: data.imageUrl,
                    targetUrl: data.targetUrl
                };
            })
            .sort((first, second) => Number(second.packageType === 'top_banner') - Number(first.packageType === 'top_banner'));
        response.set('Cache-Control', 'no-store');
        return response.status(200).json({ ads });
    } catch (error) {
        console.error('Active advertising query failed:', error);
        return response.status(503).json({ error: 'تعذر تحميل الإعلانات حالياً.' });
    }
});

app.post('/api/ads/:id/track', async (request, response) => {
    const retryAfterSeconds = consumeAdRequestLimit(request, 'track', 120, 60_000);
    if (retryAfterSeconds) {
        response.set('Retry-After', String(retryAfterSeconds));
        return response.status(429).json({ error: 'تم تجاوز عدد تحديثات الإعلانات مؤقتاً.' });
    }
    const eventType = request.body?.event;
    if (!['impression', 'click'].includes(eventType)) {
        return response.status(400).json({ error: 'نوع التفاعل غير صالح.' });
    }
    const id = request.params.id;
    if (!id || id.length > 128 || id.includes('/')) {
        return response.status(400).json({ error: 'معرّف الإعلان غير صالح.' });
    }

    try {
        const adRef = adsCollection.doc(id);
        const tracked = await firestore.runTransaction(async transaction => {
            const snapshot = await transaction.get(adRef);
            if (!snapshot.exists) return 'missing';
            const ad = snapshot.data();
            if (ad.status !== 'approved' || !ad.expiresAt ||
                typeof ad.expiresAt.toMillis !== 'function' ||
                ad.expiresAt.toMillis() <= Date.now()) {
                return 'inactive';
            }
            transaction.update(adRef, {
                [eventType === 'impression' ? 'impressions' : 'clicks']: admin.firestore.FieldValue.increment(1)
            });
            return 'tracked';
        });
        if (tracked === 'missing') return response.status(404).json({ error: 'الإعلان غير موجود.' });
        if (tracked === 'inactive') return response.status(410).json({ error: 'الإعلان غير نشط.' });
        return response.status(200).json({ success: true });
    } catch (error) {
        console.error(`Advertising ${eventType} tracking failed for ${id}:`, error);
        return response.status(503).json({ error: 'تعذر تسجيل تفاعل الإعلان.' });
    }
});

app.get('/api/admin/ads', requireAdmin, async (_request, response) => {
    try {
        const snapshot = await adsCollection.get();
        const now = Date.now();
        const expiredDocs = snapshot.docs.filter(document => {
            const ad = document.data();
            return ad.status === 'approved' &&
                ad.expiresAt &&
                typeof ad.expiresAt.toMillis === 'function' &&
                ad.expiresAt.toMillis() <= now;
        });
        for (let offset = 0; offset < expiredDocs.length; offset += 450) {
            const batch = firestore.batch();
            expiredDocs.slice(offset, offset + 450).forEach(document => {
                batch.update(document.ref, {
                    status: 'expired',
                    remainingDurationMs: null,
                    updatedAt: admin.firestore.FieldValue.serverTimestamp()
                });
            });
            await batch.commit();
        }
        response.set('Cache-Control', 'no-store');
        const ads = snapshot.docs.map(document => serializeAd(document, now))
            .sort((first, second) => Date.parse(second.createdAt || '') - Date.parse(first.createdAt || ''));
        return response.status(200).json({ ads });
    } catch (error) {
        console.error('Admin advertising query failed:', error);
        return response.status(503).json({ error: 'تعذر تحميل طلبات الإعلانات.' });
    }
});

app.patch('/api/admin/ads/:id/status', requireAdmin, async (request, response) => {
    const id = request.params.id;
    const nextStatus = request.body?.status;
    if (!id || id.length > 128 || id.includes('/') ||
        !['approved', 'rejected', 'paused'].includes(nextStatus)) {
        return response.status(400).json({ error: 'معرّف الإعلان أو الحالة غير صالح.' });
    }

    try {
        const adRef = adsCollection.doc(id);
        const result = await firestore.runTransaction(async transaction => {
            const snapshot = await transaction.get(adRef);
            if (!snapshot.exists) return null;
            const ad = snapshot.data();
            const now = admin.firestore.Timestamp.now();
            const updates = {
                status: nextStatus,
                updatedAt: admin.firestore.FieldValue.serverTimestamp()
            };
            if (nextStatus === 'approved') {
                if (ad.status === 'approved' && ad.expiresAt?.toMillis?.() > now.toMillis()) {
                    return { id, status: 'approved', unchanged: true };
                }
                const durationDays = Number(ad.durationDays);
                if (![7, 14, 30].includes(durationDays)) throw new Error('Stored ad duration is invalid.');
                const remainingDurationMs = ad.status === 'paused' &&
                    Number.isSafeInteger(ad.remainingDurationMs) &&
                    ad.remainingDurationMs > 0
                    ? ad.remainingDurationMs
                    : durationDays * 24 * 60 * 60 * 1000;
                updates.approvedAt = now;
                updates.expiresAt = admin.firestore.Timestamp.fromMillis(now.toMillis() + remainingDurationMs);
                updates.pausedAt = null;
                updates.remainingDurationMs = null;
            } else if (nextStatus === 'paused') {
                if (ad.status !== 'approved' || !ad.expiresAt?.toMillis?.() ||
                    ad.expiresAt.toMillis() <= now.toMillis()) {
                    return { error: 'only-active-ads-can-be-paused' };
                }
                updates.pausedAt = now;
                updates.remainingDurationMs = ad.expiresAt.toMillis() - now.toMillis();
                updates.expiresAt = null;
            } else {
                updates.approvedAt = null;
                updates.expiresAt = null;
                updates.pausedAt = null;
                updates.remainingDurationMs = null;
            }
            transaction.update(adRef, updates);
            return { id, status: nextStatus };
        });
        if (!result) return response.status(404).json({ error: 'طلب الإعلان غير موجود.' });
        if (result.error) return response.status(409).json({ error: 'لا يمكن إيقاف إعلان غير نشط.' });
        return response.status(200).json(result);
    } catch (error) {
        console.error(`Admin advertising status update failed for ${id}:`, error);
        return response.status(500).json({ error: 'تعذر تحديث حالة الإعلان.' });
    }
});

app.delete('/api/admin/ads/:id', requireAdmin, async (request, response) => {
    const id = request.params.id;
    if (!id || id.length > 128 || id.includes('/')) {
        return response.status(400).json({ error: 'معرّف الإعلان غير صالح.' });
    }
    try {
        const adRef = adsCollection.doc(id);
        const snapshot = await adRef.get();
        if (!snapshot.exists) return response.status(404).json({ error: 'طلب الإعلان غير موجود.' });
        await adRef.delete();
        return response.status(200).json({ success: true, id });
    } catch (error) {
        console.error(`Admin advertising deletion failed for ${id}:`, error);
        return response.status(500).json({ error: 'تعذر حذف طلب الإعلان.' });
    }
});

app.get('/api/products/:productId/sales', async (request, response) => {
    const productId = parseProductId(request.params.productId);
    if (productId === null) {
        return response.status(400).json({ error: 'معرّف المنتج غير صالح.' });
    }

    try {
        const orders = await firestore.collection('orders')
            .where('productId', '==', productId)
            .get();
        const soldCount = orders.docs.reduce((total, orderDocument) => {
            const order = orderDocument.data();
            if (!isCountableOrder(order)) return total;
            const quantity = Number(order.quantity);
            return Number.isSafeInteger(quantity) && quantity > 0 ? total + quantity : total;
        }, 0);
        if (!Number.isSafeInteger(soldCount)) throw new Error('Sold quantity exceeds the safe integer range.');
        response.set('Cache-Control', 'no-store');
        return response.status(200).json({ productId, soldCount });
    } catch (error) {
        console.error(`Product sales count query failed for ${productId}:`, error);
        const credentialsMissing = error.message?.includes('Could not load the default credentials');
        return response.status(credentialsMissing ? 503 : 500).json({
            error: credentialsMissing
                ? 'خدمة المبيعات غير مهيأة على الخادم. أعد تشغيلها بعد إعداد بيانات اعتماد Firebase Admin.'
                : 'تعذر تحميل عدد المبيعات حالياً.'
        });
    }
});

app.post('/api/products/:productId/reviews', requireAuthenticatedUser, async (request, response) => {
    const productId = parseProductId(request.params.productId);
    const rating = Number(request.body?.rating);
    const comment = typeof request.body?.comment === 'string' ? request.body.comment.trim() : '';
    if (productId === null) {
        return response.status(400).json({ error: 'معرّف المنتج غير صالح.' });
    }
    if (!Number.isInteger(rating) || rating < 1 || rating > 5) {
        return response.status(400).json({ error: 'اختر تقييماً من نجمة واحدة إلى 5 نجوم.' });
    }
    if (comment.length < 3 || comment.length > 1000) {
        return response.status(400).json({ error: 'يجب أن يتراوح نص المراجعة بين 3 و1000 حرف.' });
    }

    const uid = request.authUser.uid;
    try {
        const userOrders = await firestore.collection('orders')
            .where('userId', '==', uid)
            .get();
        const hasCompletedPurchase = userOrders.docs.some(orderDocument => {
            const order = orderDocument.data();
            return Number(order.productId) === productId && isCountableOrder(order);
        });
        if (!hasCompletedPurchase) {
            return response.status(403).json({ error: 'يمكن للمشترين الذين اكتمل طلبهم فقط تقييم هذا المنتج.' });
        }

        const userDocument = await firestore.collection('users').doc(uid).get();
        const profile = userDocument.data() || {};
        const email = String(request.authUser.email || '').trim();
        const customerName = String(profile.displayName || profile.name || request.authUser.name || email.split('@')[0] || '')
            .trim()
            .slice(0, 100);
        if (!customerName) {
            return response.status(400).json({ error: 'أكمل اسمك في ملف الحساب قبل إضافة مراجعة.' });
        }

        const ratingRef = firestore.collection('ratings').doc(`${uid}_${productId}`);
        const existingRating = await ratingRef.get();
        if (existingRating.exists && existingRating.data()?.userId !== uid) {
            return response.status(409).json({ error: 'تعذر حفظ التقييم بسبب تعارض في بياناته.' });
        }

        const ratingData = {
            productId,
            userId: uid,
            customerName,
            rating,
            comment,
            verifiedPurchase: true,
            updatedAt: admin.firestore.FieldValue.serverTimestamp(),
            createdAt: existingRating.exists && existingRating.data()?.createdAt
                ? existingRating.data().createdAt
                : admin.firestore.FieldValue.serverTimestamp()
        };
        await ratingRef.set(ratingData);
        return response.status(200).json({ success: true, verifiedPurchase: true });
    } catch (error) {
        console.error(`Verified product review write failed for ${productId}:`, error);
        return response.status(500).json({ error: 'تعذر حفظ المراجعة حالياً.' });
    }
});

app.delete('/api/admin/users/:uid', requireAdmin, async (request, response) => {
    const { uid } = request.params;
    if (!uid || uid.length > 128 || uid.includes('/') || uid.includes('..')) {
        return response.status(400).json({ error: 'Invalid user UID.' });
    }
    if (uid === request.adminUid) {
        return response.status(400).json({ error: 'You cannot delete the currently authenticated admin.' });
    }

    try {
        const userDocument = await firestore.collection('users').doc(uid).get();
        if (userDocument.exists && userDocument.data()?.email?.toLowerCase() === PRIMARY_ADMIN_EMAIL) {
            return response.status(403).json({ error: 'The primary administrator account is protected.' });
        }

        try {
            await admin.auth().deleteUser(uid);
        } catch (error) {
            if (error.code !== 'auth/user-not-found') throw error;
        }

        await firestore.collection('users').doc(uid).delete();
        return response.status(200).json({ success: true, uid });
    } catch (error) {
        console.error('Complete user deletion failed:', error);
        return response.status(500).json({ error: 'Failed to delete the user completely.' });
    }
});

app.use('/api', (_request, response) => {
    response.status(404).json({ error: 'API endpoint not found.' });
});

app.use(express.static(path.join(__dirname, 'dist')));
app.get('/{*path}', (_request, response) => {
    response.sendFile(path.join(__dirname, 'dist', 'index.html'));
});

const port = Number(process.env.PORT || 3000);
if (process.argv[1] === fileURLToPath(import.meta.url)) {
    app.listen(port, () => console.log(`Store server listening on port ${port}`));
}

export default app;

