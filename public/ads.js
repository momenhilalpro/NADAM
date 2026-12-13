(() => {
    const MAX_AD_SOURCE_IMAGE_BYTES = 1.5 * 1024 * 1024;
    const MAX_AD_UPLOAD_IMAGE_BYTES = 360 * 1024;
    const AD_SOURCE_IMAGE_TYPES = new Set(['image/jpeg', 'image/jpg', 'image/png', 'image/webp', 'image/gif']);
    const state = {
        packages: null,
        paymentInstructions: null,
        selectedFile: null,
        previewObjectUrl: null,
        trackedImpressions: new Set(),
        impressionObserver: null,
        activeAdsLoading: false,
        adminLoading: false,
        submitting: false,
        publicUnsubscribe: null,
        adminUnsubscribe: null
    };

    async function waitForStoreFirebase() {
        if (window.storeFirebase) return window.storeFirebase;
        await Promise.race([
            window.storeAuthReadyPromise || Promise.reject(new Error('Firebase غير متاح.')),
            new Promise((_, reject) => window.setTimeout(() => reject(new Error('انتهت مهلة تهيئة Firebase.')), 12000))
        ]);
        if (!window.storeFirebase) throw new Error('خدمات Firebase غير متاحة حالياً.');
        return window.storeFirebase;
    }

    function adIsCurrentlyActive(ad, now = Date.now()) {
        if (ad.active !== true) return false;
        const startsAt = ad.startsAt ? Date.parse(ad.startsAt) : 0;
        const endsAt = ad.endsAt ? Date.parse(ad.endsAt) : Infinity;
        return (!startsAt || startsAt <= now) && (!Number.isFinite(endsAt) || endsAt > now);
    }

    function escapeHtml(value) {
        return String(value ?? '').replace(/[&<>"']/g, character => ({
            '&': '&amp;',
            '<': '&lt;',
            '>': '&gt;',
            '"': '&quot;',
            "'": '&#39;'
        })[character]);
    }

    function getRequestedAdId() {
        const queryAdId = new URLSearchParams(window.location.search).get('ad');
        if (queryAdId) return queryAdId.slice(0, 128);
        const hash = window.location.hash;
        if (!hash.startsWith('#ad-')) return '';
        try {
            return decodeURIComponent(hash.slice(4)).slice(0, 128);
        } catch {
            return '';
        }
    }

    function getAdPermalink(adId) {
        const url = new URL('./features.html?view=partners', window.location.href);
        url.searchParams.set('ad', String(adId));
        url.hash = `ad-${String(adId)}`;
        return `${url.pathname}${url.search}${url.hash}`;
    }

    function resolveAdTarget(ad) {
        const target = String(ad.targetLink || ad.targetUrl || '').trim();
        if (!target) return '#sponsoredAdsSection';
        if (/^(?:#|\?|\.\/|\/)/.test(target)) return target;
        if (/^[a-z0-9_-]+$/i.test(target)) return `?category=${encodeURIComponent(target)}`;
        return target;
    }

    function scrollToRequestedAd() {
        const adId = getRequestedAdId();
        if (!adId) return;
        const card = document.getElementById(`ad-${adId}`);
        if (!card) return;
        card.scrollIntoView({ behavior: 'smooth', block: 'center' });
        card.focus({ preventScroll: true });
    }

    async function readJsonResponse(response) {
        const result = await response.json().catch(() => ({}));
        if (!response.ok) throw new Error(result.error || 'تعذر إكمال الطلب.');
        return result;
    }

    function setFormMessage(message, isError = false) {
        const element = document.getElementById('advertiserFormMessage');
        if (!element) return;
        element.textContent = message;
        element.className = `min-h-5 text-xs ${isError ? 'text-red-700' : 'text-emerald-700'}`;
    }

    function setPreview(url) {
        const preview = document.getElementById('adImagePreview');
        const wrapper = document.getElementById('adImagePreviewWrap');
        if (!preview || !wrapper) return;
        if (!url) {
            preview.removeAttribute('src');
            wrapper.classList.add('hidden');
            return;
        }
        preview.src = url;
        wrapper.classList.remove('hidden');
    }

    function releaseImagePreview() {
        if (state.previewObjectUrl) URL.revokeObjectURL(state.previewObjectUrl);
        state.previewObjectUrl = null;
    }

    async function loadAdPackages() {
        if (state.packages) {
            updatePackagePrice();
            return;
        }
        try {
            const response = await fetch('/api/ads/packages', { headers: { Accept: 'application/json' }, cache: 'no-store' });
            const result = await readJsonResponse(response);
            state.packages = result.packages;
            state.paymentInstructions = result.paymentInstructions;
            updatePackagePrice();
        } catch (error) {
            console.error('Advertising package configuration failed:', error);
            document.getElementById('adPackagePrice').textContent = 'تعذر تحميل الأسعار؛ حاول تحديث الصفحة.';
            document.getElementById('advertiserSubmitButton').disabled = true;
            setFormMessage(error.message, true);
        }
    }

    function updatePackagePrice() {
        if (!state.packages) return;
        const form = document.getElementById('advertiserForm');
        const packageType = form.elements.packageType.value;
        const durationDays = Number(form.elements.durationDays.value);
        const price = state.packages[packageType]?.prices?.[durationDays];
        document.getElementById('adPackagePrice').textContent = Number.isFinite(price)
            ? `${Number(price).toLocaleString('ar-EG')} ج.م`
            : 'باقة غير متاحة';
    }

    function openAdvertiserModal() {
        const modal = document.getElementById('advertiserModal');
        const form = document.getElementById('advertiserForm');
        form.reset();
        state.selectedFile = null;
        state.submitting = false;
        releaseImagePreview();
        setPreview('');
        setFormMessage('');
        document.getElementById('advertiserFormView').classList.remove('hidden');
        document.getElementById('adRequestConfirmation').classList.add('hidden');
        document.getElementById('advertiserSubmitButton').disabled = false;
        modal.classList.remove('hidden');
        document.body.classList.add('overflow-hidden');
        loadAdPackages();
        form.elements.companyName.focus();
    }

    function closeAdvertiserModal() {
        document.getElementById('advertiserModal').classList.add('hidden');
        document.body.classList.remove('overflow-hidden');
        if (!state.submitting) {
            state.selectedFile = null;
            releaseImagePreview();
        }
    }

    function updateImagePreviewFromUrl() {
        const url = document.getElementById('adImageUrl').value.trim();
        if (!url) {
            setPreview('');
            return;
        }
        try {
            if (new URL(url).protocol !== 'https:') {
                setPreview('');
                return;
            }
            releaseImagePreview();
            setPreview(url);
        } catch {
            setPreview('');
        }
    }

    function loadImageForCompression(file) {
        if (typeof createImageBitmap === 'function') {
            return createImageBitmap(file).then(bitmap => ({
                image: bitmap,
                width: bitmap.width,
                height: bitmap.height,
                cleanup: () => bitmap.close()
            }), () => loadHtmlImageForCompression(file));
        }
        return loadHtmlImageForCompression(file);
    }

    function loadHtmlImageForCompression(file) {
        const objectUrl = URL.createObjectURL(file);
        return new Promise((resolve, reject) => {
            const image = new Image();
            image.onload = () => resolve({
                image,
                width: image.naturalWidth,
                height: image.naturalHeight,
                cleanup: () => URL.revokeObjectURL(objectUrl)
            });
            image.onerror = () => {
                URL.revokeObjectURL(objectUrl);
                reject(new Error('تعذر قراءة ملف الصورة. جرّب صورة أخرى بصيغة مدعومة.'));
            };
            image.src = objectUrl;
        });
    }

    function encodeAdCanvas(canvas, type, quality) {
        return new Promise(resolve => canvas.toBlob(resolve, type, quality));
    }

    async function compressAdImage(file) {
        if (file.size > MAX_AD_SOURCE_IMAGE_BYTES) {
            throw new Error('يجب ألا يتجاوز حجم الصورة الأصلية 1.5 ميجابايت.');
        }
        const loaded = await loadImageForCompression(file);
        try {
            if (!loaded.width || !loaded.height) throw new Error('أبعاد الصورة غير صالحة.');
            const canvas = document.createElement('canvas');
            const context = canvas.getContext('2d', { alpha: false });
            if (!context) throw new Error('تعذر تجهيز الصورة للضغط في هذا المتصفح.');
            let scale = Math.min(1, 1600 / loaded.width, 1600 / loaded.height);

            while (true) {
                canvas.width = Math.max(1, Math.round(loaded.width * scale));
                canvas.height = Math.max(1, Math.round(loaded.height * scale));
                context.fillStyle = '#fff';
                context.fillRect(0, 0, canvas.width, canvas.height);
                context.drawImage(loaded.image, 0, 0, canvas.width, canvas.height);

                for (const [type, quality] of [
                    ['image/webp', 0.82],
                    ['image/webp', 0.68],
                    ['image/webp', 0.54],
                    ['image/jpeg', 0.82],
                    ['image/jpeg', 0.68],
                    ['image/jpeg', 0.54]
                ]) {
                    const blob = await encodeAdCanvas(canvas, type, quality);
                    if (blob && ['image/webp', 'image/jpeg'].includes(blob.type) &&
                        blob.size <= MAX_AD_UPLOAD_IMAGE_BYTES) {
                        return blob;
                    }
                }

                if (Math.max(canvas.width, canvas.height) <= 480) break;
                scale *= 0.85;
            }
            throw new Error('تعذر ضغط الصورة إلى الحجم المطلوب. اختر صورة أصغر أو أقل دقة.');
        } finally {
            loaded.cleanup();
        }
    }

    function handleImageFileChange(event) {
        const file = event.target.files?.[0] || null;
        state.selectedFile = file;
        releaseImagePreview();
        if (!file) {
            updateImagePreviewFromUrl();
            return;
        }
        document.getElementById('adImageUrl').value = '';
        if (!AD_SOURCE_IMAGE_TYPES.has(file.type) || file.size > MAX_AD_SOURCE_IMAGE_BYTES) {
            state.selectedFile = null;
            event.target.value = '';
            setPreview('');
            setFormMessage('اختر صورة PNG أو JPEG أو WebP أو GIF لا يتجاوز حجمها 1.5 ميجابايت.', true);
            return;
        }
        state.previewObjectUrl = URL.createObjectURL(file);
        setPreview(state.previewObjectUrl);
        setFormMessage('ستُضغط الصورة تلقائياً قبل رفعها لتناسب التخزين المجاني.');
    }

    function renderPaymentInstructions(paymentInstructions) {
        const list = document.getElementById('adPaymentInstructions');
        const methods = [
            { label: 'Vodafone Cash', recipient: paymentInstructions?.vodafoneCashNumber },
            { label: 'InstaPay', recipient: paymentInstructions?.instaPayRecipient }
        ];
        const items = methods.map(({ label, recipient }) => {
            const item = document.createElement('li');
            item.className = 'flex flex-wrap items-center justify-between gap-3 rounded-lg bg-gray-50 px-3 py-2';
            const details = document.createElement('div');
            details.className = 'flex flex-wrap items-center gap-2';
            const name = document.createElement('span');
            name.className = 'font-bold';
            name.textContent = `${label}:`;
            const value = document.createElement('code');
            value.className = 'select-all rounded bg-white px-2 py-1 font-mono text-sm';
            value.dir = 'ltr';
            value.textContent = recipient || 'غير متاح';
            const copyButton = document.createElement('button');
            copyButton.type = 'button';
            copyButton.className = 'rounded-md border border-gray-300 bg-white px-3 py-1 font-bold text-amazon-navy hover:bg-gray-100 disabled:cursor-not-allowed disabled:opacity-50';
            copyButton.dataset.copyPayment = recipient || '';
            copyButton.textContent = 'نسخ';
            copyButton.disabled = !recipient;
            copyButton.setAttribute('aria-label', `نسخ مستلم ${label}`);
            details.append(name, value);
            item.append(details, copyButton);
            return item;
        });
        const receiptNote = document.createElement('li');
        receiptNote.className = 'pt-1';
        receiptNote.textContent = 'أرسل إيصال التحويل ورقم الطلب عبر واتساب لمراجعة الطلب.';
        list.replaceChildren(...items, receiptNote);
        document.getElementById('adPaymentCopyStatus').textContent = '';
    }

    async function copyPaymentRecipient(event) {
        const button = event.target.closest('[data-copy-payment]');
        if (!button || !button.dataset.copyPayment) return;
        const status = document.getElementById('adPaymentCopyStatus');
        try {
            if (navigator.clipboard?.writeText) {
                await navigator.clipboard.writeText(button.dataset.copyPayment);
            } else {
                const input = document.createElement('textarea');
                input.value = button.dataset.copyPayment;
                input.setAttribute('readonly', '');
                input.style.position = 'fixed';
                input.style.opacity = '0';
                document.body.append(input);
                input.select();
                const copied = document.execCommand('copy');
                input.remove();
                if (!copied) throw new Error('Clipboard copy was rejected.');
            }
            button.textContent = 'تم النسخ';
            status.textContent = `تم نسخ مستلم ${button.getAttribute('aria-label').replace('نسخ مستلم ', '')}.`;
            window.setTimeout(() => {
                if (button.isConnected) button.textContent = 'نسخ';
            }, 2000);
        } catch (error) {
            console.error('Payment recipient could not be copied:', error);
            status.textContent = 'تعذر النسخ تلقائياً؛ حدّد الرقم وانسخه يدوياً.';
        }
    }

    async function submitAdvertiserRequest(event) {
        event.preventDefault();
        if (state.submitting) return;
        const form = event.currentTarget;
        if (!form.reportValidity()) return;
        const values = Object.fromEntries(new FormData(form).entries());
        let imageUrl = String(values.imageUrl || '').trim();
        const button = document.getElementById('advertiserSubmitButton');
        state.submitting = true;
        button.disabled = true;
        button.textContent = 'جارٍ حفظ الطلب...';
        setFormMessage('');

        try {
            if (state.selectedFile) {
                setFormMessage('جارٍ ضغط الصورة وتجهيزها للتخزين...');
                const compressedImage = await compressAdImage(state.selectedFile);
                setFormMessage('جارٍ حفظ الصورة المضغوطة...');
                const uploadResponse = await fetch('/api/ads/upload', {
                    method: 'POST',
                    headers: { 'Content-Type': compressedImage.type },
                    body: compressedImage
                });
                const uploadResult = await readJsonResponse(uploadResponse);
                imageUrl = uploadResult.imageUrl;
            }
            if (!imageUrl) throw new Error('ارفع صورة أو أدخل رابط صورة HTTPS.');
            const response = await fetch('/api/ads', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
                body: JSON.stringify({
                    companyName: values.companyName,
                    contactName: values.contactName,
                    phone: values.phone,
                    email: values.email,
                    packageType: values.packageType,
                    durationDays: Number(values.durationDays),
                    adTitle: values.adTitle,
                    adDescription: values.adDescription,
                    imageUrl,
                    targetUrl: values.targetUrl
                })
            });
            const result = await readJsonResponse(response);
            document.getElementById('adConfirmationRequestId').textContent = result.requestId;
            document.getElementById('adConfirmationAmount').textContent = `${Number(result.priceEGP).toLocaleString('ar-EG')} ج.م`;
            renderPaymentInstructions(result.paymentInstructions);
            const whatsappNumber = String(result.paymentInstructions?.whatsappNumber || '201024863950').replace(/\D/g, '');
            const paymentInstructions = result.paymentInstructions || {};
            const message = [
                `طلب إعلان رقم ${result.requestId} — المبلغ ${result.priceEGP} جنيه مصري.`,
                `Vodafone Cash: ${paymentInstructions.vodafoneCashNumber || 'غير متاح'}`,
                `InstaPay: ${paymentInstructions.instaPayRecipient || 'غير متاح'}`,
                'أرفق إيصال التحويل لتأكيد الدفع.'
            ].join('\n');
            const whatsappLink = document.getElementById('adPaymentWhatsApp');
            whatsappLink.href = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;
            document.getElementById('advertiserFormView').classList.add('hidden');
            document.getElementById('adRequestConfirmation').classList.remove('hidden');
            releaseImagePreview();
        } catch (error) {
            console.error('Advertising request submission failed:', error);
            setFormMessage(error.message || 'تعذر إرسال الطلب. حاول مجدداً.', true);
        } finally {
            state.submitting = false;
            button.disabled = false;
            button.innerHTML = '<i class="fa-solid fa-paper-plane" aria-hidden="true"></i>إرسال طلب الإعلان';
        }
    }

    function renderSponsoredAds(ads, loadError = '', allowEmptyCta = true) {
        const slot = document.getElementById('sponsoredAdsSlot');
        if (!slot) return;
        state.impressionObserver?.disconnect();
        state.impressionObserver = null;
        if (!ads.length) {
            if (!allowEmptyCta) {
                slot.replaceChildren();
                return;
            }
            const statusClass = loadError
                ? 'border-red-200 bg-red-50 text-red-800'
                : 'border-slate-200 bg-slate-50 text-slate-800';
            const statusText = loadError || 'لا توجد إعلانات ممولة نشطة حالياً.';
            const helperText = loadError
                ? 'يمكنك المحاولة لاحقاً أو طلب مساحة إعلانية.'
                : 'يمكن للشركاء طلب مساحة إعلانية لعرض عروضهم هنا.';
            slot.innerHTML = `
                <div role="status" class="flex min-h-24 flex-col items-start justify-between gap-3 rounded-xl border p-4 sm:flex-row sm:items-center ${statusClass}">
                    <div><span class="text-sm font-black">${escapeHtml(statusText)}</span><p class="mt-1 text-[11px]">${escapeHtml(helperText)}</p></div>
                    <button type="button" onclick="openAdvertiserModal()" class="min-h-10 shrink-0 rounded-lg bg-amazon-navy px-4 text-xs font-black text-white hover:bg-amazon-lightNavy">اطلب مساحة إعلانية</button>
                </div>`;
            return;
        }
        const requestedAdId = getRequestedAdId();
        const matchingAds = requestedAdId ? ads.filter(ad => String(ad.id) === requestedAdId) : ads;
        const visibleAds = matchingAds.slice(0, 6);
        slot.innerHTML = `<div class="grid grid-cols-1 gap-3 ${visibleAds.length > 1 ? 'lg:grid-cols-2' : ''}">${visibleAds.map(ad => {
            const banner = ad.packageType === 'top_banner';
            const target = resolveAdTarget(ad);
            const external = /^https?:\/\//i.test(target);
            return `<article id="ad-${escapeHtml(ad.id)}" tabindex="-1" class="overflow-hidden rounded-xl border border-amber-200 bg-white shadow-sm">
                <a class="group flex h-full ${banner ? 'flex-col sm:flex-row' : 'flex-col'}" href="${escapeHtml(target)}" ${external ? 'target="_blank" rel="noopener noreferrer"' : ''} data-sponsored-ad="${escapeHtml(ad.id)}" aria-label="إعلان ممول: ${escapeHtml(ad.adTitle)}">
                    <div class="${banner ? 'h-40 sm:h-auto sm:w-2/5' : 'h-44'} bg-slate-100"><img src="${escapeHtml(ad.imageUrl)}" alt="${escapeHtml(ad.adTitle)}" loading="lazy" referrerpolicy="no-referrer" class="h-full w-full object-cover"></div>
                    <div class="flex min-w-0 flex-1 flex-col justify-center p-4">
                        <span class="mb-2 inline-flex w-fit rounded-full bg-amber-100 px-2.5 py-1 text-[10px] font-black text-amber-900">إعلان ممول</span>
                        <h3 class="line-clamp-2 text-base font-black text-slate-900 group-hover:text-amazon-blueLink">${escapeHtml(ad.adTitle)}</h3>
                        <p class="mt-2 line-clamp-3 text-xs leading-6 text-slate-600">${escapeHtml(ad.adDescription)}</p>
                        <span class="mt-3 text-xs font-black text-amazon-blueLink">اكتشف المزيد <i class="fa-solid fa-arrow-left mr-1" aria-hidden="true"></i></span>
                    </div>
                </a>
                <div class="border-t border-slate-200 px-4 py-2 text-left">
                    <a href="${escapeHtml(getAdPermalink(ad.id))}" class="text-xs font-bold text-slate-700 underline decoration-dotted underline-offset-4 hover:text-slate-950">رابط مباشر للإعلان</a>
                </div>
            </article>`;
        }).join('')}</div>
        <div class="mt-3 text-center"><button type="button" onclick="openAdvertiserModal()" class="text-xs font-bold text-slate-500 underline decoration-dotted underline-offset-4 hover:text-emerald-700">أعلن معنا</button></div>`;
        scrollToRequestedAd();

        const adLinks = [...slot.querySelectorAll('[data-sponsored-ad]')];
        const recordImpression = adId => {
            if (state.trackedImpressions.has(adId)) return;
            state.trackedImpressions.add(adId);
            trackAd(adId, 'impression');
        };
        if ('IntersectionObserver' in window) {
            state.impressionObserver = new IntersectionObserver(entries => {
                entries.forEach(entry => {
                    if (entry.isIntersecting && entry.intersectionRatio >= 0.5) {
                        recordImpression(entry.target.dataset.sponsoredAd);
                        state.impressionObserver.unobserve(entry.target);
                    }
                });
            }, { threshold: 0.5 });
            adLinks.forEach(link => state.impressionObserver.observe(link));
        } else {
            adLinks.forEach(link => recordImpression(link.dataset.sponsoredAd));
        }
        adLinks.forEach(link => {
            link.addEventListener('click', () => trackAd(link.dataset.sponsoredAd, 'click'));
        });
    }

    async function loadSponsoredAds() {
        const slot = document.getElementById('sponsoredAdsSlot');
        if (!slot || state.activeAdsLoading) return;
        state.activeAdsLoading = true;
        try {
            const firebase = await waitForStoreFirebase();
            state.publicUnsubscribe?.();
            state.publicUnsubscribe = firebase.subscribeToAds(ads => {
                const activeAds = ads.filter(ad => adIsCurrentlyActive(ad));
                const isHome = document.body.dataset.appPage === 'store';
                const requestedAdId = getRequestedAdId();
                const visibleAds = requestedAdId
                    ? activeAds.filter(ad => String(ad.id) === requestedAdId)
                    : activeAds;
                renderSponsoredAds(visibleAds, requestedAdId && !visibleAds.length
                    ? 'الإعلان المطلوب غير متاح أو لم يعد نشطاً.'
                    : '', !isHome || Boolean(requestedAdId));
                if (isHome) {
                    document.getElementById('sponsoredAdsSection')?.classList.toggle(
                        'hidden',
                        visibleAds.length === 0 && !requestedAdId
                    );
                }
            }, error => {
                console.warn('Firestore ads listener unavailable; using API fallback:', error?.code || error?.message);
                state.publicUnsubscribe = null;
                loadSponsoredAdsFromApi();
            });
            return;
        } catch (error) {
            console.warn('Firebase ads unavailable; using API fallback:', error?.message);
            await loadSponsoredAdsFromApi();
        } finally {
            state.activeAdsLoading = false;
        }
    }

    async function loadSponsoredAdsFromApi() {
        const slot = document.getElementById('sponsoredAdsSlot');
        if (!slot) return;
        try {
            const isHome = document.body.dataset.appPage === 'store';
            const requestedAdId = getRequestedAdId();
            const query = isHome && !requestedAdId ? '?home=1' : '';
            const response = await fetch(`/api/ads/active${query}`, { headers: { Accept: 'application/json' }, cache: 'no-store' });
            const result = await readJsonResponse(response);
            const activeAds = Array.isArray(result.ads) ? result.ads : [];
            const ads = requestedAdId ? activeAds.filter(ad => String(ad.id) === requestedAdId) : activeAds;
            const missingAdMessage = requestedAdId && !ads.length
                ? 'الإعلان المطلوب غير متاح أو لم يعد نشطاً.'
                : '';
            renderSponsoredAds(ads, missingAdMessage, !isHome || Boolean(requestedAdId));
            if (isHome) {
                document.getElementById('sponsoredAdsSection')?.classList.toggle('hidden', ads.length === 0 && !requestedAdId);
            }
        } catch (error) {
            console.error('Active sponsored ads could not be loaded:', error);
            const isHome = document.body.dataset.appPage === 'store';
            renderSponsoredAds([], 'تعذر تحميل الإعلانات الممولة حالياً. حاول لاحقاً.', !isHome || Boolean(getRequestedAdId()));
            if (isHome && !getRequestedAdId()) {
                document.getElementById('sponsoredAdsSection')?.classList.add('hidden');
            }
        }
    }

    async function trackAd(adId, event) {
        try {
            const firebase = await waitForStoreFirebase();
            await firebase.trackAd(adId, event);
            return;
        } catch {
            // API fallback below preserves tracking when Firestore is unavailable.
        }
        try {
            const response = await fetch(`/api/ads/${encodeURIComponent(adId)}/track`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
                body: JSON.stringify({ event }),
                keepalive: true
            });
            if (!response.ok) {
                const result = await response.json().catch(() => ({}));
                throw new Error(result.error || `HTTP ${response.status}`);
            }
        } catch (error) {
            console.warn(`Sponsored ad ${event} tracking failed:`, error.message);
        }
    }

    async function adminRequest(url, options = {}) {
        if (typeof window.getStoreIdToken !== 'function') throw new Error('تعذر تهيئة جلسة الإدارة.');
        const token = await window.getStoreIdToken();
        if (!token) throw new Error('سجّل الدخول بحساب مدير لعرض الإعلانات.');
        const response = await fetch(url, {
            ...options,
            headers: {
                Accept: 'application/json',
                ...(options.body ? { 'Content-Type': 'application/json' } : {}),
                Authorization: `Bearer ${token}`,
                ...options.headers
            }
        });
        return readJsonResponse(response);
    }

    function formatDate(value) {
        if (!value) return '—';
        const date = new Date(value);
        return Number.isNaN(date.getTime()) ? '—' : date.toLocaleString('ar-EG');
    }

    function renderAdminAds(ads) {
        const rows = document.getElementById('adminAdsRows');
        const status = document.getElementById('adminAdsStatus');
        state.currentAdminAds = ads;
        if (!ads.length) {
            rows.innerHTML = '<p class="rounded-xl border border-gray-200 p-4 text-sm text-gray-600">لا توجد طلبات إعلانية حتى الآن.</p>';
            status.textContent = 'تم تحميل 0 طلب.';
            return;
        }
        const labels = { pending: 'قيد المراجعة', approved: 'نشط', paused: 'متوقف مؤقتاً', rejected: 'مرفوض', expired: 'منتهي' };
        rows.innerHTML = ads.map(ad => {
            const statusKey = ad.status || (ad.active ? 'approved' : 'paused');
            const stateClass = statusKey === 'approved' ? 'bg-emerald-50 text-emerald-800' :
                statusKey === 'pending' ? 'bg-amber-50 text-amber-800' :
                    statusKey === 'rejected' || statusKey === 'expired' ? 'bg-rose-50 text-rose-800' :
                        'bg-slate-100 text-slate-700';
            const actions = [
                `<button type="button" data-ad-edit="${escapeHtml(ad.id)}" class="min-h-10 rounded-lg border border-blue-200 bg-blue-50 px-3 text-[11px] font-bold text-blue-900 hover:bg-blue-100">تعديل</button>`,
                ...(statusKey !== 'approved' ? [`<button type="button" data-ad-action="approved" data-ad-id="${escapeHtml(ad.id)}" class="min-h-10 rounded-lg bg-emerald-700 px-3 text-[11px] font-black text-white hover:bg-emerald-600">تفعيل ونشر</button>`] : []),
                ...(statusKey === 'approved' ? [`<button type="button" data-ad-action="paused" data-ad-id="${escapeHtml(ad.id)}" class="min-h-10 rounded-lg border border-amber-300 bg-amber-50 px-3 text-[11px] font-bold text-amber-900 hover:bg-amber-100">إيقاف مؤقت</button>`] : []),
                ...(statusKey === 'approved' || ad.homeFeatured ? [`<button type="button" data-ad-home-action="${String(!ad.homeFeatured)}" data-ad-id="${escapeHtml(ad.id)}" class="min-h-10 rounded-lg border border-blue-200 bg-blue-50 px-3 text-[11px] font-bold text-blue-900 hover:bg-blue-100">${ad.homeFeatured ? 'إزالة من الرئيسية' : 'إضافة للرئيسية'}</button>`] : []),
                ...(statusKey !== 'rejected' ? [`<button type="button" data-ad-action="rejected" data-ad-id="${escapeHtml(ad.id)}" class="min-h-10 rounded-lg border border-rose-200 bg-rose-50 px-3 text-[11px] font-bold text-rose-800 hover:bg-rose-100">رفض</button>`] : []),
                `<button type="button" data-ad-action="delete" data-ad-id="${escapeHtml(ad.id)}" class="min-h-10 rounded-lg border border-gray-300 bg-white px-3 text-[11px] font-bold text-gray-700 hover:bg-gray-50">حذف</button>`
            ].join('');
            const imagePreview = `<img src="${escapeHtml(ad.imageUrl)}" alt="${escapeHtml(ad.adTitle)}" loading="lazy" referrerpolicy="no-referrer" class="h-full w-full object-cover">`;
            const imageContainer = String(ad.imageUrl).startsWith('https://')
                ? `<a href="${escapeHtml(ad.imageUrl)}" target="_blank" rel="noopener noreferrer" class="block h-44 bg-slate-900 sm:h-full">${imagePreview}</a>`
                : `<div class="block h-44 bg-slate-900 sm:h-full">${imagePreview}</div>`;
            return `<article class="overflow-hidden rounded-2xl border border-gray-200 bg-white">
                <div class="grid grid-cols-1 sm:grid-cols-[10rem_minmax(0,1fr)]">
                    ${imageContainer}
                    <div class="min-w-0 space-y-3 p-4">
                        <div class="flex flex-wrap items-center justify-between gap-2">
                            <h3 class="font-black text-gray-900">${escapeHtml(ad.adTitle)}</h3>
                            <span class="rounded-full px-2.5 py-1 text-[10px] font-black ${stateClass}">${escapeHtml(labels[statusKey] || statusKey)}</span>
                        </div>
                        <p class="text-xs leading-5 text-gray-700">${escapeHtml(ad.adDescription)}</p>
                        <dl class="grid grid-cols-2 gap-2 text-[11px] text-gray-600 sm:grid-cols-3">
                            <div><dt>الشركة / المسؤول</dt><dd class="mt-1 font-bold text-gray-800">${escapeHtml(ad.companyName)} / ${escapeHtml(ad.contactName)}</dd></div>
                            <div><dt>الهاتف</dt><dd class="mt-1"><a href="tel:${encodeURIComponent(ad.phone)}" dir="ltr" class="font-bold text-[#007185] hover:underline">${escapeHtml(ad.phone)}</a></dd></div>
                            <div><dt>البريد</dt><dd class="mt-1 break-all"><a href="mailto:${escapeHtml(ad.email)}" class="font-bold text-[#007185] hover:underline">${escapeHtml(ad.email)}</a></dd></div>
                            <div><dt>الباقة / المدة</dt><dd class="mt-1 font-bold text-gray-800">${ad.packageType === 'top_banner' ? 'شريط علوي' : 'بطاقة مميزة'} · ${Number(ad.durationDays)} يوم</dd></div>
                            <div><dt>المبلغ</dt><dd class="mt-1 font-black text-[#b12704]">${Number(ad.priceEGP).toLocaleString('ar-EG')} ج.م</dd></div>
                            <div><dt>الظهور / النقرات</dt><dd class="mt-1 font-black text-gray-900">${Number(ad.impressions || 0).toLocaleString('ar-EG')} / ${Number(ad.clicks || 0).toLocaleString('ar-EG')}</dd></div>
                            <div><dt>تاريخ الطلب</dt><dd class="mt-1">${escapeHtml(formatDate(ad.createdAt))}</dd></div>
                            <div><dt>انتهاء الإعلان</dt><dd class="mt-1">${escapeHtml(formatDate(ad.expiresAt))}</dd></div>
                            <div><dt>الرابط المستهدف</dt><dd class="mt-1 break-all"><a href="${escapeHtml(ad.targetUrl)}" target="_blank" rel="noopener noreferrer" class="text-[#007185] hover:underline">فتح الرابط</a></dd></div>
                        </dl>
                        <div class="flex flex-wrap gap-2 border-t border-gray-200 pt-3">${actions}</div>
                    </div>
                </div>
            </article>`;
        }).join('');
        status.textContent = `تم تحميل ${ads.length.toLocaleString('ar-EG')} طلب إعلان.`;
    }

    async function loadAdminAds() {
        const status = document.getElementById('adminAdsStatus');
        if (!status || state.adminLoading) return;
        state.adminLoading = true;
        status.textContent = 'جارٍ تحميل الطلبات من Firestore...';
        try {
            const firebase = await waitForStoreFirebase();
            state.adminUnsubscribe?.();
            state.adminUnsubscribe = firebase.subscribeToAds(ads => {
                renderAdminAds(ads);
            }, error => {
                console.warn('Firestore admin ads listener unavailable; using API fallback:', error?.code || error?.message);
                state.adminUnsubscribe = null;
                loadAdminAdsFromApi();
            }, true);
            return;
        } catch (error) {
            console.warn('Firebase admin ads unavailable; using API fallback:', error?.message);
            await loadAdminAdsFromApi();
        } finally {
            state.adminLoading = false;
        }
    }

    async function loadAdminAdsFromApi() {
        const status = document.getElementById('adminAdsStatus');
        if (!status) return;
        try {
            const result = await adminRequest('/api/admin/ads');
            renderAdminAds(Array.isArray(result.ads) ? result.ads : []);
        } catch (error) {
            console.error('Admin advertising requests could not be loaded:', error);
            status.textContent = error.message || 'تعذر تحميل طلبات الإعلانات.';
        }
    }

    async function handleAdminAdAction(event) {
        const editButton = event.target.closest('[data-ad-edit]');
        if (editButton) {
            const adId = editButton.dataset.adEdit;
            const ad = state.currentAdminAds?.find(item => item.id === adId);
            if (!ad) return;
            const form = document.getElementById('adminAdForm');
            form.elements.adId.value = ad.id;
            form.elements.title.value = ad.title || ad.adTitle || '';
            form.elements.subtitle.value = ad.subtitle || ad.adDescription || '';
            form.elements.imageUrl.value = ad.imageUrl || '';
            form.elements.targetLink.value = ad.targetLink || ad.targetUrl || '';
            form.elements.category.value = ad.category || '';
            form.elements.badgeText.value = ad.badgeText || '';
            form.elements.badgeType.value = ad.badgeType || 'offer';
            form.elements.priority.value = ad.priority || 0;
            form.elements.active.checked = ad.active !== false;
            form.elements.startsAt.value = ad.startsAt ? ad.startsAt.slice(0, 16) : '';
            form.elements.endsAt.value = ad.endsAt ? ad.endsAt.slice(0, 16) : '';
            document.getElementById('adminAdSubmitButton').textContent = 'حفظ تعديل الإعلان';
            form.scrollIntoView({ behavior: 'smooth', block: 'center' });
            return;
        }
        const homeButton = event.target.closest('[data-ad-home-action]');
        if (homeButton) {
            const adId = homeButton.dataset.adId;
            if (!adId) return;
            homeButton.disabled = true;
            try {
                const firebase = await waitForStoreFirebase();
                if (firebase.isAdmin()) {
                    await firebase.updateAd(adId, { homeFeatured: homeButton.dataset.adHomeAction === 'true' });
                    homeButton.disabled = false;
                    return;
                }
                await adminRequest(`/api/admin/ads/${encodeURIComponent(adId)}/home`, {
                    method: 'PATCH',
                    body: JSON.stringify({ homeFeatured: homeButton.dataset.adHomeAction === 'true' })
                });
                await loadAdminAds();
            } catch (error) {
                console.error('Admin home ad placement failed:', error);
                document.getElementById('adminAdsStatus').textContent = error.message || 'تعذر تحديث ظهور الإعلان في الرئيسية.';
                homeButton.disabled = false;
            }
            return;
        }
        const button = event.target.closest('[data-ad-action]');
        if (!button) return;
        const { adAction, adId } = button.dataset;
        if (!adId) return;
        const confirmation = {
            approved: 'سيتم نشر الإعلان وبدء المدة أو استئناف الوقت المتبقي. هل تريد المتابعة؟',
            paused: 'سيتم إيقاف الإعلان وإيقاف مؤقته. هل تريد المتابعة؟',
            rejected: 'هل تريد رفض طلب الإعلان؟',
            delete: 'سيُحذف طلب الإعلان نهائياً. هل تريد المتابعة؟'
        };
        if (!window.confirm(confirmation[adAction])) return;
        button.disabled = true;
        try {
            const firebase = await waitForStoreFirebase();
            if (firebase?.isAdmin()) {
                if (adAction === 'delete') await firebase.deleteAd(adId);
                else if (adAction === 'approved' || adAction === 'paused') {
                    await firebase.updateAd(adId, { active: adAction === 'approved' });
                } else {
                    await firebase.updateAd(adId, { active: false, status: adAction });
                }
                button.disabled = false;
                return;
            }
            if (adAction === 'delete') {
                await adminRequest(`/api/admin/ads/${encodeURIComponent(adId)}`, { method: 'DELETE' });
            } else {
                await adminRequest(`/api/admin/ads/${encodeURIComponent(adId)}/status`, {
                    method: 'PATCH',
                    body: JSON.stringify({ status: adAction })
                });
            }
            await loadAdminAds();
        } catch (error) {
            console.error('Admin advertising action failed:', error);
            document.getElementById('adminAdsStatus').textContent = error.message || 'تعذر تنفيذ الإجراء.';
            button.disabled = false;
        }
    }

    async function submitAdminAd(event) {
        event.preventDefault();
        const form = event.currentTarget;
        const values = Object.fromEntries(new FormData(form).entries());
        const button = document.getElementById('adminAdSubmitButton');
        const status = document.getElementById('adminAdsStatus');
        button.disabled = true;
        status.textContent = 'جارٍ حفظ الإعلان في Firestore...';
        try {
            const firebase = await waitForStoreFirebase();
            const payload = {
                title: values.title,
                subtitle: values.subtitle,
                imageUrl: values.imageUrl,
                targetLink: values.targetLink,
                category: values.category,
                badgeText: values.badgeText,
                badgeType: values.badgeType,
                priority: Number(values.priority || 0),
                active: values.active === 'on',
                startsAt: values.startsAt || null,
                endsAt: values.endsAt || null
            };
            if (values.adId) await firebase.updateAd(values.adId, payload);
            else await firebase.createAd(payload);
            form.reset();
            form.elements.adId.value = '';
            button.textContent = 'إضافة إعلان';
            status.textContent = 'تم حفظ الإعلان ومزامنته مباشرة.';
        } catch (error) {
            status.textContent = error.message || 'تعذر حفظ الإعلان.';
            console.error('Firestore ad save failed:', error);
        } finally {
            button.disabled = false;
        }
    }

    window.openAdvertiserModal = openAdvertiserModal;
    window.closeAdvertiserModal = closeAdvertiserModal;
    window.submitAdvertiserRequest = submitAdvertiserRequest;
    window.loadAdminAds = loadAdminAds;

    document.getElementById('advertiserForm')?.elements.packageType.addEventListener('change', updatePackagePrice);
    document.getElementById('advertiserForm')?.elements.durationDays.addEventListener('change', updatePackagePrice);
    document.getElementById('adImageFile')?.addEventListener('change', handleImageFileChange);
    document.getElementById('adImageUrl')?.addEventListener('input', () => {
        if (state.selectedFile) {
            state.selectedFile = null;
            document.getElementById('adImageFile').value = '';
            releaseImagePreview();
        }
        updateImagePreviewFromUrl();
    });
    document.getElementById('adImagePreview')?.addEventListener('error', () => {
        setPreview('');
        setFormMessage('تعذر تحميل الصورة للمعاينة؛ تحقق من الرابط أو ارفع ملفاً.', true);
    });
    document.getElementById('adminAdsRows')?.addEventListener('click', handleAdminAdAction);
    document.getElementById('adminAdForm')?.addEventListener('submit', submitAdminAd);
    document.getElementById('adPaymentInstructions')?.addEventListener('click', copyPaymentRecipient);
    loadSponsoredAds();
    window.addEventListener('focus', loadSponsoredAds);
    document.addEventListener('visibilitychange', () => {
        if (!document.hidden) loadSponsoredAds();
    });
    window.setInterval(() => {
        if (!document.hidden && document.getElementById('page-admin')?.classList.contains('active')) {
            loadAdminAds();
        }
    }, 30_000);
})();
