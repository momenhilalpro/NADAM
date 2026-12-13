import express from 'express';
import admin from 'firebase-admin';
import { createHash, randomUUID } from 'node:crypto';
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
const subscriptionsCollection = firestore.collection('subscriptions');
const referralLinksCollection = firestore.collection('referral_links');
const newsletterSubscribersCollection = firestore.collection('newsletter_subscribers');
const auctionsCollection = firestore.collection('auctions');
const subscriptionPlans = Object.freeze({
    monthly: Object.freeze({
        planTitle: 'الباقة الشهرية VIP',
        durationDays: 30,
        priceEgp: 50,
        discountPercent: 10,
        freeShipping: true
    }),
    quarterly: Object.freeze({
        planTitle: 'باقة النخبة الربع سنوية',
        durationDays: 90,
        priceEgp: 130,
        discountPercent: 15,
        freeShipping: true
    })
});
const VIP_PAYMENT_NUMBER = '01096429739';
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

function auctionRateLimitMiddleware(action, limit, windowMs) {
    return (request, response, next) => {
        const retryAfterSeconds = consumeAdRequestLimit(request, `auction-${action}`, limit, windowMs);
        if (retryAfterSeconds) {
            response.set('Retry-After', String(retryAfterSeconds));
            return response.status(429).json({ error: 'تم تجاوز محاولات المزاد. حاول مجدداً بعد قليل.' });
        }
        return next();
    };
}

function cleanAdText(value, maxLength) {
    if (typeof value !== 'string') return null;
    const text = value.normalize('NFKC').replace(/[\u0000-\u001f\u007f]/g, '').trim();
    return text && text.length <= maxLength ? text : null;
}

function normalizeEgyptianPhone(value) {
    if (typeof value !== 'string') return null;
    const digits = value.normalize('NFKC')
        .replace(/[٠-٩]/g, digit => String('٠١٢٣٤٥٦٧٨٩'.indexOf(digit)))
        .replace(/\D/g, '');
    const localDigits = digits.startsWith('0020')
        ? `0${digits.slice(4)}`
        : digits.startsWith('20')
            ? `0${digits.slice(2)}`
            : digits;
    const normalized = /^1[0125]\d{8}$/.test(localDigits)
        ? `0${localDigits}`
        : localDigits;
    return /^01[0125]\d{8}$/.test(normalized) ? normalized : null;
}

function getSafeExternalUrl(value, allowedProtocols, maxLength = 2048) {
    if (typeof value !== 'string' || value.length > maxLength) return null;
    try {
        const url = new URL(value);
        const hostname = url.hostname.toLowerCase().replace(/^\[|\]$/g, '').replace(/\.$/, '');
        const ipv4 = hostname.split('.').map(Number);
        const isPrivateIpv4 = ipv4.length === 4 && ipv4.every(part => Number.isInteger(part) && part >= 0 && part <= 255) &&
            (ipv4[0] === 10 ||
                ipv4[0] === 127 ||
                (ipv4[0] === 169 && ipv4[1] === 254) ||
                (ipv4[0] === 172 && ipv4[1] >= 16 && ipv4[1] <= 31) ||
                (ipv4[0] === 192 && ipv4[1] === 168));
        const isPrivateIpv6 = hostname.includes(':') &&
            (hostname === '::' || hostname === '::1' || hostname.startsWith('::ffff:') ||
                /^f[cd][0-9a-f]{2}:/i.test(hostname) || /^fe80:/i.test(hostname));
        const isSafe = allowedProtocols.includes(url.protocol) &&
            !url.username &&
            !url.password &&
            hostname !== 'localhost' &&
            !hostname.endsWith('.localhost') &&
            !hostname.endsWith('.local') &&
            !isPrivateIpv4 &&
            !isPrivateIpv6;
        return isSafe ? url : null;
    } catch {
        return null;
    }
}

function isSafeHttpsUrl(value, maxLength = 2048) {
    return Boolean(getSafeExternalUrl(value, ['https:'], maxLength));
}

function getSafeReferralTargetUrl(value) {
    return getSafeExternalUrl(value, ['http:', 'https:'])?.href || null;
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

function getReferralLinkFields(body, partial = false) {
    if (!body || typeof body !== 'object' || Array.isArray(body)) return null;
    const fields = {};
    const hasField = key => Object.prototype.hasOwnProperty.call(body, key);
    const textFields = [
        ['title', 140, true],
        ['partnerName', 100, true],
        ['description', 1200, true],
        ['commissionLabel', 80, false],
        ['estimatedEarningPerClickOrSale', 160, false]
    ];

    for (const [key, maxLength, required] of textFields) {
        if (partial && !hasField(key)) continue;
        const value = body[key];
        if (!required && typeof value === 'string' && !value.trim()) {
            fields[key] = '';
            continue;
        }
        const text = cleanAdText(value, maxLength);
        if (!text && (required || value !== undefined)) return null;
        if (text) fields[key] = text;
    }

    if (!partial || hasField('targetUrl')) {
        const targetUrl = getSafeReferralTargetUrl(body.targetUrl);
        if (!targetUrl) return null;
        fields.targetUrl = targetUrl;
    }
    if (!partial || hasField('imageUrl')) {
        if (!isSafeAdImageUrl(body.imageUrl)) return null;
        fields.imageUrl = body.imageUrl;
    }
    if (!partial) {
        fields.isActive = typeof body.isActive === 'boolean' ? body.isActive : true;
        fields.homeFeatured = typeof body.homeFeatured === 'boolean' ? body.homeFeatured : false;
    } else if (hasField('isActive')) {
        if (typeof body.isActive !== 'boolean') return null;
        fields.isActive = body.isActive;
    }
    if (partial && hasField('homeFeatured')) {
        if (typeof body.homeFeatured !== 'boolean') return null;
        fields.homeFeatured = body.homeFeatured;
    }

    return Object.keys(fields).length ? fields : null;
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

function serializeReferralLink(document) {
    const data = document.data();
    return {
        id: document.id,
        title: data.title,
        partnerName: data.partnerName,
        description: data.description || '',
        imageUrl: data.imageUrl || '',
        targetUrl: data.targetUrl,
        commissionLabel: data.commissionLabel || '',
        clicksCount: Number.isSafeInteger(data.clicksCount) && data.clicksCount >= 0 ? data.clicksCount : 0,
        estimatedEarningPerClickOrSale: data.estimatedEarningPerClickOrSale || '',
        isActive: data.isActive === true,
        homeFeatured: data.homeFeatured === true,
        createdAt: timestampToIso(data.createdAt)
    };
}

function serializeSubscription(document, now = Date.now()) {
    const data = document.data();
    const expiresAt = data.expiresAt;
    const isExpired = data.status === 'active' &&
        expiresAt &&
        typeof expiresAt.toMillis === 'function' &&
        expiresAt.toMillis() <= now;
    return {
        id: document.id,
        customerName: data.customerName,
        phone: data.phone,
        planId: data.planId,
        planTitle: data.planTitle,
        priceEgp: data.priceEgp,
        discountPercent: data.discountPercent,
        freeShipping: data.freeShipping === true,
        paymentMethod: data.paymentMethod,
        receiptDataUrl: data.receiptDataUrl,
        status: isExpired ? 'expired' : data.status,
        createdAt: timestampToIso(data.createdAt),
        activatedAt: timestampToIso(data.activatedAt),
        expiresAt: timestampToIso(expiresAt)
    };
}

function getAuctionTimestampMillis(value) {
    if (value && typeof value.toMillis === 'function') return value.toMillis();
    const parsed = typeof value === 'string' || value instanceof Date
        ? Date.parse(value)
        : NaN;
    return Number.isFinite(parsed) ? parsed : null;
}

function auctionTimestampToIso(value) {
    const milliseconds = getAuctionTimestampMillis(value);
    return milliseconds === null ? null : new Date(milliseconds).toISOString();
}

function maskAuctionBidderName(value) {
    const name = typeof value === 'string' ? value.trim() : '';
    if (!name) return '';
    const parts = name.split(/\s+/);
    const firstName = Array.from(parts[0]).slice(0, 24).join('');
    if (parts.length > 1) {
        const secondInitial = Array.from(parts[1])[0] || '';
        return `${firstName} ${secondInitial}***`;
    }
    return `${Array.from(firstName).slice(0, 2).join('')}***`;
}

function serializePublicAuction(document, now = Date.now()) {
    const data = document.data();
    const endsAtMillis = getAuctionTimestampMillis(data.endsAt);
    const status = data.status === 'active' && endsAtMillis !== null && endsAtMillis <= now
        ? 'ended'
        : data.status;
    const bidsHistory = Array.isArray(data.bidsHistory) ? data.bidsHistory : [];
    return {
        id: document.id,
        title: data.title,
        description: data.description || '',
        condition: data.condition || '',
        imageUrl: data.imageUrl || '',
        startingPriceEgp: data.startingPriceEgp,
        currentBidEgp: data.currentBidEgp,
        minIncrementEgp: data.minIncrementEgp,
        highestBidderName: maskAuctionBidderName(data.highestBidderName),
        bidsCount: Number.isSafeInteger(data.bidsCount) && data.bidsCount >= 0
            ? data.bidsCount
            : bidsHistory.length,
        bidsHistory: bidsHistory.slice(-30).map(bid => ({
            maskedName: typeof bid.maskedName === 'string' ? bid.maskedName : 'مزايد',
            amountEgp: bid.amountEgp,
            createdAt: auctionTimestampToIso(bid.createdAt)
        })),
        winnerClaimStatus: data.winnerClaimStatus || 'unpaid',
        homeFeatured: data.homeFeatured === true,
        startsAt: auctionTimestampToIso(data.startsAt),
        endsAt: auctionTimestampToIso(data.endsAt),
        status
    };
}

function serializeAdminAuction(document) {
    const data = document.data();
    const bidsHistory = Array.isArray(data.bidsHistory) ? data.bidsHistory : [];
    return {
        id: document.id,
        title: data.title,
        description: data.description || '',
        condition: data.condition || '',
        imageUrl: data.imageUrl || '',
        startingPriceEgp: data.startingPriceEgp,
        currentBidEgp: data.currentBidEgp,
        minIncrementEgp: data.minIncrementEgp,
        highestBidderName: data.highestBidderName || '',
        highestBidderPhone: data.highestBidderPhone || '',
        bidsCount: Number.isSafeInteger(data.bidsCount) && data.bidsCount >= 0
            ? data.bidsCount
            : bidsHistory.length,
        bidsHistory: bidsHistory.map(bid => ({
            maskedName: typeof bid.maskedName === 'string' ? bid.maskedName : 'مزايد',
            amountEgp: bid.amountEgp,
            createdAt: auctionTimestampToIso(bid.createdAt)
        })),
        startsAt: auctionTimestampToIso(data.startsAt),
        endsAt: auctionTimestampToIso(data.endsAt),
        status: data.status,
        winnerClaimReceiptDataUrl: data.winnerClaimReceiptDataUrl || '',
        winnerClaimStatus: data.winnerClaimStatus || 'unpaid',
        winnerClaimPaymentMethod: data.winnerClaimPaymentMethod || '',
        winnerClaimDeliveryAddress: data.winnerClaimDeliveryAddress || '',
        winnerClaimSubmittedAt: auctionTimestampToIso(data.winnerClaimSubmittedAt),
        winnerClaimPaidAt: auctionTimestampToIso(data.winnerClaimPaidAt),
        homeFeatured: data.homeFeatured === true,
        createdAt: auctionTimestampToIso(data.createdAt)
    };
}

function getAuctionCreateFields(body) {
    if (!body || typeof body !== 'object' || Array.isArray(body)) return null;
    const title = cleanAdText(body.title, 140);
    const description = cleanAdText(body.description, 1200);
    const condition = cleanAdText(body.condition, 80);
    const imageUrl = typeof body.imageUrl === 'string' ? body.imageUrl.trim() : '';
    const startingPriceEgp = Number(body.startingPriceEgp);
    const minIncrementEgp = Number(body.minIncrementEgp);
    const now = Date.now();
    const endsAtMillis = typeof body.endsAt === 'string' && body.endsAt.trim()
        ? Date.parse(body.endsAt)
        : now + Number(body.durationHours) * 60 * 60 * 1000;

    if (!title || !description || !condition || !isSafeAdImageUrl(imageUrl) ||
        !Number.isSafeInteger(startingPriceEgp) || startingPriceEgp < 1 || startingPriceEgp > 100_000_000 ||
        !Number.isSafeInteger(minIncrementEgp) || minIncrementEgp < 1 || minIncrementEgp > 1_000_000 ||
        !Number.isFinite(endsAtMillis) || endsAtMillis <= now ||
        endsAtMillis > now + 90 * 24 * 60 * 60 * 1000) {
        return null;
    }

    return {
        title,
        description,
        condition,
        imageUrl,
        startingPriceEgp,
        currentBidEgp: startingPriceEgp,
        minIncrementEgp,
        startsAt: admin.firestore.Timestamp.fromMillis(now),
        endsAt: admin.firestore.Timestamp.fromMillis(endsAtMillis)
    };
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
        homeFeatured: data.homeFeatured === true,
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

app.post('/api/subscriptions', async (request, response) => {
    const retryAfterSeconds = consumeAdRequestLimit(request, 'vip-subscription-submit', 5, 10 * 60_000);
    if (retryAfterSeconds) {
        response.set('Retry-After', String(retryAfterSeconds));
        return response.status(429).json({ error: 'تم تجاوز عدد طلبات الاشتراك. حاول مجدداً لاحقاً.' });
    }

    const body = request.body && typeof request.body === 'object' && !Array.isArray(request.body)
        ? request.body
        : {};
    const customerName = cleanAdText(body.customerName, 100);
    const phone = normalizeEgyptianPhone(body.phone);
    const plan = Object.prototype.hasOwnProperty.call(subscriptionPlans, body.planId)
        ? subscriptionPlans[body.planId]
        : null;
    const paymentMethod = body.paymentMethod;
    const receiptDataUrl = typeof body.receiptDataUrl === 'string' ? body.receiptDataUrl : '';
    if (!customerName || customerName.length < 2 || !phone || !plan ||
        !['vodafone_cash', 'instapay'].includes(paymentMethod) ||
        !isValidAdImageDataUrl(receiptDataUrl)) {
        return response.status(400).json({ error: 'راجع الاسم ورقم الهاتف والباقة وطريقة الدفع، وأرفق صورة إيصال صالحة.' });
    }

    const requestedFirebaseUid = typeof body.firebaseUid === 'string'
        ? body.firebaseUid.trim()
        : '';
    let id = randomUUID();
    let authenticatedUid = '';
    let authenticatedEmail = '';
    if (requestedFirebaseUid) {
        const authorization = request.headers.authorization || '';
        const token = authorization.startsWith('Bearer ') ? authorization.slice(7).trim() : '';
        if (!token || requestedFirebaseUid.length > 128 || requestedFirebaseUid.includes('/')) {
            return response.status(401).json({ error: 'يجب تسجيل الدخول بمستخدم صالح لمزامنة الاشتراك.' });
        }
        try {
            const decoded = await admin.auth().verifyIdToken(token);
            if (decoded.uid !== requestedFirebaseUid) {
                return response.status(403).json({ error: 'لا يمكنك مزامنة اشتراك لحساب آخر.' });
            }
            authenticatedUid = decoded.uid;
            authenticatedEmail = decoded.email || '';
            id = requestedFirebaseUid;
        } catch (error) {
            console.error('Firebase subscription sync authorization failed:', error);
            return response.status(401).json({ error: 'انتهت صلاحية جلسة الدخول. سجّل الدخول مجدداً.' });
        }
    }
    const subscription = {
        id,
        ...(authenticatedUid ? { userId: authenticatedUid } : {}),
        email: authenticatedEmail,
        customerName,
        phone,
        planId: body.planId,
        planTitle: plan.planTitle,
        priceEgp: plan.priceEgp,
        discountPercent: plan.discountPercent,
        freeShipping: plan.freeShipping,
        paymentMethod,
        receiptDataUrl,
        status: 'pending',
        createdAt: admin.firestore.Timestamp.now(),
        activatedAt: null,
        expiresAt: null
    };

    try {
        if (authenticatedUid) {
            const subscriptionRef = subscriptionsCollection.doc(id);
            const existing = await subscriptionRef.get();
            const existingData = existing.exists ? existing.data() : {};
            await subscriptionRef.set({
                ...subscription,
                status: existingData.status || 'pending',
                createdAt: existingData.createdAt || subscription.createdAt,
                activatedAt: existingData.activatedAt || null,
                expiresAt: existingData.expiresAt || null,
                updatedAt: admin.firestore.Timestamp.now()
            }, { merge: true });
        } else {
            await subscriptionsCollection.doc(id).create(subscription);
        }
        response.set('Cache-Control', 'no-store');
        return response.status(201).json({
            id,
            status: subscription.status,
            priceEgp: plan.priceEgp,
            paymentRecipient: VIP_PAYMENT_NUMBER
        });
    } catch (error) {
        console.error('VIP subscription request creation failed:', error);
        return response.status(503).json({ error: 'تعذر حفظ طلب الاشتراك حالياً. حاول مجدداً لاحقاً.' });
    }
});

app.get('/api/subscriptions/check', async (request, response) => {
    const phone = normalizeEgyptianPhone(request.query.phone);
    if (!phone) return response.status(400).json({ error: 'أدخل رقم هاتف مصرياً صحيحاً من 11 رقماً.' });

    try {
        const now = admin.firestore.Timestamp.now();
        const snapshot = await subscriptionsCollection.where('phone', '==', phone).get();
        const activeDocument = snapshot.docs
            .filter(document => {
                const data = document.data();
                return data.status === 'active' &&
                    data.expiresAt &&
                    typeof data.expiresAt.toMillis === 'function' &&
                    data.expiresAt.toMillis() > now.toMillis();
            })
            .sort((first, second) =>
                second.data().expiresAt.toMillis() - first.data().expiresAt.toMillis()
            )[0];
        response.set('Cache-Control', 'no-store');
        if (!activeDocument) return response.status(200).json({ active: false });

        const data = activeDocument.data();
        return response.status(200).json({
            active: true,
            subscription: {
                planId: data.planId,
                planTitle: data.planTitle,
                discountPercent: data.discountPercent,
                freeShipping: data.freeShipping === true,
                expiresAt: timestampToIso(data.expiresAt)
            }
        });
    } catch (error) {
        console.error('VIP subscription check failed:', error);
        return response.status(503).json({ error: 'تعذر التحقق من الاشتراك حالياً.' });
    }
});

app.post('/api/newsletter/subscribe', async (request, response) => {
    const email = typeof request.body?.email === 'string'
        ? request.body.email.trim().toLowerCase()
        : '';
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (email.length > 254 || !emailPattern.test(email)) {
        return response.status(400).json({ error: 'أدخل عنوان بريد إلكتروني صحيحاً.' });
    }

    const id = createHash('sha256').update(email).digest('hex');
    const subscriberRef = newsletterSubscribersCollection.doc(id);
    try {
        const created = await firestore.runTransaction(async transaction => {
            const existing = await transaction.get(subscriberRef);
            if (existing.exists) return false;
            transaction.create(subscriberRef, {
                id,
                email,
                source: 'storefront_newsletter',
                isActive: true,
                createdAt: admin.firestore.Timestamp.now()
            });
            return true;
        });
        response.set('Cache-Control', 'no-store');
        return response.status(created ? 201 : 200).json({
            success: true,
            alreadySubscribed: !created,
            message: created
                ? 'تم تسجيل بريدك في النشرة البريدية بنجاح.'
                : 'هذا البريد مسجل بالفعل في النشرة البريدية.'
        });
    } catch (error) {
        console.error('Newsletter subscription could not be saved:', error);
        return response.status(503).json({ error: 'تعذر تسجيل بريدك حالياً. حاول مرة أخرى لاحقاً.' });
    }
});

app.get('/api/admin/newsletter', requireAdmin, async (_request, response) => {
    try {
        const snapshot = await newsletterSubscribersCollection.orderBy('createdAt', 'desc').get();
        const subscribers = snapshot.docs.map(document => {
            const data = document.data();
            return {
                id: document.id,
                email: data.email,
                source: data.source,
                isActive: data.isActive === true,
                createdAt: timestampToIso(data.createdAt)
            };
        });
        response.set('Cache-Control', 'no-store');
        return response.status(200).json({ subscribers, totalCount: snapshot.size });
    } catch (error) {
        console.error('Admin newsletter subscribers could not be loaded:', error);
        return response.status(503).json({ error: 'تعذر تحميل مشتركي النشرة البريدية.' });
    }
});

app.get('/api/admin/subscriptions', requireAdmin, async (_request, response) => {
    try {
        const snapshot = await subscriptionsCollection.get();
        const now = admin.firestore.Timestamp.now();
        const expiredDocuments = snapshot.docs.filter(document => {
            const data = document.data();
            return data.status === 'active' &&
                data.expiresAt &&
                typeof data.expiresAt.toMillis === 'function' &&
                data.expiresAt.toMillis() <= now.toMillis();
        });
        for (let offset = 0; offset < expiredDocuments.length; offset += 450) {
            const batch = firestore.batch();
            expiredDocuments.slice(offset, offset + 450).forEach(document => {
                batch.update(document.ref, { status: 'expired' });
            });
            await batch.commit();
        }

        const subscriptions = snapshot.docs
            .map(document => serializeSubscription(document, now.toMillis()))
            .sort((first, second) => Date.parse(second.createdAt || '') - Date.parse(first.createdAt || ''));
        response.set('Cache-Control', 'no-store');
        return response.status(200).json({ subscriptions });
    } catch (error) {
        console.error('Admin VIP subscriptions query failed:', error);
        return response.status(503).json({ error: 'تعذر تحميل طلبات الاشتراك.' });
    }
});

app.patch('/api/admin/subscriptions/:id', requireAdmin, async (request, response) => {
    const id = request.params.id;
    const nextStatus = request.body?.status;
    if (!id || id.length > 128 || id.includes('/') ||
        !['active', 'rejected', 'expired'].includes(nextStatus)) {
        return response.status(400).json({ error: 'معرّف الاشتراك أو الحالة غير صالح.' });
    }

    try {
        const subscriptionRef = subscriptionsCollection.doc(id);
        const result = await firestore.runTransaction(async transaction => {
            const snapshot = await transaction.get(subscriptionRef);
            if (!snapshot.exists) return null;
            const data = snapshot.data();
            const now = admin.firestore.Timestamp.now();
            if (nextStatus === 'active') {
                if (data.status === 'active' &&
                    data.expiresAt?.toMillis?.() > now.toMillis()) {
                    return { id, status: 'active', unchanged: true };
                }
                const plan = subscriptionPlans[data.planId];
                if (!plan) throw new Error('Stored VIP subscription plan is invalid.');
                transaction.update(subscriptionRef, {
                    planTitle: plan.planTitle,
                    priceEgp: plan.priceEgp,
                    discountPercent: plan.discountPercent,
                    freeShipping: plan.freeShipping,
                    status: 'active',
                    activatedAt: now,
                    expiresAt: admin.firestore.Timestamp.fromMillis(
                        now.toMillis() + plan.durationDays * 24 * 60 * 60 * 1000
                    )
                });
            } else {
                transaction.update(subscriptionRef, {
                    status: nextStatus,
                    expiresAt: nextStatus === 'expired' || data.status === 'active' ? now : null
                });
            }
            return { id, status: nextStatus };
        });
        if (!result) return response.status(404).json({ error: 'طلب الاشتراك غير موجود.' });
        return response.status(200).json(result);
    } catch (error) {
        console.error(`Admin VIP subscription update failed for ${id}:`, error);
        return response.status(500).json({ error: 'تعذر تحديث حالة الاشتراك.' });
    }
});

app.get('/api/auctions', auctionRateLimitMiddleware('list', 90, 60_000), async (_request, response) => {
    try {
        const now = Date.now();
        const snapshot = await auctionsCollection.where('status', 'in', ['active', 'ended', 'claimed']).get();
        const auctions = snapshot.docs
            .map(document => serializePublicAuction(document, now))
            .filter(auction => {
                if (auction.status === 'active') return true;
                const endedAt = Date.parse(auction.endsAt || '');
                return Number.isFinite(endedAt) && endedAt <= now &&
                    now - endedAt <= 7 * 24 * 60 * 60 * 1000;
            })
            .sort((first, second) => {
                const firstActive = first.status === 'active';
                const secondActive = second.status === 'active';
                if (firstActive !== secondActive) return firstActive ? -1 : 1;
                const firstEnd = Date.parse(first.endsAt || '');
                const secondEnd = Date.parse(second.endsAt || '');
                return firstActive ? firstEnd - secondEnd : secondEnd - firstEnd;
            })
            .slice(0, 100);
        response.set('Cache-Control', 'no-store');
        return response.status(200).json({ auctions });
    } catch (error) {
        console.error('Public auctions query failed:', error);
        return response.status(503).json({ error: 'تعذر تحميل المزادات حالياً.' });
    }
});

app.post(
    '/api/auctions/:id/bid',
    auctionRateLimitMiddleware('bid', 20, 60_000),
    async (request, response) => {
        const id = request.params.id;
        const bidderName = cleanAdText(request.body?.bidderName, 100);
        const phone = normalizeEgyptianPhone(request.body?.phone);
        const bidAmount = Number(request.body?.bidAmount);
        if (!id || id.length > 128 || id.includes('/') || !bidderName ||
            bidderName.length < 2 || !phone ||
            !Number.isSafeInteger(bidAmount) || bidAmount < 1 || bidAmount > 100_000_000) {
            return response.status(400).json({
                error: 'أدخل اسماً صحيحاً ورقم هاتف مصرياً ومبلغ مزايدة صحيحاً.'
            });
        }

        const auctionRef = auctionsCollection.doc(id);
        try {
            const result = await firestore.runTransaction(async transaction => {
                const snapshot = await transaction.get(auctionRef);
                if (!snapshot.exists) return { error: 'not-found' };

                const data = snapshot.data();
                const now = Date.now();
                const endsAtMillis = getAuctionTimestampMillis(data.endsAt);
                if (data.status !== 'active') return { error: 'not-active' };
                if (endsAtMillis === null || now >= endsAtMillis) {
                    transaction.update(auctionRef, {
                        status: 'ended',
                        endedAt: admin.firestore.Timestamp.fromMillis(now)
                    });
                    return { error: 'ended' };
                }

                const currentBidEgp = Number(data.currentBidEgp);
                const minIncrementEgp = Number(data.minIncrementEgp);
                const minimumBidEgp = currentBidEgp + minIncrementEgp;
                if (!Number.isSafeInteger(minimumBidEgp) || bidAmount < minimumBidEgp) {
                    return { error: 'bid-too-low', minimumBidEgp };
                }

                const nowTimestamp = admin.firestore.Timestamp.fromMillis(now);
                const nextEndsAtMillis = endsAtMillis - now <= 2 * 60 * 1000
                    ? endsAtMillis + 2 * 60 * 1000
                    : endsAtMillis;
                const bidsHistory = Array.isArray(data.bidsHistory) ? data.bidsHistory : [];
                const nextBid = {
                    maskedName: maskAuctionBidderName(bidderName),
                    amountEgp: bidAmount,
                    createdAt: nowTimestamp
                };
                const nextData = {
                    ...data,
                    currentBidEgp: bidAmount,
                    highestBidderName: bidderName,
                    highestBidderPhone: phone,
                    bidsCount: (Number.isSafeInteger(data.bidsCount) && data.bidsCount >= 0
                        ? data.bidsCount
                        : bidsHistory.length) + 1,
                    bidsHistory: [...bidsHistory, nextBid].slice(-30),
                    endsAt: admin.firestore.Timestamp.fromMillis(nextEndsAtMillis)
                };
                transaction.update(auctionRef, {
                    currentBidEgp: nextData.currentBidEgp,
                    highestBidderName: nextData.highestBidderName,
                    highestBidderPhone: nextData.highestBidderPhone,
                    bidsCount: nextData.bidsCount,
                    bidsHistory: nextData.bidsHistory,
                    endsAt: nextData.endsAt,
                    updatedAt: nowTimestamp
                });
                return { auction: nextData };
            });

            if (result.error === 'not-found') {
                return response.status(404).json({ error: 'المزاد غير موجود.' });
            }
            if (result.error === 'ended' || result.error === 'not-active') {
                return response.status(409).json({ error: 'انتهى هذا المزاد أو لم يعد متاحاً للمزايدة.' });
            }
            if (result.error === 'bid-too-low') {
                return response.status(409).json({
                    error: 'قيمة المزايدة أقل من الحد الأدنى للمزايدة التالية.',
                    minimumBidEgp: result.minimumBidEgp
                });
            }
            response.set('Cache-Control', 'no-store');
            return response.status(200).json({
                success: true,
                auction: serializePublicAuction({
                    id,
                    data: () => result.auction
                })
            });
        } catch (error) {
            console.error(`Auction bid failed for ${id}:`, error);
            return response.status(503).json({ error: 'تعذر تسجيل المزايدة حالياً.' });
        }
    }
);

app.post(
    '/api/auctions/:id/claim',
    auctionRateLimitMiddleware('claim', 5, 10 * 60_000),
    async (request, response) => {
        const id = request.params.id;
        const phone = normalizeEgyptianPhone(request.body?.phone);
        const deliveryAddress = cleanAdText(request.body?.deliveryAddress, 500);
        const paymentMethod = request.body?.paymentMethod;
        const receiptDataUrl = request.body?.receiptDataUrl;
        if (!id || id.length > 128 || id.includes('/') || !phone ||
            !deliveryAddress || deliveryAddress.length < 8 ||
            !['vodafone_cash', 'instapay'].includes(paymentMethod) ||
            !isValidAdImageDataUrl(receiptDataUrl)) {
            return response.status(400).json({
                error: 'أكمل رقم الهاتف المصري وعنوان التوصيل وطريقة الدفع وارفع إيصالاً صالحاً.'
            });
        }

        const auctionRef = auctionsCollection.doc(id);
        try {
            const result = await firestore.runTransaction(async transaction => {
                const snapshot = await transaction.get(auctionRef);
                if (!snapshot.exists) return { error: 'not-found' };

                const data = snapshot.data();
                const now = Date.now();
                const endsAtMillis = getAuctionTimestampMillis(data.endsAt);
                const hasEnded = data.status === 'ended' ||
                    (data.status === 'active' && endsAtMillis !== null && endsAtMillis <= now);
                if (!hasEnded) return { error: 'not-ended' };
                if (data.status === 'cancelled' || data.status === 'claimed') {
                    return { error: 'unavailable' };
                }
                if (data.highestBidderPhone !== phone) return { error: 'not-winner' };
                if ((data.winnerClaimStatus || 'unpaid') !== 'unpaid') {
                    return { error: 'already-claimed' };
                }

                const nowTimestamp = admin.firestore.Timestamp.fromMillis(now);
                transaction.update(auctionRef, {
                    status: 'ended',
                    winnerClaimStatus: 'pending_verification',
                    winnerClaimReceiptDataUrl: receiptDataUrl,
                    winnerClaimPaymentMethod: paymentMethod,
                    winnerClaimDeliveryAddress: deliveryAddress,
                    winnerClaimSubmittedAt: nowTimestamp
                });
                return { success: true };
            });

            if (result.error === 'not-found') {
                return response.status(404).json({ error: 'المزاد غير موجود.' });
            }
            if (result.error === 'not-winner') {
                return response.status(403).json({ error: 'رقم الهاتف لا يطابق الفائز بهذا المزاد.' });
            }
            if (result.error === 'not-ended') {
                return response.status(409).json({ error: 'لا يمكن استلام الجائزة قبل انتهاء المزاد.' });
            }
            if (result.error === 'unavailable' || result.error === 'already-claimed') {
                return response.status(409).json({ error: 'تم إغلاق استلام هذه الجائزة أو إرسال طلبها مسبقاً.' });
            }
            response.set('Cache-Control', 'no-store');
            return response.status(200).json({
                success: true,
                message: 'تم إرسال بيانات الاستلام والإيصال لمراجعة إدارة المتجر.'
            });
        } catch (error) {
            console.error(`Auction claim failed for ${id}:`, error);
            return response.status(503).json({ error: 'تعذر إرسال بيانات استلام الجائزة حالياً.' });
        }
    }
);

app.get('/api/admin/auctions', requireAdmin, async (_request, response) => {
    try {
        let snapshot = await auctionsCollection.get();
        const now = admin.firestore.Timestamp.now();
        const expiredAuctions = snapshot.docs.filter(document => {
            const data = document.data();
            return data.status === 'active' &&
                getAuctionTimestampMillis(data.endsAt) !== null &&
                getAuctionTimestampMillis(data.endsAt) <= now.toMillis();
        });
        for (let offset = 0; offset < expiredAuctions.length; offset += 450) {
            const batch = firestore.batch();
            expiredAuctions.slice(offset, offset + 450).forEach(document => {
                batch.update(document.ref, { status: 'ended', endedAt: now });
            });
            await batch.commit();
        }
        if (expiredAuctions.length) snapshot = await auctionsCollection.get();

        const auctions = snapshot.docs
            .map(serializeAdminAuction)
            .sort((first, second) =>
                Date.parse(second.createdAt || '') - Date.parse(first.createdAt || '')
            );
        response.set('Cache-Control', 'no-store');
        return response.status(200).json({ auctions });
    } catch (error) {
        console.error('Admin auctions query failed:', error);
        return response.status(503).json({ error: 'تعذر تحميل بيانات المزادات.' });
    }
});

app.post('/api/admin/auctions', requireAdmin, async (request, response) => {
    const fields = getAuctionCreateFields(request.body);
    if (!fields) {
        return response.status(400).json({
            error: 'راجع بيانات المزاد والصورة والسعر ومدة الانتهاء.'
        });
    }

    const id = randomUUID();
    const now = admin.firestore.Timestamp.now();
    const auction = {
        id,
        ...fields,
        highestBidderName: '',
        highestBidderPhone: '',
        bidsCount: 0,
        bidsHistory: [],
        status: 'active',
        winnerClaimReceiptDataUrl: '',
        winnerClaimStatus: 'unpaid',
        createdAt: now
    };
    try {
        await auctionsCollection.doc(id).create(auction);
        return response.status(201).json({ auction: serializeAdminAuction({
            id,
            data: () => auction
        }) });
    } catch (error) {
        console.error('Admin auction creation failed:', error);
        return response.status(503).json({ error: 'تعذر إنشاء المزاد حالياً.' });
    }
});

app.patch('/api/admin/auctions/:id', requireAdmin, async (request, response) => {
    const id = request.params.id;
    const action = request.body?.action;
    if (!id || id.length > 128 || id.includes('/') ||
        !['end', 'paid', 'cancel', 'home'].includes(action) ||
        (action === 'home' && typeof request.body?.homeFeatured !== 'boolean')) {
        return response.status(400).json({ error: 'معرّف المزاد أو الإجراء غير صالح.' });
    }

    const auctionRef = auctionsCollection.doc(id);
    try {
        const result = await firestore.runTransaction(async transaction => {
            const snapshot = await transaction.get(auctionRef);
            if (!snapshot.exists) return { error: 'not-found' };

            const data = snapshot.data();
            const now = admin.firestore.Timestamp.now();
            if (action === 'home') {
                if (request.body.homeFeatured && data.status !== 'active') {
                    return { error: 'not-active' };
                }
                transaction.update(auctionRef, { homeFeatured: request.body.homeFeatured });
            } else if (action === 'end') {
                if (data.status === 'ended') return { unchanged: true };
                if (data.status !== 'active') return { error: 'not-active' };
                transaction.update(auctionRef, {
                    status: 'ended',
                    endsAt: now,
                    endedAt: now
                });
            } else if (action === 'cancel') {
                if (data.status === 'cancelled') return { unchanged: true };
                if (!['active', 'ended'].includes(data.status)) return { error: 'cannot-cancel' };
                if (data.winnerClaimStatus === 'pending_verification') {
                    return { error: 'claim-pending' };
                }
                transaction.update(auctionRef, {
                    status: 'cancelled',
                    cancelledAt: now
                });
            } else {
                const endsAtMillis = getAuctionTimestampMillis(data.endsAt);
                const hasEnded = data.status === 'ended' ||
                    (data.status === 'active' && endsAtMillis !== null && endsAtMillis <= now.toMillis());
                if (!hasEnded) return { error: 'not-ended' };
                if ((data.winnerClaimStatus || 'unpaid') !== 'pending_verification') {
                    return { error: 'claim-not-pending' };
                }
                transaction.update(auctionRef, {
                    status: 'claimed',
                    winnerClaimStatus: 'paid',
                    winnerClaimPaidAt: now
                });
            }
            return { success: true };
        });

        if (result.error === 'not-found') {
            return response.status(404).json({ error: 'المزاد غير موجود.' });
        }
        if (result.error === 'not-active') {
            return response.status(409).json({ error: 'لا يمكن إضافة مزاد غير نشط إلى الرئيسية.' });
        }
        if (result.error === 'not-active') {
            return response.status(409).json({ error: 'لا يمكن إنهاء مزاد غير نشط.' });
        }
        if (result.error === 'cannot-cancel') {
            return response.status(409).json({ error: 'لا يمكن إلغاء مزاد تم تسليمه للفائز.' });
        }
        if (result.error === 'claim-pending') {
            return response.status(409).json({ error: 'راجع إيصال الفائز المعلّق قبل إلغاء المزاد.' });
        }
        if (result.error === 'not-ended') {
            return response.status(409).json({ error: 'لا يمكن اعتماد الدفع قبل انتهاء المزاد.' });
        }
        if (result.error === 'claim-not-pending') {
            return response.status(409).json({ error: 'لا يوجد إيصال فائز بانتظار التحقق.' });
        }
        response.set('Cache-Control', 'no-store');
        return response.status(200).json({
            success: true,
            auction: serializeAdminAuction(await auctionRef.get())
        });
    } catch (error) {
        console.error(`Admin auction update failed for ${id}:`, error);
        return response.status(503).json({ error: 'تعذر تحديث حالة المزاد.' });
    }
});

app.delete('/api/admin/auctions/:id', requireAdmin, async (request, response) => {
    const id = request.params.id;
    if (!id || id.length > 128 || id.includes('/')) {
        return response.status(400).json({ error: 'معرّف المزاد غير صالح.' });
    }
    try {
        const auctionRef = auctionsCollection.doc(id);
        const snapshot = await auctionRef.get();
        if (!snapshot.exists) return response.status(404).json({ error: 'المزاد غير موجود.' });
        await auctionRef.delete();
        return response.status(200).json({ success: true, id });
    } catch (error) {
        console.error(`Admin auction deletion failed for ${id}:`, error);
        return response.status(503).json({ error: 'تعذر حذف المزاد حالياً.' });
    }
});

app.get('/r/:id', async (request, response) => {
    const id = request.params.id;
    if (!id || id.length > 128 || id.includes('/')) {
        return response.status(400).send('رابط الإحالة غير صالح.');
    }

    try {
        const referralRef = referralLinksCollection.doc(id);
        const result = await firestore.runTransaction(async transaction => {
            const snapshot = await transaction.get(referralRef);
            if (!snapshot.exists) return { status: 'missing' };
            const referral = snapshot.data();
            if (referral.isActive !== true) return { status: 'inactive' };
            const targetUrl = getSafeReferralTargetUrl(referral.targetUrl);
            if (!targetUrl) return { status: 'invalid-target' };
            transaction.update(referralRef, {
                clicksCount: admin.firestore.FieldValue.increment(1)
            });
            return { status: 'redirect', targetUrl };
        });

        response.set('Cache-Control', 'no-store');
        response.set('Referrer-Policy', 'no-referrer');
        if (result.status === 'missing') return response.status(404).send('رابط الإحالة غير موجود.');
        if (result.status === 'inactive') return response.status(410).send('رابط الإحالة غير نشط.');
        if (result.status !== 'redirect') {
            console.error(`Referral link ${id} has an invalid target URL.`);
            return response.status(410).send('رابط الإحالة غير متاح.');
        }
        return response.redirect(302, result.targetUrl);
    } catch (error) {
        console.error(`Referral redirect failed for ${id}:`, error);
        return response.status(503).send('تعذر فتح رابط الإحالة حالياً.');
    }
});

app.get('/api/referrals', async (_request, response) => {
    try {
        const snapshot = await referralLinksCollection.where('isActive', '==', true).get();
        const referrals = snapshot.docs
            .map(serializeReferralLink)
            .filter(referral => _request.query.home !== '1' || referral.homeFeatured)
            .filter(referral => {
                const validTarget = getSafeReferralTargetUrl(referral.targetUrl);
                const validImage = !referral.imageUrl || isSafeAdImageUrl(referral.imageUrl);
                return Boolean(validTarget && validImage);
            })
            .sort((first, second) =>
                Date.parse(second.createdAt || '') - Date.parse(first.createdAt || '')
            )
            .map(referral => ({
                id: referral.id,
                title: referral.title,
                partnerName: referral.partnerName,
                description: referral.description,
                imageUrl: referral.imageUrl,
                commissionLabel: referral.commissionLabel,
                createdAt: referral.createdAt,
                href: `/r/${encodeURIComponent(referral.id)}`
            }));
        response.set('Cache-Control', 'no-store');
        return response.status(200).json({ referrals });
    } catch (error) {
        console.error('Active referral links query failed:', error);
        return response.status(503).json({ error: 'تعذر تحميل روابط الشركاء حالياً.' });
    }
});

app.get('/api/admin/referrals', requireAdmin, async (_request, response) => {
    try {
        const snapshot = await referralLinksCollection.get();
        const referrals = snapshot.docs
            .map(serializeReferralLink)
            .sort((first, second) =>
                Date.parse(second.createdAt || '') - Date.parse(first.createdAt || '')
            );
        const totalClicks = referrals.reduce((total, referral) => total + referral.clicksCount, 0);
        response.set('Cache-Control', 'no-store');
        return response.status(200).json({
            referrals,
            stats: {
                totalLinks: referrals.length,
                activeLinks: referrals.filter(referral => referral.isActive).length,
                totalClicks
            }
        });
    } catch (error) {
        console.error('Admin referral links query failed:', error);
        return response.status(503).json({ error: 'تعذر تحميل روابط الإحالة.' });
    }
});

app.post('/api/admin/referrals', requireAdmin, async (request, response) => {
    const fields = getReferralLinkFields(request.body);
    if (!fields) {
        return response.status(400).json({ error: 'راجع العنوان واسم الشريك والوصف والصورة ورابط الوجهة.' });
    }

    const id = randomUUID();
    const referral = {
        id,
        ...fields,
        commissionLabel: fields.commissionLabel || 'رابط مميز',
        estimatedEarningPerClickOrSale: fields.estimatedEarningPerClickOrSale || '',
        clicksCount: 0,
        createdAt: admin.firestore.Timestamp.now()
    };
    try {
        await referralLinksCollection.doc(id).create(referral);
        return response.status(201).json({
            referral: {
                ...referral,
                createdAt: timestampToIso(referral.createdAt)
            }
        });
    } catch (error) {
        console.error('Admin referral link creation failed:', error);
        return response.status(503).json({ error: 'تعذر حفظ رابط الإحالة حالياً.' });
    }
});

app.patch('/api/admin/referrals/:id', requireAdmin, async (request, response) => {
    const id = request.params.id;
    if (!id || id.length > 128 || id.includes('/')) {
        return response.status(400).json({ error: 'معرّف رابط الإحالة غير صالح.' });
    }
    const fields = getReferralLinkFields(request.body, true);
    if (!fields) {
        return response.status(400).json({ error: 'أرسل حالة أو بيانات إحالة صالحة للتحديث.' });
    }

    try {
        const referralRef = referralLinksCollection.doc(id);
        const snapshot = await referralRef.get();
        if (!snapshot.exists) return response.status(404).json({ error: 'رابط الإحالة غير موجود.' });
        if (fields.homeFeatured === true && snapshot.data().isActive !== true) {
            return response.status(409).json({ error: 'فعّل رابط الشريك قبل إضافته إلى الرئيسية.' });
        }
        await referralRef.update(fields);
        const updatedSnapshot = await referralRef.get();
        return response.status(200).json({ referral: serializeReferralLink(updatedSnapshot) });
    } catch (error) {
        console.error(`Admin referral link update failed for ${id}:`, error);
        return response.status(503).json({ error: 'تعذر تحديث رابط الإحالة.' });
    }
});

app.delete('/api/admin/referrals/:id', requireAdmin, async (request, response) => {
    const id = request.params.id;
    if (!id || id.length > 128 || id.includes('/')) {
        return response.status(400).json({ error: 'معرّف رابط الإحالة غير صالح.' });
    }
    try {
        const referralRef = referralLinksCollection.doc(id);
        const snapshot = await referralRef.get();
        if (!snapshot.exists) return response.status(404).json({ error: 'رابط الإحالة غير موجود.' });
        await referralRef.delete();
        return response.status(200).json({ success: true, id });
    } catch (error) {
        console.error(`Admin referral link deletion failed for ${id}:`, error);
        return response.status(503).json({ error: 'تعذر حذف رابط الإحالة.' });
    }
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
                    expiresAt.toMillis() > now.toMillis() &&
                    (_request.query.home !== '1' || document.data().homeFeatured === true);
            })
            .map(document => {
                const data = document.data();
                return {
                    id: document.id,
                    packageType: data.packageType,
                    adTitle: data.adTitle,
                    adDescription: data.adDescription,
                    imageUrl: data.imageUrl,
                    targetUrl: data.targetUrl,
                    homeFeatured: data.homeFeatured === true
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

app.patch('/api/admin/ads/:id/home', requireAdmin, async (request, response) => {
    const id = request.params.id;
    const homeFeatured = request.body?.homeFeatured;
    if (!id || id.length > 128 || id.includes('/') || typeof homeFeatured !== 'boolean') {
        return response.status(400).json({ error: 'معرّف الإعلان أو حالة الظهور في الرئيسية غير صالحة.' });
    }
    try {
        const adRef = adsCollection.doc(id);
        const snapshot = await adRef.get();
        if (!snapshot.exists) return response.status(404).json({ error: 'طلب الإعلان غير موجود.' });
        if (homeFeatured && snapshot.data().status !== 'approved') {
            return response.status(409).json({ error: 'يجب تفعيل الإعلان قبل إضافته إلى الرئيسية.' });
        }
        await adRef.update({
            homeFeatured,
            updatedAt: admin.firestore.FieldValue.serverTimestamp()
        });
        return response.status(200).json({ success: true, id, homeFeatured });
    } catch (error) {
        console.error(`Admin home advertising update failed for ${id}:`, error);
        return response.status(503).json({ error: 'تعذر تحديث ظهور الإعلان في الرئيسية.' });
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

