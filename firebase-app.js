import { firebaseConfig } from './firebase-config.js';
        import { initializeApp } from 'firebase/app';
        import {
            getAuth,
            onAuthStateChanged,
            setPersistence,
            browserLocalPersistence,
            createUserWithEmailAndPassword,
            signInWithEmailAndPassword,
            signInWithPopup,
            signInWithRedirect,
            getRedirectResult,
            GoogleAuthProvider,
            signInAnonymously as firebaseSignInAnonymously,
            signInWithPhoneNumber,
            RecaptchaVerifier,
            updateProfile,
            sendEmailVerification,
            signOut
        } from 'firebase/auth';
        import {
            getFirestore,
            collection,
            addDoc,
            doc,
            getDoc,
            getDocs,
            setDoc,
            updateDoc,
            deleteDoc,
            query,
            where,
            limit,
            orderBy,
            onSnapshot,
            writeBatch,
            runTransaction,
            serverTimestamp,
            increment,
            Timestamp
        } from 'firebase/firestore';

        const missingFirebaseConfig = Object.entries(firebaseConfig)
            .filter(([, value]) => !value)
            .map(([key]) => key);
        if (missingFirebaseConfig.length) {
            console.warn(
                `[Store] Firebase authentication is unavailable. Missing configuration: ${missingFirebaseConfig.join(', ')}`
            );
            window.markStoreAuthUnavailable?.(new Error('إعدادات Firebase غير مكتملة. تواصل مع إدارة المتجر.'));
        } else {
        // أضف البريد الإداري الموثوق إلى هذه القائمة قبل النشر؛ لا تُمنح الصلاحية افتراضياً.
        const PRIMARY_ADMIN_EMAIL = 'momenhilal6942@gmail.com';
        const ADMIN_EMAILS = [PRIMARY_ADMIN_EMAIL];
        const firebaseApp = initializeApp(firebaseConfig);
        const firebaseAuth = getAuth(firebaseApp);
        const firestore = getFirestore(firebaseApp);
        const productsCollection = collection(firestore, 'products');
        const categoriesCollection = collection(firestore, 'categories');
        const usersCollection = collection(firestore, 'users');
        const ratingsCollection = collection(firestore, 'ratings');
        const ordersCollection = collection(firestore, 'orders');
        const auditLogsCollection = collection(firestore, 'audit_logs');
        const adsCollection = collection(firestore, 'ads');
        const auctionsCollection = collection(firestore, 'auctions');
        const subscriptionsCollection = collection(firestore, 'subscriptions');
        const albumsCollection = collection(firestore, 'albums');
        const productCounterRef = doc(firestore, 'meta', 'productCatalog');
        let authMode = 'login';
        let phoneConfirmation = null;
        let recaptchaVerifier = null;
        let authReady = false;
        let currentAuthUser = null;
        let auditLogsUnsubscribe = null;
        let currentFirestoreRole = 'customer';
        let authStateRevision = 0;
        let roleUnsubscribe = null;
        let adminUsersUnsubscribe = null;
        let adminOrdersUnsubscribe = null;
        let customerOrdersUnsubscribe = null;
        let orderTrackingUnsubscribe = null;
        let orderTrackingRevision = 0;
        let productsUnsubscribe = null;
        let categoriesUnsubscribe = null;
        let adminDataUid = '';
        let initialProductsSeeded = false;
        let initialCategoriesSeeded = false;
        let catalogListenersInitialized = false;
        let defaultCategoryNames = {
            laptops: 'لابتوبات وكمبيوتر',
            phones: 'هواتف وتابلت',
            monitors: 'شاشات وتلفزيونات',
            audio: 'سماعات وساعات',
            gaming: 'ألعاب وملحقات',
            cameras: 'كاميرات وتصوير',
            smarthome: 'أجهزة المنزل الذكي',
            cables: 'شواحن ووصلات'
        };

        function toIsoDate(value) {
            if (!value) return null;
            if (typeof value.toDate === 'function') return value.toDate().toISOString();
            if (value instanceof Date) return value.toISOString();
            const date = new Date(value);
            return Number.isNaN(date.getTime()) ? null : date.toISOString();
        }

        function requireAuthenticatedUser() {
            const user = firebaseAuth.currentUser;
            if (!user) throw new Error('سجّل الدخول قبل تنفيذ هذه العملية.');
            return user;
        }

        function normalizeAd(documentSnapshot) {
            const data = documentSnapshot.data();
            return {
                id: documentSnapshot.id,
                ...data,
                adTitle: data.title || data.adTitle || '',
                adDescription: data.subtitle || data.adDescription || '',
                imageUrl: data.imageUrl || '',
                targetUrl: data.targetLink || data.targetUrl || '',
                category: data.category || '',
                badgeText: data.badgeText || '',
                badgeType: data.badgeType || 'offer',
                active: data.active !== false,
                priority: Number(data.priority || 0),
                startsAt: toIsoDate(data.startsAt),
                endsAt: toIsoDate(data.endsAt),
                createdAt: toIsoDate(data.createdAt),
                updatedAt: toIsoDate(data.updatedAt)
            };
        }

        function normalizeAuction(documentSnapshot) {
            const data = documentSnapshot.data();
            const currentBid = Number(data.currentBid ?? data.currentBidEgp ?? data.startingPrice ?? 0);
            const startingPrice = Number(data.startingPrice ?? data.startingPriceEgp ?? currentBid);
            const minIncrement = Number(data.minIncrement ?? data.minIncrementEgp ?? 1);
            return {
                id: documentSnapshot.id,
                ...data,
                title: data.title || '',
                description: data.description || '',
                condition: data.condition || '',
                imageUrl: data.imageUrl || '',
                productId: data.productId || '',
                startingPriceEgp: startingPrice,
                currentBidEgp: currentBid,
                minIncrementEgp: minIncrement,
                highestBidderName: data.highestBidderName || '',
                highestBidderUid: data.highestBidderUid || '',
                bidsCount: Number(data.bidsCount || 0),
                endsAt: toIsoDate(data.endsAt),
                status: data.status || 'active',
                homeFeatured: data.homeFeatured === true
            };
        }

        function normalizeSubscription(documentSnapshot) {
            const data = documentSnapshot.data();
            return {
                id: documentSnapshot.id,
                ...data,
                createdAt: toIsoDate(data.createdAt),
                updatedAt: toIsoDate(data.updatedAt),
                activatedAt: toIsoDate(data.activatedAt),
                expiresAt: toIsoDate(data.expiresAt)
            };
        }

        function normalizeAlbum(documentSnapshot) {
            const data = documentSnapshot.data();
            return {
                id: documentSnapshot.id,
                ...data,
                title: String(data.title || ''),
                description: String(data.description || ''),
                active: data.active !== false,
                priority: Number(data.priority || 0),
                items: Array.isArray(data.items) ? data.items : [],
                createdAt: toIsoDate(data.createdAt),
                updatedAt: toIsoDate(data.updatedAt)
            };
        }

        function subscribeToAds(callback, onError, includeInactive = false) {
            const constraints = [where('active', '==', true), orderBy('priority', 'desc')];
            if (includeInactive) constraints.splice(0, 1);
            return onSnapshot(query(adsCollection, ...constraints), snapshot => {
                callback(snapshot.docs.map(normalizeAd));
            }, onError);
        }

        function subscribeToAuctions(callback, onError, includeEnded = true) {
            const constraints = includeEnded ? [orderBy('endsAt', 'desc')] : [
                where('status', '==', 'active'),
                orderBy('endsAt', 'asc')
            ];
            return onSnapshot(query(auctionsCollection, ...constraints), snapshot => {
                callback(snapshot.docs.map(normalizeAuction));
            }, onError);
        }

        function subscribeToAuctionBids(auctionId, callback, onError) {
            const bidsCollection = collection(doc(auctionsCollection, String(auctionId || '').trim()), 'bids');
            return onSnapshot(query(bidsCollection, orderBy('createdAt', 'desc'), limit(20)), snapshot => {
                callback(snapshot.docs.map(bidSnapshot => {
                    const bid = bidSnapshot.data();
                    return {
                        id: bidSnapshot.id,
                        bidderUid: bid.bidderUid || '',
                        maskedName: bid.bidderName || 'مزايد',
                        amountEgp: Number(bid.amount || 0),
                        createdAt: toIsoDate(bid.createdAt)
                    };
                }));
            }, onError);
        }

        function subscribeToSubscriptions(callback, onError) {
            return onSnapshot(query(subscriptionsCollection, orderBy('createdAt', 'desc')), snapshot => {
                callback(snapshot.docs.map(normalizeSubscription));
            }, onError);
        }

        function subscribeToAlbums(callback, onError, includeInactive = false) {
            const constraints = includeInactive
                ? [orderBy('priority', 'desc')]
                : [where('active', '==', true)];
            return onSnapshot(query(albumsCollection, ...constraints), snapshot => {
                callback(snapshot.docs.map(normalizeAlbum).sort((first, second) => second.priority - first.priority));
            }, onError);
        }

        async function createAlbum(album) {
            if (!requireVerifiedFirebaseAdmin()) throw new Error('غير مصرح لك بإدارة الألبومات.');
            const ref = doc(albumsCollection);
            await setDoc(ref, {
                title: String(album.title || '').trim(),
                description: String(album.description || '').trim(),
                items: Array.isArray(album.items) ? album.items : [],
                active: album.active !== false,
                priority: Number(album.priority || 0),
                createdAt: serverTimestamp(),
                updatedAt: serverTimestamp()
            });
            return ref.id;
        }

        async function updateAlbum(albumId, updates) {
            if (!requireVerifiedFirebaseAdmin()) throw new Error('غير مصرح لك بإدارة الألبومات.');
            await updateDoc(doc(albumsCollection, String(albumId || '').trim()), {
                ...updates,
                updatedAt: serverTimestamp()
            });
        }

        async function deleteAlbum(albumId) {
            if (!requireVerifiedFirebaseAdmin()) throw new Error('غير مصرح لك بإدارة الألبومات.');
            await deleteDoc(doc(albumsCollection, String(albumId || '').trim()));
        }

        async function createAd(ad) {
            if (!requireVerifiedFirebaseAdmin()) throw new Error('غير مصرح لك بإدارة الإعلانات.');
            if (!String(ad.title || '').trim() || !String(ad.imageUrl || '').trim()) {
                throw new Error('أدخل عنوان الإعلان وصورة صالحة.');
            }
            const now = serverTimestamp();
            const ref = doc(adsCollection);
            await setDoc(ref, {
                title: String(ad.title || '').trim(),
                subtitle: String(ad.subtitle || '').trim(),
                imageUrl: String(ad.imageUrl || '').trim(),
                badgeText: String(ad.badgeText || '').trim(),
                badgeType: ['offer', 'discount'].includes(ad.badgeType) ? ad.badgeType : 'offer',
                targetLink: String(ad.targetLink || '').trim(),
                category: String(ad.category || '').trim(),
                active: ad.active !== false,
                priority: Number(ad.priority || 0),
                startsAt: ad.startsAt ? Timestamp.fromDate(new Date(ad.startsAt)) : null,
                endsAt: ad.endsAt ? Timestamp.fromDate(new Date(ad.endsAt)) : null,
                createdAt: now,
                updatedAt: now
            });
            return ref.id;
        }

        async function updateAd(adId, updates) {
            if (!requireVerifiedFirebaseAdmin()) throw new Error('غير مصرح لك بإدارة الإعلانات.');
            const safeId = String(adId || '').trim();
            if (!safeId || safeId.includes('/')) throw new Error('معرّف الإعلان غير صالح.');
            const payload = { updatedAt: serverTimestamp() };
            ['title', 'subtitle', 'imageUrl', 'badgeText', 'badgeType', 'targetLink', 'category', 'homeFeatured'].forEach(key => {
                if (Object.prototype.hasOwnProperty.call(updates, key)) payload[key] = String(updates[key] || '').trim();
            });
            if (Object.prototype.hasOwnProperty.call(updates, 'active')) payload.active = updates.active === true;
            if (Object.prototype.hasOwnProperty.call(updates, 'priority')) payload.priority = Number(updates.priority || 0);
            if (Object.prototype.hasOwnProperty.call(updates, 'startsAt')) {
                payload.startsAt = updates.startsAt ? Timestamp.fromDate(new Date(updates.startsAt)) : null;
            }
            if (Object.prototype.hasOwnProperty.call(updates, 'endsAt')) {
                payload.endsAt = updates.endsAt ? Timestamp.fromDate(new Date(updates.endsAt)) : null;
            }
            await updateDoc(doc(adsCollection, safeId), payload);
        }

        async function deleteAd(adId) {
            if (!requireVerifiedFirebaseAdmin()) throw new Error('غير مصرح لك بإدارة الإعلانات.');
            await deleteDoc(doc(adsCollection, String(adId || '').trim()));
        }

        async function trackAd(adId, event) {
            if (!['impression', 'click'].includes(event)) throw new Error('نوع تتبع الإعلان غير صالح.');
            await updateDoc(doc(adsCollection, String(adId || '').trim()), {
                [event === 'click' ? 'clicks' : 'impressions']: increment(1),
                updatedAt: serverTimestamp()
            });
        }

        async function createAuction(auction) {
            if (!requireVerifiedFirebaseAdmin()) throw new Error('غير مصرح لك بإدارة المزادات.');
            const startingPrice = Number(auction.startingPrice);
            const minIncrement = Number(auction.minIncrement);
            const endsAt = new Date(auction.endsAt);
            if (!Number.isFinite(startingPrice) || startingPrice < 1 ||
                !Number.isFinite(minIncrement) || minIncrement < 1 ||
                Number.isNaN(endsAt.getTime()) || endsAt.getTime() <= Date.now()) {
                throw new Error('بيانات المزاد أو موعد الانتهاء غير صالحة.');
            }
            const ref = doc(auctionsCollection);
            await setDoc(ref, {
                productId: String(auction.productId || '').trim(),
                title: String(auction.title || '').trim(),
                description: String(auction.description || '').trim(),
                condition: String(auction.condition || '').trim(),
                imageUrl: String(auction.imageUrl || '').trim(),
                startingPrice,
                currentBid: startingPrice,
                minIncrement,
                highestBidderUid: '',
                highestBidderName: '',
                bidsCount: 0,
                endsAt: Timestamp.fromDate(endsAt),
                status: 'active',
                homeFeatured: auction.homeFeatured === true,
                createdAt: serverTimestamp(),
                updatedAt: serverTimestamp()
            });
            return ref.id;
        }

        async function updateAuction(auctionId, updates) {
            if (!requireVerifiedFirebaseAdmin()) throw new Error('غير مصرح لك بإدارة المزادات.');
            const payload = { updatedAt: serverTimestamp() };
            ['status', 'homeFeatured', 'title', 'description', 'condition', 'imageUrl', 'productId'].forEach(key => {
                if (Object.prototype.hasOwnProperty.call(updates, key)) payload[key] = updates[key];
            });
            if (Object.prototype.hasOwnProperty.call(updates, 'endsAt')) {
                payload.endsAt = Timestamp.fromDate(new Date(updates.endsAt));
            }
            await updateDoc(doc(auctionsCollection, String(auctionId || '').trim()), payload);
        }

        async function deleteAuction(auctionId) {
            if (!requireVerifiedFirebaseAdmin()) throw new Error('غير مصرح لك بإدارة المزادات.');
            await deleteDoc(doc(auctionsCollection, String(auctionId || '').trim()));
        }

        async function placeAuctionBid(auctionId, amount, bidderName) {
            const user = requireAuthenticatedUser();
            const safeId = String(auctionId || '').trim();
            const bidAmount = Number(amount);
            if (!safeId || safeId.includes('/') || !Number.isFinite(bidAmount)) {
                throw new Error('بيانات المزايدة غير صالحة.');
            }
            const auctionRef = doc(auctionsCollection, safeId);
            const bidRef = doc(collection(auctionRef, 'bids'));
            await runTransaction(firestore, async transaction => {
                const snapshot = await transaction.get(auctionRef);
                if (!snapshot.exists()) throw new Error('المزاد غير موجود.');
                const auction = snapshot.data();
                const endMs = auction.endsAt?.toMillis?.() || Date.parse(auction.endsAt || '');
                if (auction.status !== 'active' || !Number.isFinite(endMs) || endMs <= Date.now()) {
                    throw new Error('انتهى هذا المزاد.');
                }
                const currentBid = Number(auction.currentBid ?? auction.currentBidEgp ?? auction.startingPrice ?? 0);
                const minimumBid = currentBid + Number(auction.minIncrement ?? auction.minIncrementEgp ?? 1);
                if (bidAmount < minimumBid) {
                    const error = new Error(`الحد الأدنى للمزايدة التالية هو ${minimumBid.toLocaleString('ar-EG')} ج.م.`);
                    error.minimumBidEgp = minimumBid;
                    throw error;
                }
                const name = String(bidderName || user.displayName || user.email?.split('@')[0] || 'مزايد').trim();
                transaction.update(auctionRef, {
                    currentBid: bidAmount,
                    highestBidderUid: user.uid,
                    highestBidderName: name,
                    bidsCount: increment(1),
                    updatedAt: serverTimestamp()
                });
                transaction.set(bidRef, {
                    bidderUid: user.uid,
                    bidderName: name,
                    amount: bidAmount,
                    createdAt: serverTimestamp()
                });
            });
        }

        async function upsertUserSubscription(subscription) {
            const user = requireAuthenticatedUser();
            const ref = doc(subscriptionsCollection, user.uid);
            const existing = await getDoc(ref);
            const data = existing.exists() ? existing.data() : {};
            await setDoc(ref, {
                userId: user.uid,
                email: user.email || String(subscription.email || '').trim(),
                phone: String(subscription.phone || data.phone || '').trim(),
                customerName: String(subscription.customerName || user.displayName || '').trim(),
                plan: String(subscription.plan || subscription.planId || data.plan || '').trim(),
                planId: String(subscription.planId || subscription.plan || data.planId || '').trim(),
                planTitle: String(subscription.planTitle || data.planTitle || '').trim(),
                priceEgp: Number(subscription.priceEgp || data.priceEgp || 0),
                discountPercent: Number(subscription.discountPercent || data.discountPercent || 0),
                freeShipping: subscription.freeShipping === true || data.freeShipping === true,
                paymentMethod: String(subscription.paymentMethod || data.paymentMethod || '').trim(),
                receiptDataUrl: String(subscription.receiptDataUrl || data.receiptDataUrl || '').trim(),
                status: data.status || 'pending',
                createdAt: data.createdAt || serverTimestamp(),
                updatedAt: serverTimestamp()
            }, { merge: true });
            return normalizeSubscription(await getDoc(ref));
        }

        async function getUserSubscription() {
            const user = requireAuthenticatedUser();
            const snapshot = await getDoc(doc(subscriptionsCollection, user.uid));
            return snapshot.exists() ? normalizeSubscription(snapshot) : null;
        }

        async function updateSubscription(subscriptionId, updates) {
            if (!requireVerifiedFirebaseAdmin()) throw new Error('غير مصرح لك بإدارة الاشتراكات.');
            const safeId = String(subscriptionId || '').trim();
            if (!safeId || safeId.includes('/')) throw new Error('معرّف الاشتراك غير صالح.');
            const payload = { updatedAt: serverTimestamp() };
            if (Object.prototype.hasOwnProperty.call(updates, 'status')) payload.status = updates.status;
            if (updates.status === 'active') {
                const subscription = (await getDoc(doc(subscriptionsCollection, safeId))).data();
                const planDays = subscription.planId === 'quarterly' ? 90 : 30;
                payload.activatedAt = serverTimestamp();
                payload.expiresAt = Timestamp.fromMillis(Date.now() + planDays * 86400000);
            }
            await updateDoc(doc(subscriptionsCollection, safeId), payload);
        }

        // عرض رسالة المصادقة في الواجهة وتحديد لونها دون إدراج HTML غير موثوق.
        function setAuthMessage(message, isError = true) {
            const element = document.getElementById('authMessage');
            if (!element) return;
            element.textContent = message;
            element.className = `min-h-5 text-xs ${isError ? 'text-red-700' : 'text-green-700'}`;
        }

        // تحويل أخطاء Firebase المعروفة إلى رسائل عربية واضحة ومناسبة للمستخدم.
        function getFriendlyAuthError(error) {
            const messages = {
                'auth/email-already-in-use': 'هذا البريد الإلكتروني مسجل بالفعل. جرّب تسجيل الدخول.',
                'auth/invalid-email': 'صيغة البريد الإلكتروني غير صحيحة.',
                'auth/invalid-credential': 'البريد الإلكتروني أو كلمة المرور غير صحيحة.',
                'auth/wrong-password': 'كلمة المرور غير صحيحة.',
                'auth/user-not-found': 'لا يوجد حساب بهذا البريد الإلكتروني.',
                'auth/weak-password': 'كلمة المرور ضعيفة؛ استخدم 6 أحرف على الأقل.',
                'auth/too-many-requests': 'تم إجراء محاولات كثيرة. انتظر قليلاً ثم حاول مجدداً.',
                'auth/popup-closed-by-user': 'أُغلقت نافذة Google قبل إكمال تسجيل الدخول.',
                'auth/popup-blocked': 'حظر المتصفح نافذة Google المنبثقة؛ اسمح بالنوافذ المنبثقة ثم أعد المحاولة.',
                'auth/account-exists-with-different-credential': 'هذا البريد مرتبط بطريقة دخول أخرى. استخدم طريقة الدخول الأصلية.',
                'auth/invalid-phone-number': 'أدخل رقم هاتف صحيحاً بالصيغة الدولية، مثل +201012345678.',
                'auth/missing-phone-number': 'أدخل رقم الهاتف أولاً.',
                'auth/invalid-verification-code': 'رمز التحقق غير صحيح.',
                'auth/code-expired': 'انتهت صلاحية رمز التحقق. أرسل رمزاً جديداً.',
                'auth/captcha-check-failed': 'تعذر التحقق من reCAPTCHA. أعد المحاولة وتأكد من إعداد النطاق في Firebase.',
                'auth/network-request-failed': 'تعذر الاتصال بخدمة المصادقة. تحقق من اتصال الإنترنت وحاول مجدداً.',
                'auth/operation-not-allowed': 'طريقة الدخول هذه غير مفعلة في إعدادات Firebase للمشروع.',
                'auth/unauthorized-domain': 'هذا النطاق غير مسموح في Firebase. أضفه إلى قائمة النطاقات المعتمدة للمشروع.',
                'auth/app-not-authorized': 'هذا التطبيق غير معتمد للمصادقة في Firebase. راجع إعدادات المشروع.'
            };
            return messages[error?.code] || 'تعذرت المصادقة حالياً. تحقق من البيانات وحاول مرة أخرى.';
        }

        // التأكد من تهيئة Firebase وحفظ الجلسة محلياً قبل تنفيذ أي عملية دخول.
        async function ensureAuthReady() {
            await window.waitForStoreAuth();
            if (!authReady || !firebaseAuth) {
                throw new Error('تعذر تهيئة المصادقة المستمرة. أعد تحميل الصفحة وحاول مجدداً.');
            }
        }

        function requireVerifiedFirebaseAdmin() {
            const user = firebaseAuth.currentUser;
            if (!user) return false;

            const normalizedEmail = (user.email || '').trim().toLowerCase();
            const isPrimaryAdmin = normalizedEmail === PRIMARY_ADMIN_EMAIL ||
                normalizedEmail === PRIMARY_STORE_ADMIN_EMAIL;

            if (isPrimaryAdmin) {
                return window.alNadamFirebaseUser?.uid === user.uid &&
                    window.alNadamFirebaseUser?.role === 'admin';
            }

            return Boolean(
                currentFirestoreRole === 'admin' &&
                window.alNadamFirebaseUser?.role === 'admin' &&
                window.alNadamFirebaseUser.uid === user.uid
            );
        }

        // فتح نافذة المصادقة وعرض النموذج المناسب لحالة المستخدم.
        function openAuthModal() {
            const modal = document.getElementById('authModal');
            if (!modal) {
                window.location.href = './account.html?auth=1';
                return;
            }
            modal.classList.remove('hidden');
            document.getElementById('authPassword')?.focus();
            setAuthMessage('');
        }

        // إغلاق نافذة المصادقة وإزالة رمز الهاتف المؤقت من الواجهة.
        function closeAuthModal() {
            document.getElementById('authModal')?.classList.add('hidden');
            setAuthMessage('');
        }

        // التبديل بين نموذج تسجيل الدخول ونموذج إنشاء الحساب.
        function setAuthMode(mode) {
            authMode = mode === 'signup' ? 'signup' : 'login';
            const signup = authMode === 'signup';
            const modalTitle = document.getElementById('authModalTitle');
            const nameField = document.getElementById('authNameField');
            const signupPhoneField = document.getElementById('authSignupPhoneField');
            const signupPhotoField = document.getElementById('authSignupPhotoField');
            const displayName = document.getElementById('authDisplayName');
            const signupPhone = document.getElementById('authSignupPhone');
            const password = document.getElementById('authPassword');
            const emailSubmit = document.getElementById('authEmailSubmit');
            const loginTab = document.getElementById('authLoginTab');
            const signupTab = document.getElementById('authSignupTab');
            if (modalTitle) modalTitle.textContent = signup ? 'إنشاء حساب جديد' : 'تسجيل الدخول';
            nameField?.classList.toggle('hidden', !signup);
            signupPhoneField?.classList.toggle('hidden', !signup);
            signupPhotoField?.classList.toggle('hidden', !signup);
            if (displayName) displayName.required = signup;
            if (signupPhone) signupPhone.required = signup;
            if (displayName) displayName.autocomplete = signup ? 'name' : 'off';
            if (password) password.autocomplete = signup ? 'new-password' : 'current-password';
            if (emailSubmit) emailSubmit.textContent = signup ? 'إنشاء الحساب' : 'تسجيل الدخول';
            if (loginTab) loginTab.className = signup
                ? 'rounded-md px-3 py-2 text-sm font-bold text-gray-600'
                : 'rounded-md bg-white px-3 py-2 text-sm font-bold text-amazon-navy shadow';
            if (signupTab) signupTab.className = signup
                ? 'rounded-md bg-white px-3 py-2 text-sm font-bold text-amazon-navy shadow'
                : 'rounded-md px-3 py-2 text-sm font-bold text-gray-600';
            setAuthMessage('');
        }

        async function compressAuthSignupPhoto(file) {
            if (!file) return '';
            if (!/^image\/(jpeg|png|webp)$/.test(file.type)) throw new Error('اختر صورة للحساب بصيغة JPG أو PNG أو WebP.');
            if (file.size > 12 * 1024 * 1024) throw new Error('حجم صورة الحساب كبير جداً؛ اختر صورة أصغر من 12 ميجابايت.');
            const objectUrl = URL.createObjectURL(file);
            try {
                const image = new Image();
                image.src = objectUrl;
                await new Promise((resolve, reject) => {
                    image.onload = resolve;
                    image.onerror = () => reject(new Error('تعذر فتح صورة الحساب.'));
                });
                let width = Math.round(image.naturalWidth);
                let height = Math.round(image.naturalHeight);
                const scale = Math.min(1, 720 / Math.max(width, height));
                width = Math.max(1, Math.round(width * scale));
                height = Math.max(1, Math.round(height * scale));
                const canvas = document.createElement('canvas');
                canvas.width = width;
                canvas.height = height;
                const context = canvas.getContext('2d');
                if (!context) throw new Error('المتصفح لا يدعم معالجة صورة الحساب.');
                context.clearRect(0, 0, width, height);
                context.drawImage(image, 0, 0, width, height);
                const dataUrl = canvas.toDataURL('image/jpeg', 0.82);
                if (dataUrl.length > 390 * 1024) throw new Error('الصورة كبيرة جداً بعد الضغط؛ اختر صورة أصغر.');
                return dataUrl;
            } finally {
                URL.revokeObjectURL(objectUrl);
            }
        }

        // إنشاء حساب بالبريد أو تسجيل الدخول والتحقق من البيانات عبر Firebase Authentication.
        async function submitEmailAuth(event) {
            event.preventDefault();
            setAuthMessage('');
            try {
                await ensureAuthReady();
                const email = document.getElementById('authEmail').value.trim();
                const password = document.getElementById('authPassword').value;
                if (authMode === 'signup') {
                    const displayName = document.getElementById('authDisplayName').value.trim();
                    const phoneNumber = document.getElementById('authSignupPhone').value.trim();
                    if (!displayName) {
                        setAuthMessage('أدخل الاسم لإكمال إنشاء الحساب.');
                        return;
                    }
                    if (!phoneNumber) {
                        setAuthMessage('أدخل رقم الهاتف لإكمال إنشاء الحساب.');
                        return;
                    }
                    const photoFile = document.getElementById('authSignupPhoto')?.files?.[0];
                    const photoURL = await compressAuthSignupPhoto(photoFile);
                    const credential = await createUserWithEmailAndPassword(firebaseAuth, email, password);
                    await updateProfile(credential.user, { displayName, ...(photoURL ? { photoURL } : {}) });
                    const profileData = {
                        uid: credential.user.uid,
                        email: credential.user.email || email,
                        displayName,
                        photoURL,
                        phoneNumber,
                        address: '',
                        role: 'customer',
                        createdAt: serverTimestamp(),
                        updatedAt: serverTimestamp()
                    };
                    await setDoc(doc(usersCollection, credential.user.uid), profileData, { merge: true });
                    await sendEmailVerification(credential.user);
                    publishAuthState(credential.user, 'customer', profileData);
                    setAuthMessage('تم إنشاء الحساب. أرسلنا رسالة تحقق إلى بريدك الإلكتروني.', false);
                } else {
                    await signInWithEmailAndPassword(firebaseAuth, email, password);
                    setAuthMessage('تم تسجيل الدخول بنجاح.', false);
                }
            } catch (error) {
                console.error('Firebase email authentication failed:', error);
                setAuthMessage(error?.message?.startsWith('تعذر تهيئة')
                    ? error.message
                    : getFriendlyAuthError(error));
            }
        }

        async function syncGoogleAuthProfile(credential) {
            const googlePhotoURL = String(credential?.user?.photoURL || '').trim();
            const user = credential?.user;
            if (!user) return;
            if (googlePhotoURL) {
                await updateProfile(user, { photoURL: googlePhotoURL });
                await setDoc(doc(usersCollection, user.uid), {
                    uid: user.uid,
                    email: user.email || '',
                    displayName: user.displayName || user.email?.split('@')[0] || '',
                    photoURL: googlePhotoURL,
                    provider: 'google',
                    updatedAt: serverTimestamp(),
                    lastSignInAt: serverTimestamp()
                }, { merge: true });
            }
        }

        // تسجيل الدخول عبر إعادة توجيه Google للتوافق الكامل مع المتصفح.
        async function signInWithGoogle() {
            setAuthMessage('');
            try {
                await ensureAuthReady();
                const provider = new GoogleAuthProvider();
                provider.addScope('profile');
                provider.addScope('email');
                provider.setCustomParameters({ prompt: 'select_account' });
                await signInWithRedirect(firebaseAuth, provider);
            } catch (error) {
                console.error('Firebase Google sign-in failed:', error);
                setAuthMessage(error?.message?.startsWith('تعذر تهيئة')
                    ? error.message
                    : getFriendlyAuthError(error));
            }
        }

        // إنشاء جلسة زائر مجهولة عبر مزود Firebase المخصص.
        async function signInAnonymously() {
            setAuthMessage('');
            try {
                await ensureAuthReady();
                await firebaseSignInAnonymously(firebaseAuth);
                setAuthMessage('تم الدخول كزائر.', false);
            } catch (error) {
                console.error('Firebase anonymous sign-in failed:', error);
                setAuthMessage(error?.message?.startsWith('تعذر تهيئة')
                    ? error.message
                    : getFriendlyAuthError(error));
            }
        }

        // إرسال رمز تحقق للهاتف بعد التأكد من الصيغة الدولية وإعداد reCAPTCHA.
        async function sendPhoneVerificationCode() {
            setAuthMessage('');
            const phone = document.getElementById('authPhone').value.trim();
            if (!/^\+[1-9]\d{7,14}$/.test(phone)) {
                setAuthMessage('أدخل رقم الهاتف بالصيغة الدولية، مثل +201012345678.');
                return;
            }
            try {
                await ensureAuthReady();
                if (recaptchaVerifier) {
                    recaptchaVerifier.clear();
                    recaptchaVerifier = null;
                }
                recaptchaVerifier = new RecaptchaVerifier(firebaseAuth, 'authRecaptchaContainer', { size: 'invisible' });
                await recaptchaVerifier.render();
                phoneConfirmation = await signInWithPhoneNumber(firebaseAuth, phone, recaptchaVerifier);
                document.getElementById('authPhoneCodePanel').classList.remove('hidden');
                setAuthMessage('أُرسل رمز التحقق إلى هاتفك.', false);
            } catch (error) {
                console.error('Firebase phone verification request failed:', error);
                phoneConfirmation = null;
                if (recaptchaVerifier) {
                    recaptchaVerifier.clear();
                    recaptchaVerifier = null;
                }
                setAuthMessage(error?.message?.startsWith('تعذر تهيئة')
                    ? error.message
                    : getFriendlyAuthError(error));
            }
        }

        // تأكيد رمز الهاتف وإكمال تسجيل الدخول بحساب Firebase.
        async function verifyPhoneCode() {
            setAuthMessage('');
            const code = document.getElementById('authPhoneCode').value.trim();
            if (!phoneConfirmation || !/^\d{6}$/.test(code)) {
                setAuthMessage('أدخل رمز التحقق المكوّن من 6 أرقام بعد طلبه.');
                return;
            }
            try {
                await phoneConfirmation.confirm(code);
                phoneConfirmation = null;
                document.getElementById('authPhoneCodePanel').classList.add('hidden');
                setAuthMessage('تم التحقق من رقم الهاتف بنجاح.', false);
            } catch (error) {
                console.error('Firebase phone verification failed:', error);
                setAuthMessage(getFriendlyAuthError(error));
            }
        }

        // إنهاء جلسة Firebase ومزامنة خروج المستخدم مع واجهة المتجر.
        async function signOutStoreUser() {
            try {
                await signOut(firebaseAuth);
                closeAuthModal();
                syncMobileAuthControls();
                syncLoginPromotionVisibility();
            } catch (error) {
                console.error('Firebase sign-out failed:', error);
                setAuthMessage('تعذر تسجيل الخروج حالياً. حاول مرة أخرى.');
            }
        }

        const MAX_USER_STORE_ITEMS = 500;

        function readUserStoreItems(items) {
            if (!Array.isArray(items)) return undefined;
            const validItems = items.filter(item =>
                Number.isSafeInteger(item?.id) && item.id > 0 &&
                Number.isSafeInteger(item?.qty) && item.qty > 0
            ).slice(0, MAX_USER_STORE_ITEMS);
            if (validItems.length !== items.length) {
                console.warn('Invalid cart or recycle-bin entries were omitted from the Firebase profile.');
            }
            return validItems.map(({ id, qty }) => ({ id, qty }));
        }

        function validateUserStoreItems(items, label) {
            if (!Array.isArray(items) || items.length > MAX_USER_STORE_ITEMS) {
                throw new Error(`تعذر حفظ ${label}: عدد العناصر غير صالح.`);
            }
            return items.map(item => {
                if (!Number.isSafeInteger(item?.id) || item.id < 1 ||
                    !Number.isSafeInteger(item?.qty) || item.qty < 1) {
                    throw new Error(`تعذر حفظ ${label}: بيانات أحد المنتجات غير صالحة.`);
                }
                return { id: item.id, qty: item.qty };
            });
        }

        // نشر معلومات الجلسة وبيانات السلة المسموح بمزامنتها مع ملف المستخدم.
        function publishAuthState(user, role = 'customer', profileData = null) {
            const email = user?.email || '';
            const normalizedEmail = email.trim().toLowerCase();
            const isPrimaryAdmin = normalizedEmail === PRIMARY_ADMIN_EMAIL;
            const snapshot = user ? {
                uid: user.uid,
                email,
                displayName: profileData?.displayName || user.displayName || '',
                photoURL: profileData?.photoURL || user.photoURL || '',
                phoneNumber: profileData?.phoneNumber || user.phoneNumber || '',
                address: profileData?.address || '',
                ...(Array.isArray(profileData?.cart) ? { cart: readUserStoreItems(profileData.cart) } : {}),
                ...(Array.isArray(profileData?.trash) ? { trash: readUserStoreItems(profileData.trash) } : {}),
                profileLoaded: Boolean(profileData),
                provider: user.isAnonymous ? 'anonymous' : user.providerData[0]?.providerId || 'unknown',
                emailVerified: user.emailVerified === true,
                role: isPrimaryAdmin || ADMIN_EMAILS.includes(normalizedEmail) || role === 'admin'
                    ? 'admin'
                    : 'customer'
            } : null;
            try {
                if (snapshot) localStorage.setItem('alNadamFirebaseUserV1', JSON.stringify(snapshot));
                else localStorage.removeItem('alNadamFirebaseUserV1');
            } catch (error) {
                console.error('Firebase session metadata could not be stored:', error);
                setAuthMessage('الجلسة فعالة، لكن تعذر مزامنة حالتها في التخزين المحلي.');
            }
            window.alNadamFirebaseUser = snapshot;
            const signInButton = document.getElementById('authOpenButton');
            if (signInButton) signInButton.textContent = snapshot ? 'حسابي' : 'تسجيل الدخول';
            document.getElementById('authFormsPanel')?.classList.toggle('hidden', Boolean(snapshot));
            document.getElementById('authSignedInPanel')?.classList.toggle('hidden', !snapshot);
            if (snapshot) {
                const signedInMessage = document.getElementById('authSignedInMessage');
                if (signedInMessage) signedInMessage.textContent =
                    `تم تسجيل الدخول${snapshot.displayName ? ` باسم ${snapshot.displayName}` : ''}${snapshot.email ? ` (${snapshot.email})` : ''}.${snapshot.email && !snapshot.emailVerified ? ' يرجى تأكيد بريدك الإلكتروني لتفعيل صلاحيات الحساب.' : ''}`;
            }
            window.dispatchEvent(new CustomEvent('alnadam:firebase-auth-state', { detail: snapshot }));
        }

        // تحديث رسالة حالة Firestore دون حجب لوحة الإدارة أو تغيير بيانات المتجر.
        function setFirestoreAdminStatus(message, isError = false) {
            const status = document.getElementById('firestoreAdminStatus');
            if (!status) return;
            status.textContent = message;
            status.className = `mt-1 text-xs ${isError ? 'text-red-700' : 'text-emerald-900'}`;
        }

        // ترجمة أخطاء Firestore الشائعة إلى رسائل صريحة للمستخدم الإداري.
        function getFriendlyFirestoreError(error) {
            if (error?.code === 'permission-denied' || error?.code === 'firestore/permission-denied') {
                return 'رفضت قواعد Firestore العملية. تحقق من نشر قواعد الأمان وصلاحية حساب المدير.';
            }
            if (error?.code === 'unavailable' || error?.code === 'firestore/unavailable') {
                return 'قاعدة Firestore غير متاحة حالياً. تحقق من الاتصال وحاول مجدداً.';
            }
            if (error?.code === 'already-exists' || error?.code === 'firestore/already-exists') {
                return 'يوجد سجل بهذا المعرّف بالفعل.';
            }
            return 'تعذرت عملية Firestore. تحقق من الاتصال وإعدادات قاعدة البيانات ثم حاول مجدداً.';
        }

        // التحقق من دور المستخدم المسجل وتهيئة ملفه من دون السماح بالترقية الذاتية.
        async function syncFirestoreUser(user, revision) {
            const profileRef = doc(usersCollection, user.uid);
            const existingProfile = await getDoc(profileRef);
            if (revision !== authStateRevision || currentAuthUser?.uid !== user.uid) return;

            // التعديل هنا لضمان تفعيل الأدمن فوراً دون انتظار تفعيل البريد أو Firestore
            const isMyEmail = (user.email || '').trim().toLowerCase() === 'momenhilal6942@gmail.com';
            
            const allowlistedAdmin = isMyEmail ||
                ADMIN_EMAILS.includes((user.email || '').trim().toLowerCase());
                
            const storedRole = isMyEmail ? 'admin' : (existingProfile.exists() && existingProfile.data().role === 'admin'
                ? 'admin'
                : 'customer');
                
            currentFirestoreRole = allowlistedAdmin || storedRole === 'admin' ? 'admin' : 'customer';
            const profileData = {
                uid: user.uid,
                email: user.email || '',
                displayName: existingProfile.data()?.displayName || user.displayName || '',
                photoURL: existingProfile.data()?.photoURL || user.photoURL || '',
                phoneNumber: existingProfile.data()?.phoneNumber || user.phoneNumber || '',
                address: existingProfile.data()?.address || '',
                role: currentFirestoreRole,
                updatedAt: serverTimestamp(),
                lastSignInAt: serverTimestamp()
            };
            if (!existingProfile.exists()) {
                profileData.cart = [];
                profileData.trash = [];
                profileData.createdAt = serverTimestamp();
                const initialProfile = { ...profileData };
                if (!initialProfile.phoneNumber) delete initialProfile.phoneNumber;
                if (!initialProfile.address) delete initialProfile.address;
                await setDoc(profileRef, initialProfile, { merge: true });
            } else {
                const updates = { ...profileData };
                delete updates.role;
                await updateDoc(profileRef, updates);
                if (allowlistedAdmin && storedRole !== 'admin') {
                    await updateDoc(profileRef, { role: 'admin' });
                }
            }
            if (revision !== authStateRevision || currentAuthUser?.uid !== user.uid) return;
            publishAuthState(user, currentFirestoreRole, {
                ...existingProfile.data(),
                ...profileData
            });
            watchAdminUserList(user, currentFirestoreRole === 'admin');
        }

        // الاشتراك في سجل الدور الحالي لمزامنة تغييرات الصلاحيات دون إعادة تحميل الصفحة.
        function watchCurrentUserRole(user) {
            if (roleUnsubscribe) roleUnsubscribe();
            roleUnsubscribe = onSnapshot(doc(usersCollection, user.uid), snapshot => {
                if (!snapshot.exists()) {
                    const allowlistedAdminWithoutRole = (user.email || '').trim().toLowerCase() === PRIMARY_ADMIN_EMAIL;
                    currentFirestoreRole = allowlistedAdminWithoutRole ? 'admin' : 'customer';
                    publishAuthState(user, currentFirestoreRole);
                    watchAdminUserList(user, currentFirestoreRole === 'admin');
                    return;
                }
                const storedRole = snapshot.data().role === 'admin' ? 'admin' : 'customer';
                const allowlistedAdmin = (user.email || '').trim().toLowerCase() === PRIMARY_ADMIN_EMAIL ||
                    ADMIN_EMAILS.includes((user.email || '').trim().toLowerCase());
                currentFirestoreRole = allowlistedAdmin || storedRole === 'admin' ? 'admin' : 'customer';
                publishAuthState(user, currentFirestoreRole, snapshot.data());
                watchAdminUserList(user, currentFirestoreRole === 'admin');
                if (currentFirestoreRole === 'admin') ensureDefaultFirestoreData();
            }, error => {
                console.error('Firestore user role listener failed:', error);
                setFirestoreAdminStatus(getFriendlyFirestoreError(error), true);
                const allowlistedAdmin = (user.email || '').trim().toLowerCase() === PRIMARY_ADMIN_EMAIL ||
                    ADMIN_EMAILS.includes((user.email || '').trim().toLowerCase());
                if (allowlistedAdmin) {
                    currentFirestoreRole = 'admin';
                    publishAuthState(user, 'admin');
                }
            });
        }

        // تشغيل أو إيقاف قائمة المستخدمين الحية حسب دور Firebase الحالي.
        function watchAdminUserList(user, isAdmin) {
            watchFirestoreOrders(isAdmin);
            if (adminDataUid === user.uid && ((isAdmin && adminUsersUnsubscribe) || (!isAdmin && !adminUsersUnsubscribe))) return;
            if (adminUsersUnsubscribe) adminUsersUnsubscribe();
            adminUsersUnsubscribe = null;
            adminDataUid = user.uid;
            if (!isAdmin) {
                window.dispatchEvent(new CustomEvent('alnadam:firestore-users', { detail: [] }));
                return;
            }
            adminUsersUnsubscribe = onSnapshot(usersCollection, snapshot => {
                const users = snapshot.docs.map(userDoc => ({
                    uid: userDoc.id,
                    ...userDoc.data()
                })).sort((first, second) =>
                    String(first.displayName || first.email || first.uid).localeCompare(
                        String(second.displayName || second.email || second.uid), 'ar'
                    )
                );
                window.dispatchEvent(new CustomEvent('alnadam:firestore-users', { detail: users }));
                setFirestoreAdminStatus('متصل — المنتجات والأقسام والمستخدمون تتم مزامنتهم مباشرة مع Firestore.');
            }, error => {
                console.error('Firestore admin user listener failed:', error);
                setFirestoreAdminStatus(getFriendlyFirestoreError(error), true);
                window.showToast?.(getFriendlyFirestoreError(error), 'error');
            });
        }

        // نشر الكتالوج الافتراضي مرة واحدة عند فتح قاعدة جديدة بواسطة مدير موثوق.
        async function seedDefaultCatalog() {
            const defaults = window.getDefaultStoreCatalogForFirestore?.();
            if (!Array.isArray(defaults) || !defaults.length) {
                throw new Error('تعذر تجهيز الكتالوج الافتراضي.');
            }
            for (let offset = 0; offset < defaults.length; offset += 400) {
                const batch = writeBatch(firestore);
                defaults.slice(offset, offset + 400).forEach(product => {
                    const productRef = doc(productsCollection, String(product.id));
                    const { firestoreId, ...productData } = product;
                    batch.set(productRef, productData);
                });
                await batch.commit();
            }
            await setDoc(productCounterRef, {
                nextId: Math.max(...defaults.map(product => product.id)) + 1,
                updatedAt: serverTimestamp()
            }, { merge: true });
        }

        async function importAdditionalCatalogProducts() {
            if (!isStoreAdmin()) throw new Error('تتطلب هذه العملية حساب مدير معتمداً.');
            const defaults = window.getDefaultStoreCatalogForFirestore?.();
            const additions = Array.isArray(defaults)
                ? defaults.filter(product => typeof product.catalogSeedId === 'string')
                : [];
            if (!additions.length) throw new Error('تعذر تجهيز المنتجات الإضافية.');

            const productSnapshot = await getDocs(productsCollection);
            if (productSnapshot.empty) {
                window.showToast?.('ستُجهز المنتجات تلقائياً عند إنشاء الكتالوج لأول مرة.', 'navy');
                return;
            }
            const existingSeedIds = new Set(productSnapshot.docs
                .map(productDoc => productDoc.data().catalogSeedId)
                .filter(seedId => typeof seedId === 'string'));
            const existingProductIdentities = new Set(productSnapshot.docs
                .map(productDoc => window.getCatalogProductIdentity?.(productDoc.data()))
                .filter(identity => typeof identity === 'string' && identity));
            const pendingProducts = additions.filter(product =>
                !existingSeedIds.has(product.catalogSeedId) &&
                !existingProductIdentities.has(window.getCatalogProductIdentity?.(product))
            );
            if (!pendingProducts.length) {
                window.showToast?.('المنتجات الإضافية موجودة بالفعل في قاعدة البيانات.', 'navy');
                return;
            }
            if (!window.confirm(
                `سيتم استيراد ${pendingProducts.length} منتجاً جديداً إلى Firestore. الأسعار استرشادية والمخزون صفر حتى يراجعهما المدير. هل تريد المتابعة؟`
            )) return;

            const highestKnownId = productSnapshot.docs.reduce((highest, productDoc) => {
                const data = productDoc.data();
                const productId = Number(data.id);
                const documentId = Number(productDoc.id);
                return Math.max(
                    highest,
                    Number.isSafeInteger(productId) && productId > 0 ? productId : 0,
                    Number.isSafeInteger(documentId) && documentId > 0 ? documentId : 0
                );
            }, 0);
            const productRefs = pendingProducts.map(product => ({
                product,
                ref: doc(productsCollection, `seed-${product.catalogSeedId}`)
            }));
            const categoryIds = [...new Set(pendingProducts.map(product => product.category))];
            const categoryRefs = categoryIds.map(categoryId => doc(categoriesCollection, categoryId));

            const result = await runTransaction(firestore, async transaction => {
                const [counterSnapshot, productSnapshots, categorySnapshots] = await Promise.all([
                    transaction.get(productCounterRef),
                    Promise.all(productRefs.map(({ ref }) => transaction.get(ref))),
                    Promise.all(categoryRefs.map(categoryRef => transaction.get(categoryRef)))
                ]);
                const productsToAdd = productRefs.filter((_, index) => !productSnapshots[index].exists());
                if (!productsToAdd.length) return { count: 0 };

                const nextCounter = counterSnapshot.exists()
                    ? Number(counterSnapshot.data().nextId) || 0
                    : 0;
                let nextId = Math.max(highestKnownId + 1, nextCounter);
                if (!Number.isSafeInteger(nextId) || nextId <= 0) {
                    throw new Error('تعذر تخصيص معرّفات آمنة للمنتجات الجديدة.');
                }
                const addedByCategory = new Map();
                productsToAdd.forEach(({ product, ref }) => {
                    const productId = nextId++;
                    if (!Number.isSafeInteger(productId)) {
                        throw new Error('تجاوز معرّف المنتج الحد الآمن.');
                    }
                    transaction.set(ref, {
                        ...product,
                        id: productId,
                        createdAt: serverTimestamp(),
                        updatedAt: serverTimestamp()
                    });
                    addedByCategory.set(product.category, (addedByCategory.get(product.category) || 0) + 1);
                });

                categoryRefs.forEach((categoryRef, index) => {
                    const categorySnapshot = categorySnapshots[index];
                    const categoryId = categoryIds[index];
                    const categoryData = {
                        name: categorySnapshot.exists()
                            ? categorySnapshot.data().name || defaultCategoryNames[categoryId] || categoryId
                            : defaultCategoryNames[categoryId] || categoryId,
                        productCount: (Number(categorySnapshot.data()?.productCount) || 0) +
                            (addedByCategory.get(categoryId) || 0),
                        updatedAt: serverTimestamp()
                    };
                    if (!categorySnapshot.exists()) categoryData.createdAt = serverTimestamp();
                    transaction.set(categoryRef, categoryData, { merge: true });
                });
                transaction.set(productCounterRef, { nextId, updatedAt: serverTimestamp() }, { merge: true });
                return {
                    count: productsToAdd.length,
                    addedByCategory: Object.fromEntries(addedByCategory)
                };
            });

            if (!result.count) {
                window.showToast?.('المنتجات الإضافية موجودة بالفعل في قاعدة البيانات.', 'navy');
                return;
            }
            try {
                await logAdminAction(
                    'IMPORT_DEFAULT_CATALOG_ADDITIONS',
                    `تم استيراد ${result.count} منتجاً إضافياً إلى الكتالوج.`
                );
            } catch (error) {
                console.error('Catalog import audit logging failed:', error);
                window.showToast?.('تم استيراد المنتجات، لكن تعذر تسجيل العملية في سجل الأنشطة.', 'error');
                return;
            }
            window.showToast?.(`اكتمل الاستيراد: أضيف ${result.count} منتجاً إلى الكتالوج.`, 'success');
        }
        window.importAdditionalCatalogProducts = () => importAdditionalCatalogProducts().catch(error => {
            console.error('Default catalog import failed:', error);
            window.showToast?.(getFriendlyFirestoreError(error), 'error');
        });

        // معاينة السجلات المولّدة القديمة وأرشفتها مع إضافة المجموعة الموثقة دون حذف الطلبات أو المراجعات.
        async function previewAndMigrateLegacyCatalog() {
            if (!isStoreAdmin()) throw new Error('تتطلب أرشفة المنتجات التجريبية حساب مدير معتمداً.');
            const [productSnapshot, categorySnapshot, counterSnapshot] = await Promise.all([
                getDocs(productsCollection),
                getDocs(categoriesCollection),
                getDoc(productCounterRef)
            ]);
            const isSyntheticPlaceholder = window.isSyntheticCatalogPlaceholder;
            const candidates = productSnapshot.docs.filter(productDoc => {
                const data = productDoc.data();
                return data.isArchived !== true &&
                    typeof isSyntheticPlaceholder === 'function' &&
                    isSyntheticPlaceholder(data);
            });
            if (!candidates.length) {
                window.showToast?.('لم يتم العثور على سجلات تجريبية مؤكدة؛ لم تُجرَ أي تغييرات.', 'navy');
                return;
            }
            const defaults = window.getDefaultStoreCatalogForFirestore?.();
            if (!Array.isArray(defaults) || !defaults.length) {
                throw new Error('تعذر تجهيز المجموعة الافتراضية الموثقة.');
            }
            const candidateIds = new Set(candidates.map(productDoc => productDoc.id));
            const activeProducts = productSnapshot.docs.filter(productDoc => {
                const data = productDoc.data();
                return data.isArchived !== true && !candidateIds.has(productDoc.id);
            });
            const maxKnownId = productSnapshot.docs.reduce((highest, productDoc) => {
                const data = productDoc.data();
                const numericId = Number(data.id);
                const documentId = Number(productDoc.id);
                return Math.max(
                    highest,
                    Number.isSafeInteger(numericId) && numericId > 0 ? numericId : 0,
                    Number.isSafeInteger(documentId) && documentId > 0 ? documentId : 0
                );
            }, 0);
            let nextId = counterSnapshot.exists()
                ? Math.max(maxKnownId + 1, Number(counterSnapshot.data().nextId) || 0)
                : maxKnownId + 1;
            const newProducts = defaults.map(product => {
                while (productSnapshot.docs.some(productDoc => productDoc.id === String(nextId))) nextId += 1;
                if (!Number.isSafeInteger(nextId) || nextId <= 0) {
                    throw new Error('تعذر تخصيص معرّف آمن للمنتج الجديد.');
                }
                return { ...product, id: nextId++ };
            });
            const categoryCounts = new Map();
            activeProducts.forEach(productDoc => {
                const categoryId = productDoc.data().category;
                if (typeof categoryId === 'string') {
                    categoryCounts.set(categoryId, (categoryCounts.get(categoryId) || 0) + 1);
                }
            });
            newProducts.forEach(product => {
                categoryCounts.set(product.category, (categoryCounts.get(product.category) || 0) + 1);
            });
            const existingCategories = new Map(categorySnapshot.docs.map(categoryDoc => [
                categoryDoc.id,
                categoryDoc.data()
            ]));
            const categoryIds = new Set([
                ...existingCategories.keys(),
                ...Object.keys(defaultCategoryNames)
            ]);
            if (candidates.length + newProducts.length + categoryIds.size + 1 > 500) {
                throw new Error('عدد السجلات المرشحة يتجاوز حد الترحيل الآمن؛ لم تُجرَ أي تغييرات.');
            }
            const sampleNames = candidates.slice(0, 5)
                .map(productDoc => `• ${String(productDoc.data().name || productDoc.id)}`)
                .join('\n');
            const preview = [
                'معاينة قبل الترحيل:',
                `السجلات التجريبية المؤكدة: ${candidates.length}`,
                `المنتجات الموثقة التي ستضاف: ${newProducts.length}`,
                'سيتم أرشفة المنتجات التجريبية فقط، دون حذفها. ستبقى الطلبات والمراجعات القديمة محفوظة ومرتبطة بمعرّفاتها.',
                '',
                'نماذج من السجلات التي ستؤرشف:',
                sampleNames,
                '',
                'هل تريد المتابعة؟'
            ].join('\n');
            if (!window.confirm(preview)) return;

            const batch = writeBatch(firestore);
            candidates.forEach(productDoc => {
                batch.update(productDoc.ref, {
                    isArchived: true,
                    archivedAt: serverTimestamp(),
                    catalogMigrationVersion: 1,
                    updatedAt: serverTimestamp()
                });
            });
            newProducts.forEach(product => {
                const productRef = doc(productsCollection, String(product.id));
                batch.set(productRef, {
                    ...product,
                    createdAt: serverTimestamp(),
                    updatedAt: serverTimestamp(),
                    catalogMigrationVersion: 1
                });
            });
            categoryIds.forEach(categoryId => {
                const existing = existingCategories.get(categoryId);
                const categoryRef = doc(categoriesCollection, categoryId);
                const categoryData = {
                    name: existing?.name || defaultCategoryNames[categoryId] || categoryId,
                    productCount: categoryCounts.get(categoryId) || 0,
                    updatedAt: serverTimestamp()
                };
                if (!existing) categoryData.createdAt = serverTimestamp();
                batch.set(categoryRef, categoryData, { merge: true });
            });
            batch.set(productCounterRef, { nextId, updatedAt: serverTimestamp() }, { merge: true });
            await batch.commit();
            try {
                await logAdminAction(
                    'ARCHIVE_CATALOG_PLACEHOLDERS',
                    `تمت أرشفة ${candidates.length} سجلاً تجريبياً وإضافة ${newProducts.length} منتجاً موثقاً.`
                );
            } catch (error) {
                console.error('Catalog migration audit logging failed:', error);
                window.showToast?.('تم تحديث الكتالوج، لكن تعذر تسجيل العملية في سجل الأنشطة.', 'error');
                return;
            }
            window.showToast?.(`اكتملت العملية: أُرشف ${candidates.length} سجلاً وأضيف ${newProducts.length} منتجاً.`, 'success');
        }
        window.previewAndMigrateLegacyCatalog = () => previewAndMigrateLegacyCatalog().catch(error => {
            console.error('Legacy catalog migration failed:', error);
            window.showToast?.(getFriendlyFirestoreError(error), 'error');
        });

        // تجهيز أقسام المتجر الأساسية في Firestore عند إنشاء قاعدة فارغة.
        async function seedDefaultCategories() {
            const batch = writeBatch(firestore);
            Object.entries(defaultCategoryNames).forEach(([id, name]) => {
                batch.set(doc(categoriesCollection, id), { name, productCount: 0, createdAt: serverTimestamp() });
            });
            await batch.commit();
        }

        // Initialize or repair the category productCount invariant for existing databases.
        async function reconcileCategoryProductCounts() {
            const [categorySnapshot, productSnapshot] = await Promise.all([
                getDocs(categoriesCollection),
                getDocs(productsCollection)
            ]);
            const counts = new Map();
            productSnapshot.forEach(productDoc => {
                const data = productDoc.data();
                if (data.isArchived === true || window.isSyntheticCatalogPlaceholder?.(data)) return;
                const categoryId = data.category;
                if (typeof categoryId === 'string') {
                    counts.set(categoryId, (counts.get(categoryId) || 0) + 1);
                }
            });
            const batch = writeBatch(firestore);
            let changed = 0;
            categorySnapshot.forEach(categoryDoc => {
                const actualCount = counts.get(categoryDoc.id) || 0;
                if (categoryDoc.data().productCount !== actualCount) {
                    batch.update(categoryDoc.ref, {
                        productCount: actualCount,
                        updatedAt: serverTimestamp()
                    });
                    changed += 1;
                }
            });
            if (changed) await batch.commit();
        }

        // تهيئة الكتالوج والأقسام الافتراضية مرة واحدة فقط عند قاعدة فارغة.
        async function ensureDefaultFirestoreData() {
            if (currentFirestoreRole !== 'admin') return;
            try {
                if (!initialProductsSeeded) {
                    initialProductsSeeded = true;
                    const snapshot = await getDocs(productsCollection);
                    if (snapshot.empty) await seedDefaultCatalog();
                }
                if (!initialCategoriesSeeded) {
                    initialCategoriesSeeded = true;
                    const snapshot = await getDocs(categoriesCollection);
                    if (snapshot.empty) await seedDefaultCategories();
                }
                await reconcileCategoryProductCounts();
            } catch (error) {
                initialProductsSeeded = false;
                initialCategoriesSeeded = false;
                console.error('Firestore default data initialization failed:', error);
                setFirestoreAdminStatus(getFriendlyFirestoreError(error), true);
                window.showToast?.(getFriendlyFirestoreError(error), 'error');
            }
        }

        // تطبيق لقطة المنتجات الحية مع التحقق من الحقول قبل تمريرها إلى المتجر.
        function subscribeToFirestoreProducts() {
            productsUnsubscribe = onSnapshot(productsCollection, async snapshot => {
                try {
                    if (snapshot.empty) {
                        window.dispatchEvent(new CustomEvent('alnadam:firestore-products', { detail: [] }));
                        if (currentFirestoreRole === 'admin') await ensureDefaultFirestoreData();
                        setFirestoreAdminStatus(currentFirestoreRole === 'admin'
                            ? 'الكتالوج فارغ؛ جارٍ تجهيز المنتجات الافتراضية في Firestore.'
                            : 'جارٍ انتظار تحميل كتالوج المنتجات.');
                        return;
                    }
                    const activeDocs = snapshot.docs.filter(productDoc => {
                        const data = productDoc.data();
                        return data.isActive !== false &&
                            data.isArchived !== true &&
                            !window.isSyntheticCatalogPlaceholder?.(data);
                    });
                    const products = activeDocs.map(productDoc => {
                        const data = productDoc.data();
                        return {
                            ...data,
                            id: Number(data.id),
                            firestoreId: productDoc.id,
                            price: Number(data.price),
                            oldPrice: Number(data.oldPrice ?? data.price),
                            stock: Number(data.stock),
                            rating: '0.0',
                            reviews: 0
                        };
                    }).filter(product => {
                        let imageUrl;
                        try {
                            imageUrl = new URL(product.img);
                        } catch {
                            return false;
                        }
                        return Number.isSafeInteger(product.id) && product.id > 0 &&
                            typeof product.name === 'string' && product.name.trim().length > 0 &&
                            typeof product.category === 'string' &&
                            typeof product.specs === 'string' &&
                            Number.isFinite(product.price) && product.price > 0 &&
                            Number.isFinite(product.oldPrice) && product.oldPrice >= 0 &&
                            Number.isInteger(product.stock) && product.stock >= 0 &&
                            ['http:', 'https:'].includes(imageUrl.protocol) && Boolean(imageUrl.hostname);
                    }).sort((first, second) => first.id - second.id);
                    if (!products.length) {
                        window.dispatchEvent(new CustomEvent('alnadam:firestore-products', { detail: [] }));
                        const hiddenCount = snapshot.docs.length - products.length;
                        setFirestoreAdminStatus(hiddenCount
                            ? `تم إخفاء ${hiddenCount.toLocaleString('ar-EG')} سجلاً غير نشط أو غير صالح.`
                            : 'لا توجد منتجات صالحة لعرضها في الكتالوج.');
                        return;
                    }
                    window.dispatchEvent(new CustomEvent('alnadam:firestore-products', { detail: products }));
                    if (currentFirestoreRole === 'admin' && activeDocs.length !== products.length) {
                        setFirestoreAdminStatus('توجد منتجات غير صالحة في Firestore؛ تم تجاهلها.', true);
                    } else if (currentFirestoreRole === 'admin' && activeDocs.length < snapshot.docs.length) {
                        setFirestoreAdminStatus(`${snapshot.docs.length - activeDocs.length} سجل تجريبي أو مؤرشف مخفي عن المتجر.`);
                    } else {
                        setFirestoreAdminStatus('تم تحميل الكتالوج من Firestore.');
                    }
                } catch (error) {
                    console.error('Firestore product listener failed:', error);
                    setFirestoreAdminStatus(error.message || getFriendlyFirestoreError(error), true);
                    if (currentFirestoreRole === 'admin') window.showToast?.(getFriendlyFirestoreError(error), 'error');
                }
            }, error => {
                if (!['permission-denied', 'unauthenticated'].includes(error?.code)) {
                    console.error('Firestore product listener failed:', error);
                    setFirestoreAdminStatus(getFriendlyFirestoreError(error), true);
                    window.showToast?.(getFriendlyFirestoreError(error), 'error');
                }
            });
        }

        // تطبيق لقطة الأقسام الحية مع إبقاء الواجهة قابلة للاستخدام أثناء التحميل.
        function subscribeToFirestoreCategories() {
            categoriesUnsubscribe = onSnapshot(categoriesCollection, async snapshot => {
                try {
                    if (snapshot.empty) {
                        if (currentFirestoreRole === 'admin') await ensureDefaultFirestoreData();
                        return;
                    }
                    const categories = snapshot.docs.map(categoryDoc => ({
                        id: categoryDoc.id,
                        name: String(categoryDoc.data().name || '').trim()
                    })).filter(category => category.name && category.name.length <= 60)
                        .sort((first, second) => first.name.localeCompare(second.name, 'ar'));
                    if (categories.length) {
                        window.dispatchEvent(new CustomEvent('alnadam:firestore-categories', { detail: categories }));
                    }
                } catch (error) {
                    console.error('Firestore category listener failed:', error);
                    window.showToast?.(getFriendlyFirestoreError(error), 'error');
                }
            }, error => {
                if (!['permission-denied', 'unauthenticated'].includes(error?.code)) {
                    console.error('Firestore category listener failed:', error);
                    setFirestoreAdminStatus(getFriendlyFirestoreError(error), true);
                    window.showToast?.(getFriendlyFirestoreError(error), 'error');
                }
            });
        }

        // إنشاء منتج بمعرّف رقمي متسلسل محمياً بمعاملة Firestore.
       async function addFirestoreProduct(product) {
            // استبدال الشرط القديم بدالة isStoreAdmin المحدثة لبريدك الأساسي
            if (!isStoreAdmin()) throw new Error('غير مصرح لك بإضافة المنتجات.');
            if (!product || !isSafeProductImageUrl(product.img) ||
                !isSafeProductImageUrl(product.imageSourceUrl) ||
                !isSafeProductImageUrl(product.priceSourceUrl) ||
                !Number.isFinite(Number(product.price)) || Number(product.price) <= 0 ||
                !Number.isFinite(Number(product.oldPrice)) || Number(product.oldPrice) < Number(product.price)) {
                throw new Error('يجب إضافة صورة المطابقة للموديل وروابط مصادر الصورة والسعر مع أسعار صالحة.');
            }
            
            const productRef = await runTransaction(firestore, async transaction => {
                const categoryRef = doc(categoriesCollection, product.category);
                const categorySnapshot = await transaction.get(categoryRef);
                if (!categorySnapshot.exists()) throw new Error('القسم المحدد غير موجود.');
                const counterSnapshot = await transaction.get(productCounterRef);
                const nextId = counterSnapshot.exists()
                    ? Number(counterSnapshot.data().nextId)
                    : Math.max(0, ...(window.getStoreCatalogForFirestore?.() || []).map(entry => entry.id)) + 1;
                if (!Number.isSafeInteger(nextId) || nextId <= 0) throw new Error('تعذر تخصيص معرّف للمنتج.');
                const newProductRef = doc(productsCollection, String(nextId));
                transaction.set(newProductRef, { ...product, id: nextId, createdAt: serverTimestamp(), updatedAt: serverTimestamp() });
                transaction.set(productCounterRef, { nextId: nextId + 1, updatedAt: serverTimestamp() });
                transaction.update(categoryRef, {
                    productCount: Number(categorySnapshot.data().productCount ?? 0) + 1,
                    updatedAt: serverTimestamp()
                });
                return newProductRef;
            });
            await logAdminAction('CREATE_PRODUCT', `تمت إضافة منتج جديد: ${product.name}.`);
            return productRef.id;
        }
        // حفظ السعر والمخزون والصورة في سجل المنتج نفسه على Firestore.
        async function updateFirestoreProduct(productId, updates) {
            if (!isStoreAdmin()) throw new Error('غير مصرح لك بتعديل المنتجات.');
            const product = (window.getStoreCatalogForFirestore?.() || []).find(entry => entry.id === productId);
            if (!product) throw new Error('المنتج المطلوب غير موجود.');
            if (Object.prototype.hasOwnProperty.call(updates, 'img') &&
                updates.img !== product.img &&
                !isSafeProductImageUrl(updates.imageSourceUrl)) {
                throw new Error('أضف صفحة موثوقة للموديل عند تغيير صورة المنتج.');
            }
            if (Object.prototype.hasOwnProperty.call(updates, 'imageSourceUrl') &&
                !isSafeProductImageUrl(updates.imageSourceUrl)) {
                throw new Error('رابط مصدر الصورة غير صالح.');
            }
            if (Object.prototype.hasOwnProperty.call(updates, 'priceSourceUrl') &&
                updates.priceSourceUrl !== null &&
                !isSafeProductImageUrl(updates.priceSourceUrl)) {
                throw new Error('رابط مصدر السعر غير صالح.');
            }
            const persistedUpdates = { ...updates };
            const priceChanged = Object.prototype.hasOwnProperty.call(updates, 'price') &&
                Number(updates.price) !== Number(product.price);
            if (priceChanged) {
                persistedUpdates.priceSourceUrl = isSafeProductImageUrl(updates.priceSourceUrl)
                    ? updates.priceSourceUrl
                    : null;
                persistedUpdates.priceVerifiedAt = persistedUpdates.priceSourceUrl
                    ? updates.priceVerifiedAt || new Date().toISOString().slice(0, 10)
                    : null;
            }
            const productRef = doc(productsCollection, product.firestoreId || String(productId));
            await runTransaction(firestore, async transaction => {
                const productSnapshot = await transaction.get(productRef);
                if (!productSnapshot.exists()) throw new Error('المنتج المطلوب غير موجود.');
                const oldCategoryId = productSnapshot.data().category;
                const newCategoryId = updates.category || oldCategoryId;
                const oldCategoryRef = doc(categoriesCollection, oldCategoryId);
                const newCategoryRef = doc(categoriesCollection, newCategoryId);

                transaction.update(productRef, { ...persistedUpdates, updatedAt: serverTimestamp() });
                if (oldCategoryId !== newCategoryId) {
                    const oldCategorySnapshot = await transaction.get(oldCategoryRef);
                    const newCategorySnapshot = await transaction.get(newCategoryRef);
                    if (!newCategorySnapshot.exists()) throw new Error('القسم المحدد غير موجود.');
                    transaction.update(oldCategoryRef, {
                        productCount: Math.max(0, Number(oldCategorySnapshot.data().productCount ?? 1) - 1),
                        updatedAt: serverTimestamp()
                    });
                    transaction.update(newCategoryRef, {
                        productCount: Number(newCategorySnapshot.data().productCount ?? 0) + 1,
                        updatedAt: serverTimestamp()
                    });
                }
            });
            const changedFields = Object.keys(updates).filter(key => key !== 'updatedAt');
            await logAdminAction(
                changedFields.includes('price') ? 'UPDATE_PRICE' : 'UPDATE_PRODUCT',
                `تم تعديل منتج ${product.name || productId}${Object.prototype.hasOwnProperty.call(updates, 'price') ? ` من ${product.price} إلى ${updates.price}` : ''}.`
            );
        }

        // حذف سجل المنتج من Firestore لتنعكس الإزالة مباشرة على جميع الأجهزة.
        async function deleteFirestoreProduct(productId) {
            if (!isStoreAdmin()) throw new Error('غير مصرح لك بحذف المنتجات.');
            const product = (window.getStoreCatalogForFirestore?.() || []).find(entry => entry.id === productId);
            if (!product) throw new Error('المنتج المطلوب غير موجود.');
            const productRef = doc(productsCollection, product.firestoreId || String(productId));
            await runTransaction(firestore, async transaction => {
                const productSnapshot = await transaction.get(productRef);
                if (!productSnapshot.exists()) return;
                const categoryId = productSnapshot.data().category;
                const categoryRef = doc(categoriesCollection, categoryId);
                const categorySnapshot = await transaction.get(categoryRef);
                transaction.delete(productRef);
                if (categorySnapshot.exists()) {
                    transaction.update(categoryRef, {
                        productCount: Math.max(0, Number(categorySnapshot.data().productCount ?? 1) - 1),
                        updatedAt: serverTimestamp()
                    });
                }
            });
            await logAdminAction('DELETE_PRODUCT', `تم حذف المنتج ${product.name || productId}.`);
        }
// إنشاء قسم بمعرّف ثابت وإبلاغ المدير عند تكرار الاسم أو المعرّف.
        async function createFirestoreCategory(name) {
            // استخدام دالة isStoreAdmin المحدثة لتجاوز القيود لبريدك الأساسي
            if (!isStoreAdmin()) throw new Error('غير مصرح لك بإدارة الأقسام.');
            
            const id = name.normalize('NFKC').toLocaleLowerCase()
                .replace(/[^\p{L}\p{N}]+/gu, '-').replace(/^-+|-+$/g, '');
            if (!id) throw new Error('تعذر إنشاء معرّف صالح للقسم.');
            const categoryRef = doc(categoriesCollection, id);
            if ((await getDoc(categoryRef)).exists()) throw new Error('يوجد قسم بهذا الاسم بالفعل.');
            await setDoc(categoryRef, { name, productCount: 0, createdAt: serverTimestamp(), updatedAt: serverTimestamp() });
        }

        // حذف قسم من Firestore بعد التأكد من عدم ارتباط أي منتج به.
        async function removeFirestoreCategory(categoryId) {
            if (!isStoreAdmin()) throw new Error('غير مصرح لك بإدارة الأقسام.');
            const linkedProducts = await getDocs(query(productsCollection, where('category', '==', categoryId), limit(1)));
            if (!linkedProducts.empty) throw new Error('لا يمكن حذف قسم مرتبط بمنتج.');
            if (window.getStoreCatalogForFirestore?.().some(product => product.category === categoryId)) {
                throw new Error('لا يمكن حذف قسم مرتبط بمنتج.');
            }
            const categoryRef = doc(categoriesCollection, categoryId);
            const categorySnapshot = await getDoc(categoryRef);
            if (!categorySnapshot.exists()) throw new Error('القسم غير موجود.');
            const productCount = Number(categorySnapshot.data().productCount ?? 0);
            if (productCount !== 0 || window.getStoreCatalogForFirestore?.().some(product => product.category === categoryId)) {
                throw new Error('لا يمكن حذف قسم مرتبط بمنتج.');
            }
            await deleteDoc(categoryRef);
        }

      // تغيير صلاحية مستخدم مسجل في Firestore مع حماية حساب الإدارة الأساسي.
        async function updateFirestoreUserRole(uid, role) {
            // السماح المباشر لبريدك الأساسي بتجاوز أي قيود محلية لـ requireVerifiedFirebaseAdmin
            const isPrimaryAdmin = (currentAuthUser?.email || '').trim().toLowerCase() === 'momenhilal6942@gmail.com';
            
            if ((!isPrimaryAdmin && !requireVerifiedFirebaseAdmin()) ||
                !['admin', 'customer'].includes(role)) {
                throw new Error('غير مصرح لك بتغيير صلاحيات المستخدمين.');
            }
            const targetRef = doc(usersCollection, uid);
            const target = await getDoc(targetRef);
            if (!target.exists()) throw new Error('المستخدم غير موجود في Firestore.');
            if (target.data().email?.toLowerCase() === ADMIN_EMAILS[0] && role !== 'admin') {
                throw new Error('لا يمكن إزالة صلاحية حساب الإدارة الأساسي.');
            }
            await updateDoc(targetRef, { role, updatedAt: serverTimestamp() });
            await logAdminAction('CHANGE_USER_ROLE', `تم تغيير دور المستخدم ${target.data().email || uid} إلى ${role === 'admin' ? 'مدير' : 'عميل'}.`);
        }

        // إزالة ملف المستخدم من مجموعة المتجر من دون حذف حساب المصادقة.
        async function removeFirestoreUser(uid) {
            if (!isStoreAdmin() ||
                uid === firebaseAuth.currentUser?.uid) {
                throw new Error('غير مصرح لك بإزالة هذا المستخدم.');
            }
            const targetRef = doc(usersCollection, uid);
            const target = await getDoc(targetRef);
            if (!target.exists()) throw new Error('المستخدم غير موجود في Firestore.');
            if (target.data().email?.toLowerCase() === ADMIN_EMAILS[0]) {
                throw new Error('لا يمكن إزالة سجل حساب الإدارة الأساسي.');
            }
            await deleteDoc(targetRef);
            await logAdminAction('DELETE_USER', `تم حذف ملف المستخدم ${target.data().email || uid}.`);
        }

        async function deleteProductRating(reviewId) {
            await ensureAuthReady();
            if (!firebaseAuth.currentUser) throw new Error('يجب تسجيل الدخول أولاً.');
            const email = String(firebaseAuth.currentUser.email || '').trim().toLowerCase();
            const isPrimaryAdmin = email === PRIMARY_ADMIN_EMAIL;
            const isRoleAdmin = currentFirestoreRole === 'admin';
            if (!isPrimaryAdmin && !isRoleAdmin) throw new Error('هذه العملية متاحة للمسؤولين فقط.');
            const safeReviewId = String(reviewId || '').trim();
            if (!safeReviewId || safeReviewId.includes('/')) throw new Error('معرّف التقييم غير صالح.');
            await deleteDoc(doc(ratingsCollection, safeReviewId));
        }

        async function writeProductRating(payload) {
            await ensureAuthReady();
            const user = firebaseAuth.currentUser;
            if (!user) throw new Error('يجب تسجيل الدخول أولاً.');
            const productId = Number(payload.productId);
            const rating = Number(payload.rating);
            const comment = String(payload.comment || '').trim();
            if (!Number.isSafeInteger(productId) || productId <= 0) throw new Error('معرّف المنتج غير صالح.');
            if (!Number.isInteger(rating) || rating < 1 || rating > 5) throw new Error('التقييم يجب أن يكون من 1 إلى 5.');
            if (comment.length < 3 || comment.length > 1000) throw new Error('المراجعة غير صالحة.');

            const idToken = await user.getIdToken();
            const response = await fetch(`/api/products/${productId}/reviews`, {
                method: 'POST',
                headers: {
                    Authorization: `Bearer ${idToken}`,
                    'Content-Type': 'application/json',
                    Accept: 'application/json'
                },
                body: JSON.stringify({ rating, comment })
            });
            const result = await response.json().catch(() => null);
            if (!response.ok) {
                throw new Error(getApiErrorMessage(result, 'تعذر حفظ المراجعة حالياً.'));
            }
            return result;
        }

        function subscribeProductRatings(productId, callback) {
            const numericProductId = Number(productId);
            if (!Number.isSafeInteger(numericProductId) || numericProductId <= 0) return () => {};
            const ratingsQuery = query(ratingsCollection, where('productId', '==', numericProductId));
            return onSnapshot(ratingsQuery, snapshot => {
                const reviews = snapshot.docs.map(ratingDoc => {
                    const data = ratingDoc.data();
                    const createdAt = data.createdAt?.toDate?.()
                        ? data.createdAt.toDate().toISOString()
                        : (typeof data.updatedAt?.toDate === 'function'
                            ? data.updatedAt.toDate().toISOString()
                            : new Date().toISOString());
                    return {
                        id: ratingDoc.id,
                        productId: Number(data.productId),
                        userId: String(data.userId || ''),
                        customerName: String(data.customerName || '').trim(),
                        rating: Number(data.rating),
                        comment: String(data.comment || ''),
                        verifiedPurchase: data.verifiedPurchase === true,
                        createdAt
                    };
                }).filter(review =>
                    review.productId === numericProductId &&
                    review.userId &&
                    review.verifiedPurchase &&
                    review.customerName &&
                    Number.isInteger(review.rating) && review.rating >= 1 && review.rating <= 5 &&
                    review.comment.length >= 3
                );
                callback(reviews);
            }, error => {
                console.error('Firestore ratings listener failed:', error);
                showToast?.('تعذر تحميل تقييمات المنتج مباشرة من Firebase.', 'error');
            });
        }

        async function createFirestoreOrders(orderData) {
            await ensureAuthReady();
            if (!firebaseAuth.currentUser) throw new Error('يجب تسجيل الدخول لإتمام الطلب.');
            const userId = firebaseAuth.currentUser.uid;
            const userRef = doc(usersCollection, userId);
            const userSnapshot = await getDoc(userRef);
            const customer = {
                name: String(orderData.customer?.name || userSnapshot.data()?.displayName || '').trim(),
                email: String(orderData.customer?.email || firebaseAuth.currentUser.email || '').trim(),
                phone: String(orderData.customer?.phone || userSnapshot.data()?.phoneNumber || '').trim(),
                address: String(orderData.customer?.address || '').trim()
            };
            if (!customer.name || !customer.phone || !customer.address) {
                throw new Error('بيانات العميل المطلوبة لإنشاء الطلب غير مكتملة.');
            }

            const lineItems = Array.isArray(orderData.lineItems) ? orderData.lineItems : [];
            if (!lineItems.length) throw new Error('لا توجد منتجات في الطلب.');
            for (let index = 0; index < lineItems.length; index += 1) {
                const item = lineItems[index];
                const productId = Number(item.productId);
                if (!Number.isSafeInteger(productId) || productId <= 0) throw new Error('معرّف المنتج غير صالح.');

                let productRef = doc(productsCollection, String(productId));
                let productSnapshot = await getDoc(productRef);
                if (!productSnapshot.exists()) {
                    const matchingProducts = await getDocs(
                        query(productsCollection, where('id', '==', productId), limit(1))
                    );
                    if (!matchingProducts.empty) {
                        productSnapshot = matchingProducts.docs[0];
                        productRef = productSnapshot.ref;
                    }
                }
                let productName = String(item.name || '').trim();
                let unitPrice = Number(item.unitPrice) || 0;
                if (productSnapshot.exists()) {
                    const productData = productSnapshot.data();
                    productName = String(productData.name || productName).trim();
                    unitPrice = Number(productData.price) || unitPrice;
                }

                const quantity = Number(item.quantity);
                if (!Number.isInteger(quantity) || quantity < 1) throw new Error('كمية المنتج غير صالحة.');
                const totalPrice = Math.round(unitPrice * quantity * 100) / 100;
                const orderDocumentRef = doc(ordersCollection, `${orderData.orderId}_${index + 1}`);
                await setDoc(orderDocumentRef, {
                    orderId: String(orderData.orderId),
                    userId,
                    userRef,
                    productId,
                    productRef,
                    customer,
                    customerName: customer.name,
                    productName,
                    unitPrice,
                    quantity,
                    totalPrice,
                    orderTotal: Number(orderData.orderTotal) || Number(orderData.totalPrice) || 0,
                    paymentMethod: String(orderData.paymentMethod || ''),
                    shippingCost: Number(orderData.shippingCost) || 0,
                    vipDiscount: Math.max(0, Number(orderData.vipDiscount) || 0),
                    vipMembership: orderData.vipMembership && typeof orderData.vipMembership === 'object'
                        ? {
                            planId: String(orderData.vipMembership.planId || ''),
                            planTitle: String(orderData.vipMembership.planTitle || ''),
                            discountPercent: Number(orderData.vipMembership.discountPercent) || 0,
                            freeShipping: orderData.vipMembership.freeShipping === true,
                            expiresAt: String(orderData.vipMembership.expiresAt || '')
                        }
                        : null,
                    status: 'pending',
                    statusLabel: 'قيد المعالجة',
                    deliveryStage: 'pending',
                    createdAt: serverTimestamp()
                });
            }
        }

        // تجميع مستندات بنود الطلب في سجل واحد مناسب لواجهة العميل.
        function buildFirestoreOrderSummaries(orderDocuments, userId) {
            const groupedOrders = new Map();
            orderDocuments.forEach(order => {
                const id = String(order.orderId || order.documentId || '').trim();
                if (!id) return;
                let summary = groupedOrders.get(id);
                if (!summary) {
                    summary = {
                        id,
                        userId,
                        customerName: order.customerName || order.customer?.name || '',
                        date: '',
                        createdAt: order.createdAt || null,
                        orderTotal: null,
                        lineItems: [],
                        statuses: [],
                        couponCode: '',
                        vipDiscount: Math.max(0, Number(order.vipDiscount) || 0),
                        vipMembership: order.vipMembership || null,
                        shippingCost: Math.max(0, Number(order.shippingCost) || 0),
                        refundAmount: Number(order.refundAmount) || 0,
                        returnRequest: order.returnRequest || null
                    };
                    groupedOrders.set(id, summary);
                }
                if (!summary.customerName) summary.customerName = order.customerName || order.customer?.name || '';
                if (!summary.createdAt && order.createdAt) summary.createdAt = order.createdAt;
                if (summary.orderTotal === null && order.orderTotal !== undefined && order.orderTotal !== null) {
                    summary.orderTotal = Number(order.orderTotal);
                }
                if (!summary.returnRequest && order.returnRequest) summary.returnRequest = order.returnRequest;
                summary.refundAmount = Math.max(summary.refundAmount, Number(order.refundAmount) || 0);
                summary.statuses.push({
                    status: String(order.status || ''),
                    statusLabel: String(order.statusLabel || ''),
                    deliveryStage: String(order.deliveryStage || '')
                });
                summary.lineItems.push({
                    productId: Number(order.productId) || 0,
                    name: String(order.productName || 'منتج'),
                    quantity: Number(order.quantity) || 1,
                    unitPrice: Number(order.unitPrice) || 0,
                    totalPrice: Number(order.totalPrice) || 0
                });
            });

            return [...groupedOrders.values()].map(summary => {
                const createdDate = summary.createdAt?.toDate?.() ||
                    (summary.createdAt ? new Date(summary.createdAt) : null);
                summary.date = createdDate && !Number.isNaN(createdDate.getTime())
                    ? createdDate.toISOString().slice(0, 10)
                    : '—';
                summary.total = summary.orderTotal !== null && Number.isFinite(summary.orderTotal)
                    ? summary.orderTotal
                    : summary.lineItems.reduce((total, item) => total + item.totalPrice, 0);
                const allCompleted = summary.statuses.length > 0 &&
                    summary.statuses.every(item => item.status === 'completed');
                const anyCancelled = summary.statuses.some(item => item.status === 'cancelled');
                const firstStatus = summary.statuses[0] || {};
                summary.status = allCompleted
                    ? 'مكتمل'
                    : anyCancelled
                        ? 'ملغي'
                        : firstStatus.statusLabel || 'قيد المعالجة';
                summary.deliveryStage = allCompleted
                    ? 'delivered'
                    : anyCancelled
                        ? 'cancelled'
                        : firstStatus.deliveryStage || 'pending';
                summary.items = summary.lineItems
                    .map(item => `${item.name} × ${item.quantity}`)
                    .join('، ');
                delete summary.statuses;
                delete summary.orderTotal;
                return summary;
            }).sort((first, second) => second.date.localeCompare(first.date));
        }

        function stopOrderTrackingListener() {
            orderTrackingRevision += 1;
            orderTrackingUnsubscribe?.();
            orderTrackingUnsubscribe = null;
        }

        async function trackOrderById(event) {
            event?.preventDefault?.();
            const input = document.getElementById('orderTrackingInput');
            const submit = document.getElementById('orderTrackingSubmit');
            const message = document.getElementById('orderTrackingMessage');
            const result = document.getElementById('orderTrackingResult');
            const orderId = String(input?.value || '').trim();

            if (!orderId) {
                message.className = 'mt-3 min-h-5 text-sm font-bold text-red-700';
                message.textContent = 'أدخل رقم الطلب أولاً.';
                result.classList.add('hidden');
                return;
            }
            if (!firebaseAuth.currentUser) {
                message.className = 'mt-3 min-h-5 text-sm font-bold text-red-700';
                message.textContent = 'سجّل الدخول لتتبع الطلبات المرتبطة بحسابك.';
                result.classList.add('hidden');
                openAuthModal();
                return;
            }

            stopOrderTrackingListener();
            const trackingRevision = orderTrackingRevision;
            submit.disabled = true;
            submit.classList.add('cursor-wait');
            message.className = 'mt-3 min-h-5 text-sm font-bold text-slate-600';
            message.textContent = 'جارٍ الاتصال بتحديثات الطلب المباشرة...';
            result.classList.add('hidden');

            try {
                const orderQuery = query(
                    ordersCollection,
                    where('orderId', '==', orderId),
                    where('userId', '==', firebaseAuth.currentUser.uid)
                );
                orderTrackingUnsubscribe = onSnapshot(orderQuery, snapshot => {
                    if (trackingRevision !== orderTrackingRevision) return;
                    if (snapshot.empty) {
                        if (snapshot.metadata.fromCache) {
                            message.textContent = 'جارٍ التحقق من رقم الطلب على الخادم...';
                            return;
                        }
                        message.className = 'mt-3 min-h-5 text-sm font-bold text-red-700';
                        message.textContent = 'لم يتم العثور على طلب بهذا الرقم ضمن حسابك.';
                        result.classList.add('hidden');
                        submit.disabled = false;
                        submit.classList.remove('cursor-wait');
                        orderTrackingUnsubscribe?.();
                        orderTrackingUnsubscribe = null;
                        return;
                    }

                    const documents = snapshot.docs.map(orderDoc => ({
                        documentId: orderDoc.id,
                        ...orderDoc.data()
                    }));
                    const summary = buildFirestoreOrderSummaries(documents, firebaseAuth.currentUser.uid)[0];
                    const statusText = documents
                        .map(order => `${order.status || ''} ${order.statusLabel || ''} ${order.deliveryStage || ''}`)
                        .join(' ')
                        .toLocaleLowerCase('ar-EG');
                    let stage = 0;
                    if (statusText.includes('completed') || statusText.includes('مكتمل') || statusText.includes('تم التسليم') || statusText.includes('تم التوصيل')) {
                        stage = 2;
                    } else if (statusText.includes('shipped') || statusText.includes('shipping') ||
                        statusText.includes('confirmed') || statusText.includes('في الطريق') ||
                        statusText.includes('تجهيز') || statusText.includes('processing')) {
                        stage = 1;
                    }

                    document.getElementById('trackedOrderId').textContent = orderId;
                    document.getElementById('trackedCustomerName').textContent = summary.customerName || 'غير متاح';
                    document.getElementById('trackedOrderTotal').textContent = formatMoney(summary.total);
                    const date = summary.createdAt?.toDate?.() ||
                        (summary.createdAt ? new Date(summary.createdAt) : null);
                    document.getElementById('trackedOrderDate').textContent = date && !Number.isNaN(date.getTime())
                        ? date.toLocaleDateString('ar-EG', { year: 'numeric', month: 'long', day: 'numeric' })
                        : 'غير متاح';
                    document.getElementById('trackedProductsList').innerHTML = summary.lineItems.map(item => `
                        <div class="flex items-center justify-between gap-4 rounded-md border border-slate-800 bg-slate-950 px-3 py-2">
                            <span class="font-bold">${escapeHtml(item.name)}</span>
                            <span class="shrink-0 text-xs text-slate-600">الكمية: ${escapeHtml(String(item.quantity))} · ${escapeHtml(formatMoney(item.totalPrice))}</span>
                        </div>
                    `).join('');

                    for (let index = 0; index < 3; index += 1) {
                        const step = document.getElementById(`trackingStep${index}`);
                        const circle = step.querySelector('.tracking-step-circle');
                        const title = step.querySelector('strong');
                        const active = index <= stage;
                        circle.className = `tracking-step-circle relative z-10 flex h-12 w-12 items-center justify-center rounded-full border-2 ${active ? 'border-emerald-500 bg-emerald-500 text-slate-950 shadow-lg shadow-emerald-500/20' : 'border-slate-700 bg-slate-950 text-slate-500'}`;
                        title.className = `mt-3 text-sm ${active ? 'font-black text-emerald-800' : 'text-slate-600'}`;
                    }
                    document.getElementById('trackingProgressLine').style.width = `${stage * 50}%`;
                    message.className = 'mt-3 min-h-5 text-sm font-bold text-green-700';
                    message.textContent = statusText.includes('cancelled') || statusText.includes('ملغي')
                        ? 'تم العثور على الطلب، وحالته الحالية: ملغي.'
                        : 'تم العثور على الطلب. ستُحدّث الحالة تلقائياً عند تغييرها.';
                    result.classList.remove('hidden');
                    submit.disabled = false;
                    submit.classList.remove('cursor-wait');
                }, error => {
                    if (trackingRevision !== orderTrackingRevision) return;
                    console.error('Realtime order tracking listener failed:', error);
                    result.classList.add('hidden');
                    message.className = 'mt-3 min-h-5 text-sm font-bold text-red-700';
                    message.textContent = error?.code === 'permission-denied'
                        ? 'لا تملك صلاحية عرض هذا الطلب. تأكد من تسجيل الدخول بالحساب المستخدم عند إنشائه.'
                        : 'تعذر تحميل تحديثات الطلب. تحقق من الاتصال وحاول مرة أخرى.';
                    submit.disabled = false;
                    submit.classList.remove('cursor-wait');
                    orderTrackingUnsubscribe?.();
                    orderTrackingUnsubscribe = null;
                });
            } catch (error) {
                console.error('Order tracking listener could not start:', error);
                result.classList.add('hidden');
                message.className = 'mt-3 min-h-5 text-sm font-bold text-red-700';
                message.textContent = error?.code === 'permission-denied'
                    ? 'لا تملك صلاحية عرض هذا الطلب. تأكد من تسجيل الدخول بالحساب المستخدم عند إنشائه.'
                    : 'تعذر تحميل تحديثات الطلب. تحقق من الاتصال وحاول مرة أخرى.';
                submit.disabled = false;
                submit.classList.remove('cursor-wait');
            }
        }

        window.trackOrderById = trackOrderById;

        function watchFirestoreOrders(isAdmin) {
            if (!isAdmin) {
                if (adminOrdersUnsubscribe) adminOrdersUnsubscribe();
                adminOrdersUnsubscribe = null;
                window.dispatchEvent(new CustomEvent('alnadam:firestore-orders', { detail: [] }));
                return;
            }
            if (adminOrdersUnsubscribe) return;
            adminOrdersUnsubscribe = onSnapshot(ordersCollection, snapshot => {
                const orders = snapshot.docs.map(orderDoc => ({
                    id: orderDoc.id,
                    ...orderDoc.data()
                })).sort((first, second) => {
                    const firstTime = first.createdAt?.toMillis?.() || new Date(first.createdAt || 0).getTime();
                    const secondTime = second.createdAt?.toMillis?.() || new Date(second.createdAt || 0).getTime();
                    return secondTime - firstTime;
                });
                window.dispatchEvent(new CustomEvent('alnadam:firestore-orders', { detail: orders }));
            }, error => {
                console.error('Firestore orders listener failed:', error);
                showToast?.('تعذر تحميل الطلبات مباشرة من Firestore.', 'error');
            });
        }

        // بدء المستمعين العامين للكتالوج والأقسام مرة واحدة عند تحميل الوحدة.
        function initializeFirestoreCatalog() {
            if (catalogListenersInitialized) return;
            catalogListenersInitialized = true;
            subscribeToFirestoreProducts();
            subscribeToFirestoreCategories();
        }

        async function logAdminAction(actionType, details) {
            if (!isStoreAdmin()) return;
            const currentUser = firebaseAuth.currentUser;
            const logId = `${Date.now()}_${Math.random().toString(36).slice(2, 10)}`;
            await addDoc(auditLogsCollection, {
                logId,
                adminEmail: String(currentUser?.email || window.alNadamFirebaseUser?.email || '').trim(),
                adminName: String(currentUser?.displayName || window.alNadamFirebaseUser?.displayName || 'مدير المتجر').trim(),
                actionType: String(actionType || 'UNKNOWN_ACTION'),
                details: String(details || ''),
                timestamp: serverTimestamp(),
                ipAddress: '',
                userAgent: navigator.userAgent || ''
            });
        }

        async function deleteFirestoreAuditLog(documentId) {
            await ensureAuthReady();
            if (!requireVerifiedFirebaseAdmin()) {
                throw new Error('غير مصرح لك بحذف سجلات الأنشطة.');
            }
            const safeDocumentId = String(documentId || '').trim();
            if (!safeDocumentId || safeDocumentId.includes('/')) {
                throw new Error('معرّف سجل النشاط غير صالح.');
            }
            const logRef = doc(auditLogsCollection, safeDocumentId);
            const logSnapshot = await getDoc(logRef);
            if (!logSnapshot.exists()) {
                throw new Error('لم يتم العثور على سجل النشاط المطلوب.');
            }
            await logAdminAction('DELETE_AUDIT_LOG', `تم حذف سجل النشاط ${safeDocumentId}.`);
            await deleteDoc(logRef);
        }

        async function deleteAllFirestoreAuditLogs() {
            await ensureAuthReady();
            if (!requireVerifiedFirebaseAdmin()) {
                throw new Error('غير مصرح لك بحذف سجلات الأنشطة.');
            }

            const snapshot = await getDocs(query(auditLogsCollection));
            let deletedCount = 0;
            for (let offset = 0; offset < snapshot.docs.length; offset += 500) {
                const batch = writeBatch(firestore);
                const documents = snapshot.docs.slice(offset, offset + 500);
                documents.forEach(logDocument => batch.delete(logDocument.ref));
                await batch.commit();
                deletedCount += documents.length;
            }
            return deletedCount;
        }

        function watchAuditLogs() {
            auditLogsUnsubscribe?.();
            auditLogsUnsubscribe = onSnapshot(query(auditLogsCollection), snapshot => {
                window.auditLogs = snapshot.docs.map(logDoc => ({ documentId: logDoc.id, ...logDoc.data() }))
                    .sort((first, second) => {
                        const firstTime = first.timestamp?.toMillis?.() || 0;
                        const secondTime = second.timestamp?.toMillis?.() || 0;
                        return secondTime - firstTime;
                    });
                renderAuditLogsTable();
            }, error => {
                const body = document.getElementById('auditLogsTableBody');
                if (body) body.innerHTML = '<tr><td colspan="6" class="p-5 text-center text-red-700">تعذر تحميل سجل الأنشطة.</td></tr>';
                console.error('Firestore audit log listener failed:', error);
            });
        }

        window.logAdminAction = logAdminAction;
        window.deleteFirestoreAuditLog = deleteFirestoreAuditLog;
        window.deleteAllFirestoreAuditLogs = deleteAllFirestoreAuditLogs;

        async function updateFirestoreUserProfile(profile) {
            await ensureAuthReady();
            const user = firebaseAuth.currentUser;
            if (!user) throw new Error('سجّل الدخول قبل تعديل ملف العميل.');

            const updates = {};
            if (Object.prototype.hasOwnProperty.call(profile, 'displayName')) {
                const displayName = String(profile.displayName || '').trim();
                if (!displayName || displayName.length > 100) {
                    throw new Error('أدخل اسماً صحيحاً لا يتجاوز 100 حرف.');
                }
                updates.displayName = displayName;
            }
            if (Object.prototype.hasOwnProperty.call(profile, 'phoneNumber')) {
                updates.phoneNumber = String(profile.phoneNumber || '').trim().slice(0, 20);
            }
            if (Object.prototype.hasOwnProperty.call(profile, 'address')) {
                updates.address = String(profile.address || '').trim().slice(0, 300);
            }
            if (Object.prototype.hasOwnProperty.call(profile, 'photoURL')) {
                const photoURL = String(profile.photoURL || '').trim();
                if (photoURL && !/^data:image\/(jpeg|png|webp);base64,/i.test(photoURL) && !/^https?:\/\//i.test(photoURL)) {
                    throw new Error('صيغة صورة الحساب غير صالحة.');
                }
                updates.photoURL = photoURL;
            }
            if (Object.prototype.hasOwnProperty.call(profile, 'cart')) {
                updates.cart = validateUserStoreItems(profile.cart, 'سلة التسوق');
            }
            if (Object.prototype.hasOwnProperty.call(profile, 'trash')) {
                updates.trash = validateUserStoreItems(profile.trash, 'سلة المهملات');
            }
            if (!Object.keys(updates).length) return;

            if (updates.displayName || updates.photoURL) {
                await updateProfile(user, {
                    ...(updates.displayName ? { displayName: updates.displayName } : {}),
                    ...(updates.photoURL ? { photoURL: updates.photoURL } : {})
                });
            }
            const profileRef = doc(usersCollection, user.uid);
            const existingProfile = await getDoc(profileRef);
            if (existingProfile.exists()) {
                await updateDoc(profileRef, { ...updates, updatedAt: serverTimestamp() });
            } else {
                await setDoc(profileRef, {
                    uid: user.uid,
                    email: user.email || '',
                    role: currentFirestoreRole,
                    ...updates,
                    createdAt: serverTimestamp(),
                    updatedAt: serverTimestamp()
                });
            }
            publishAuthState(user, currentFirestoreRole, {
                ...existingProfile.data(),
                ...updates
            });
        }

        function watchCurrentUserOrders(user) {
            customerOrdersUnsubscribe?.();
            const userOrdersQuery = query(ordersCollection, where('userId', '==', user.uid));
            customerOrdersUnsubscribe = onSnapshot(userOrdersQuery, snapshot => {
                const documents = snapshot.docs.map(orderDoc => ({
                    documentId: orderDoc.id,
                    ...orderDoc.data()
                }));
                window.dispatchEvent(new CustomEvent('alnadam:firestore-user-orders', {
                    detail: {
                        uid: user.uid,
                        orders: buildFirestoreOrderSummaries(documents, user.uid)
                    }
                }));
            }, error => {
                console.error('Firestore customer orders listener failed:', error);
                window.dispatchEvent(new CustomEvent('alnadam:firestore-user-orders', {
                    detail: { uid: user.uid, orders: [], error }
                }));
            });
        }

        async function requestFirestoreOrderReturn(orderId) {
            await ensureAuthReady();
            const user = firebaseAuth.currentUser;
            if (!user) throw new Error('سجّل الدخول قبل طلب إرجاع الطلب.');
            const safeOrderId = String(orderId || '').trim();
            if (!safeOrderId) throw new Error('رقم الطلب غير صالح.');

            const matchingOrders = await getDocs(query(
                ordersCollection,
                where('orderId', '==', safeOrderId),
                where('userId', '==', user.uid)
            ));
            if (matchingOrders.empty) throw new Error('لم يتم العثور على الطلب ضمن حسابك.');
            const orderData = matchingOrders.docs.map(orderDocument => orderDocument.data());
            if (orderData.some(order => order.status !== 'completed' || order.returnRequest)) {
                throw new Error('لا يمكن طلب إرجاع هذا الطلب حالياً.');
            }
            const returnRequest = {
                status: 'requested',
                requestedAt: serverTimestamp(),
                items: orderData.map(order => ({
                    productId: Number(order.productId) || 0,
                    quantity: Number(order.quantity) || 0,
                    name: String(order.productName || 'منتج')
                }))
            };
            const batch = writeBatch(firestore);
            matchingOrders.docs.forEach(orderDocument =>
                batch.update(orderDocument.ref, { returnRequest })
            );
            await batch.commit();
        }

        async function approveFirestoreOrderReturn(userId, orderId) {
            if (!isStoreAdmin()) throw new Error('غير مصرح لك باعتماد طلبات الإرجاع.');
            const safeUserId = String(userId || '').trim();
            const safeOrderId = String(orderId || '').trim();
            if (!safeUserId || !safeOrderId) throw new Error('بيانات طلب الإرجاع غير صالحة.');
            const matchingOrders = await getDocs(query(
                ordersCollection,
                where('orderId', '==', safeOrderId),
                where('userId', '==', safeUserId)
            ));
            if (matchingOrders.empty) throw new Error('لم يتم العثور على طلب الإرجاع.');

            const orderData = matchingOrders.docs.map(orderDocument => orderDocument.data());
            if (orderData.some(order => order.status !== 'completed' || order.returnRequest?.status !== 'requested')) {
                throw new Error('الطلب غير مكتمل أو لا يحتوي على طلب إرجاع صالح.');
            }
            const orderTotal = orderData.find(order => order.orderTotal !== undefined)?.orderTotal;
            const fallbackTotal = orderData.reduce((total, order) => total + (Number(order.totalPrice) || 0), 0);
            const refundAmount = Math.max(0, orderTotal !== undefined && Number.isFinite(Number(orderTotal))
                ? Number(orderTotal)
                : fallbackTotal);
            const productReferences = new Map();
            matchingOrders.docs.forEach((orderDocument, index) => {
                const productRef = orderDocument.data().productRef;
                const quantity = Number(orderData[index].quantity);
                if (!productRef || !Number.isInteger(quantity) || quantity <= 0) {
                    throw new Error('تعذر التحقق من المنتجات المرتبطة بطلب الإرجاع.');
                }
                const existing = productReferences.get(productRef.path);
                productReferences.set(productRef.path, {
                    ref: productRef,
                    quantity: quantity + (existing?.quantity || 0)
                });
            });
            const productsToRestore = [...productReferences.values()];

            await runTransaction(firestore, async transaction => {
                const currentOrders = await Promise.all(matchingOrders.docs.map(orderDocument =>
                    transaction.get(orderDocument.ref)
                ));
                if (currentOrders.some(snapshot =>
                    !snapshot.exists() ||
                    snapshot.data().status !== 'completed' ||
                    snapshot.data().returnRequest?.status !== 'requested'
                )) {
                    throw new Error('تغيرت حالة طلب الإرجاع. حدّث الصفحة ثم حاول مجدداً.');
                }
                const productSnapshots = await Promise.all(productsToRestore.map(product =>
                    transaction.get(product.ref)
                ));
                productSnapshots.forEach((snapshot, index) => {
                    const product = productsToRestore[index];
                    const stock = Number(snapshot.data()?.stock);
                    if (!snapshot.exists() || !Number.isInteger(stock) || stock < 0 ||
                        stock + product.quantity > 1000000) {
                        throw new Error('تعذر إعادة أحد المنتجات إلى المخزون.');
                    }
                });
                productSnapshots.forEach((snapshot, index) => {
                    const product = productsToRestore[index];
                    transaction.update(product.ref, {
                        stock: Number(snapshot.data().stock) + product.quantity,
                        updatedAt: serverTimestamp()
                    });
                });
                currentOrders.forEach((snapshot, index) => {
                    transaction.update(matchingOrders.docs[index].ref, {
                        refundAmount,
                        returnRequest: {
                            ...snapshot.data().returnRequest,
                            status: 'approved',
                            approvedAt: serverTimestamp()
                        },
                        updatedAt: serverTimestamp()
                    });
                });
            });
            try {
                await logAdminAction('APPROVE_ORDER_RETURN', `تم اعتماد إرجاع الطلب ${safeOrderId}.`);
            } catch (error) {
                console.error('Firestore return approval audit log failed:', error);
                throw new Error('تم اعتماد الإرجاع، لكن تعذر تسجيل العملية في سجل الإدارة.');
            }
            return refundAmount;
        }

        async function updateFirestoreOrderStatus(documentId, statusLabel, statusKey) {
            if (!isStoreAdmin()) throw new Error('غير مصرح لك بتحديث الطلبات.');
            const safeDocumentId = String(documentId || '').trim();
            if (!safeDocumentId || safeDocumentId.includes('/')) {
                throw new Error('معرّف الطلب غير صالح.');
            }
            const targetOrderRef = doc(ordersCollection, safeDocumentId);
            const targetOrderSnapshot = await getDoc(targetOrderRef);
            if (!targetOrderSnapshot.exists()) throw new Error('تعذر العثور على الطلب في Firestore.');
            const orderId = String(targetOrderSnapshot.data().orderId || '').trim();
            const firestoreStatus = statusKey === 'completed'
                ? 'completed'
                : statusKey === 'cancelled'
                    ? 'cancelled'
                    : 'pending';
            const statusUpdates = {
                status: firestoreStatus,
                statusLabel,
                deliveryStage: statusKey === 'completed'
                    ? 'delivered'
                    : statusKey === 'cancelled'
                        ? 'cancelled'
                        : 'confirmed',
                updatedAt: serverTimestamp()
            };
            const matchingOrders = orderId
                ? await getDocs(query(ordersCollection, where('orderId', '==', orderId)))
                : null;
            const batch = writeBatch(firestore);
            (matchingOrders?.docs || [targetOrderSnapshot]).forEach(orderDocument =>
                batch.update(orderDocument.ref, statusUpdates)
            );
            await batch.commit();
            await logAdminAction('CHANGE_ORDER_STATUS', `تم تغيير حالة الطلب ${safeDocumentId} إلى ${statusLabel}.`);
        }

        window.addFirestoreProduct = addFirestoreProduct;
        window.updateFirestoreProduct = updateFirestoreProduct;
        window.deleteFirestoreProduct = deleteFirestoreProduct;
        window.createFirestoreCategory = createFirestoreCategory;
        window.removeFirestoreCategory = removeFirestoreCategory;
        window.updateFirestoreUserRole = updateFirestoreUserRole;
        window.removeFirestoreUser = removeFirestoreUser;
        window.updateFirestoreUserProfile = updateFirestoreUserProfile;
        window.requestFirestoreOrderReturn = requestFirestoreOrderReturn;
        window.approveFirestoreOrderReturn = approveFirestoreOrderReturn;
        window.updateFirestoreOrderStatus = updateFirestoreOrderStatus;
        window.createFirestoreOrders = createFirestoreOrders;
        window.storeFirebase = Object.freeze({
            db: firestore,
            auth: firebaseAuth,
            isAdmin: requireVerifiedFirebaseAdmin,
            subscribeToAds,
            subscribeToAuctions,
            subscribeToAuctionBids,
            subscribeToSubscriptions,
            subscribeToAlbums,
            createAd,
            updateAd,
            deleteAd,
            trackAd,
            createAuction,
            updateAuction,
            deleteAuction,
            placeAuctionBid,
            upsertUserSubscription,
            getUserSubscription,
            updateSubscription,
            createAlbum,
            updateAlbum,
            deleteAlbum,
            normalizeAd,
            normalizeAuction,
            normalizeSubscription,
            normalizeAlbum
        });
        // تفعيل استمرارية الجلسة ومزامنة كل انتقالات حالة Firebase بعد تحميل المتجر.
        try {
            try {
                await Promise.race([
                    setPersistence(firebaseAuth, browserLocalPersistence),
                    new Promise((_, reject) => setTimeout(() => reject(new Error('انتهت مهلة تهيئة حفظ جلسة Firebase.')), 8000))
                ]);
            } catch (persistenceError) {
                console.warn('Firebase persistence timed out; continuing with browser session fallback:', persistenceError);
            }
            authReady = true;
            try {
                const redirectCredential = await getRedirectResult(firebaseAuth);
                if (redirectCredential?.user) {
                    await syncGoogleAuthProfile(redirectCredential);
                    setAuthMessage('تم تسجيل الدخول باستخدام Google.', false);
                }
            } catch (redirectError) {
                if (redirectError?.code !== 'auth/no-auth-event') {
                    console.error('Firebase Google redirect result failed:', redirectError);
                }
            }
            onAuthStateChanged(firebaseAuth, async user => {
                const revision = ++authStateRevision;
                const previousUid = currentAuthUser?.uid || '';
                if (previousUid !== (user?.uid || '')) {
                    customerOrdersUnsubscribe?.();
                    customerOrdersUnsubscribe = null;
                    stopOrderTrackingListener();
                }
                currentAuthUser = user;
                initializeFirestoreCatalog();
                if (!user) {
                    currentFirestoreRole = 'customer';
                    if (roleUnsubscribe) roleUnsubscribe();
                    if (adminUsersUnsubscribe) adminUsersUnsubscribe();
                    customerOrdersUnsubscribe?.();
                    customerOrdersUnsubscribe = null;
                    roleUnsubscribe = null;
                    adminUsersUnsubscribe = null;
                    adminDataUid = '';
                    publishAuthState(null);
                    window.markStoreAuthReady?.();
                    window.dispatchEvent(new CustomEvent('alnadam:firestore-users', { detail: [] }));
                    return;
                }
              const allowlistedAdmin = ADMIN_EMAILS.includes((user.email || '').trim().toLowerCase()) || user.email === 'momenhilal6942@gmail.com';
                if (allowlistedAdmin) {
                    currentFirestoreRole = 'admin';
                    publishAuthState(user, 'admin');
                    watchAdminUserList(user, true);
                    watchAuditLogs();
                    document.getElementById('adminNavButton')?.classList.remove('hidden');
                }
                try {
                    await syncFirestoreUser(user, revision);
                    if (revision !== authStateRevision) return;
                    watchCurrentUserOrders(user);
                    watchCurrentUserRole(user);
                    if (currentFirestoreRole === 'admin') await ensureDefaultFirestoreData();
                    window.markStoreAuthReady?.();
                } catch (error) {
                    console.error('Firestore user profile initialization failed:', error);
                    const allowlistedAdmin =
                        (user.email || '').trim().toLowerCase() === PRIMARY_ADMIN_EMAIL ||
                        ADMIN_EMAILS.includes((user.email || '').trim().toLowerCase());
                    currentFirestoreRole = allowlistedAdmin ? 'admin' : 'customer';
                    publishAuthState(user, currentFirestoreRole);
                    watchAdminUserList(user, allowlistedAdmin);
                    if (allowlistedAdmin) watchAuditLogs();
                    setFirestoreAdminStatus(getFriendlyFirestoreError(error), true);
                    window.showToast?.(getFriendlyFirestoreError(error), 'error');
                    window.markStoreAuthReady?.();
                }
            }, error => {
                console.warn('Firebase auth state listener unavailable:', error?.code || error?.message || error);
                setAuthMessage('تعذر التحقق من جلسة Firebase الحالية. أعد تحميل الصفحة.');
                window.markStoreAuthUnavailable?.(error);
            });
        } catch (error) {
            console.error('Firebase persistence initialization failed:', error);
            setAuthMessage('تعذر تهيئة حفظ الجلسة. تحقق من اتصال Firebase ثم أعد تحميل الصفحة.');
            window.showToast?.('تعذر تهيئة جلسة تسجيل الدخول المستمرة.', 'error');
            window.markStoreAuthUnavailable?.(error);
        }

        window.openAuthModal = openAuthModal;
        window.closeAuthModal = closeAuthModal;
        window.setAuthMode = setAuthMode;
        window.submitEmailAuth = submitEmailAuth;
        window.signInWithGoogle = signInWithGoogle;
        window.signInAnonymously = signInAnonymously;
        window.sendPhoneVerificationCode = sendPhoneVerificationCode;
        window.verifyPhoneCode = verifyPhoneCode;
        window.signOutStoreUser = signOutStoreUser;
        window.writeProductRating = writeProductRating;
        window.subscribeProductRatings = subscribeProductRatings;
        window.deleteProductRating = deleteProductRating;
        window.getStoreIdToken = async () => {
            await ensureAuthReady();
            return firebaseAuth.currentUser
                ? firebaseAuth.currentUser.getIdToken()
                : null;
        };
        document.addEventListener('DOMContentLoaded', () => {
            const authModal = document.getElementById('authModal');
            authModal?.addEventListener('click', event => {
                if (event.target === authModal) closeAuthModal();
            });
            document.addEventListener('keydown', event => {
                if (event.key === 'Escape') closeAuthModal();
            });
        });
        }
