// جسر آمن حتى يكتمل تحميل وحدة Firebase Authentication.
        let resolveStoreAuthReady;
        let rejectStoreAuthReady;
        window.storeAuthReadyState = 'loading';
        window.storeAuthReadyPromise = new Promise((resolve, reject) => {
            resolveStoreAuthReady = resolve;
            rejectStoreAuthReady = reject;
        });
        window.storeAuthReadyPromise.catch(() => {});
        window.markStoreAuthReady = function markStoreAuthReady() {
            window.storeAuthReadyState = 'ready';
            resolveStoreAuthReady?.(true);
            document.querySelectorAll('[data-auth-action]').forEach(button => {
                button.disabled = false;
                button.classList.remove('cursor-wait', 'opacity-60');
            });
        };
        window.markStoreAuthUnavailable = function markStoreAuthUnavailable(error) {
            window.storeAuthReadyState = 'unavailable';
            rejectStoreAuthReady?.(error);
            const message = error?.message || 'خدمات تسجيل الدخول غير متاحة حالياً.';
            const authMessage = document.getElementById('authMessage');
            if (authMessage) {
                authMessage.textContent = message;
                authMessage.className = 'min-h-5 text-xs text-red-700';
            }
            document.querySelectorAll('[data-auth-action]').forEach(button => {
                button.disabled = false;
                button.classList.remove('cursor-wait', 'opacity-60');
            });
        };
        window.waitForStoreAuth = async function waitForStoreAuth(timeoutMs = 12000) {
            if (window.storeAuthReadyState === 'ready') return true;
            if (window.storeAuthReadyState === 'unavailable') throw new Error('خدمات تسجيل الدخول غير متاحة حالياً.');
            let timeoutId;
            const timeout = new Promise((_, reject) => {
                timeoutId = window.setTimeout(() => reject(new Error('استغرق تهيئة خدمات تسجيل الدخول وقتاً أطول من المتوقع.')), timeoutMs);
            });
            try {
                await Promise.race([window.storeAuthReadyPromise, timeout]);
                return true;
            } finally {
                window.clearTimeout(timeoutId);
            }
        };
        window.setAuthFallbackMessage = function setAuthFallbackMessage(message) {
            const element = document.getElementById('authMessage');
            if (!element) return;
            element.textContent = message;
            element.className = 'min-h-5 text-xs text-gray-600';
        };

        window.openAuthModal = function openAuthModalFallback() {
            const modal = document.getElementById('authModal');
            const password = document.getElementById('authPassword');
            if (!modal) {
                window.location.href = './account.html?auth=1';
                return;
            }
            modal.classList.remove('hidden');
            password?.focus();
        };
        window.closeAuthModal = function closeAuthModalFallback() {
            document.getElementById('authModal')?.classList.add('hidden');
        };
        window.setAuthMode = function setAuthModeFallback(mode) {
            const signup = mode === 'signup';
            document.getElementById('authModalTitle')?.replaceChildren(signup ? 'إنشاء حساب جديد' : 'تسجيل الدخول');
        };
        window.submitEmailAuth = function submitEmailAuthFallback(event) {
            event?.preventDefault?.();
            window.setAuthFallbackMessage('جارٍ تهيئة خدمات تسجيل الدخول. انتظر لحظة...');
            window.waitForStoreAuth().then(() => {
                if (typeof window.submitEmailAuth === 'function') window.submitEmailAuth(event);
            }).catch(error => window.setAuthFallbackMessage(error.message));
        };
        window.signInWithGoogle = function signInWithGoogleFallback() {
            window.setAuthFallbackMessage('جارٍ تهيئة خدمات تسجيل الدخول. انتظر لحظة...');
            window.waitForStoreAuth().then(() => window.signInWithGoogle?.()).catch(error => window.setAuthFallbackMessage(error.message));
        };
        window.signInAnonymously = function signInAnonymouslyFallback() {
            window.setAuthFallbackMessage('جارٍ تهيئة خدمات تسجيل الدخول. انتظر لحظة...');
            window.waitForStoreAuth().then(() => window.signInAnonymously?.()).catch(error => window.setAuthFallbackMessage(error.message));
        };
        window.sendPhoneVerificationCode = function sendPhoneVerificationCodeFallback() {
            window.setAuthFallbackMessage('جارٍ تهيئة خدمات تسجيل الدخول. انتظر لحظة...');
            window.waitForStoreAuth().then(() => window.sendPhoneVerificationCode?.()).catch(error => window.setAuthFallbackMessage(error.message));
        };
        window.verifyPhoneCode = function verifyPhoneCodeFallback() {
            window.setAuthFallbackMessage('جارٍ تهيئة خدمات تسجيل الدخول. انتظر لحظة...');
            window.waitForStoreAuth().then(() => window.verifyPhoneCode?.()).catch(error => window.setAuthFallbackMessage(error.message));
        };
        document.addEventListener('DOMContentLoaded', () => {
            if (window.storeAuthReadyState !== 'ready') {
                document.querySelectorAll('[data-auth-action]').forEach(button => {
                    button.disabled = true;
                    button.classList.add('cursor-wait', 'opacity-60');
                });
            }
        });
        window.signOutStoreUser = function signOutStoreUserFallback() {
            window.closeAuthModal?.();
        };
