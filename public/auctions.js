(() => {
    const state = {
        auctions: [],
        publicLoading: false,
        adminLoading: false,
        adminSubmitting: false,
        bidSubmitting: false,
        claimSubmitting: false,
        claimReceiptDataUrl: '',
        adminImageDataUrl: '',
        publicUnsubscribe: null,
        adminUnsubscribe: null,
        bidUnsubscribes: new Map()
    };

    const MAX_COMPRESSED_IMAGE_BYTES = 300 * 1024;
    const PUBLIC_REFRESH_MS = 30_000;

    async function waitForStoreFirebase() {
        if (window.storeFirebase) return window.storeFirebase;
        await Promise.race([
            window.storeAuthReadyPromise || Promise.reject(new Error('Firebase غير متاح.')),
            new Promise((_, reject) => window.setTimeout(() => reject(new Error('انتهت مهلة تهيئة Firebase.')), 12000))
        ]);
        if (!window.storeFirebase) throw new Error('خدمات Firebase غير متاحة حالياً.');
        return window.storeFirebase;
    }

    function syncAuctionBidListeners(firebase, auctions) {
        const activeIds = new Set(auctions.map(auction => auction.id));
        state.bidUnsubscribes.forEach((unsubscribe, auctionId) => {
            if (!activeIds.has(auctionId)) {
                unsubscribe();
                state.bidUnsubscribes.delete(auctionId);
            }
        });
        auctions.forEach(auction => {
            if (state.bidUnsubscribes.has(auction.id)) return;
            state.bidUnsubscribes.set(auction.id, firebase.subscribeToAuctionBids(
                auction.id,
                bids => {
                    const current = state.auctions.find(item => item.id === auction.id);
                    if (!current) return;
                    current.bidsHistory = bids;
                    renderPublicAuctions();
                },
                error => {
                    console.warn(`Auction bid history listener unavailable for ${auction.id}:`, error?.code || error?.message);
                    state.bidUnsubscribes.delete(auction.id);
                }
            ));
        });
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

    async function readJsonResponse(response) {
        const payload = await response.json().catch(() => null);
        if (!response.ok) {
            const error = new Error(payload?.error || `HTTP ${response.status}`);
            if (Number.isSafeInteger(payload?.minimumBidEgp)) {
                error.minimumBidEgp = payload.minimumBidEgp;
            }
            throw error;
        }
        if (!payload || typeof payload !== 'object') {
            throw new Error('استجابة الخادم غير صالحة.');
        }
        return payload;
    }

    function setStatus(elementId, message, type = '') {
        const element = document.getElementById(elementId);
        if (!element) return;
        element.textContent = message;
        element.classList.toggle('auction-status-error', type === 'error');
        element.classList.toggle('auction-status-success', type === 'success');
        element.classList.toggle('auction-form-error', type === 'error');
        element.classList.toggle('auction-form-success', type === 'success');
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

    function isSafeImageUrl(value) {
        if (typeof value !== 'string') return false;
        if (/^data:image\/(?:jpeg|png|webp|gif);base64,[A-Za-z0-9+/]+={0,2}$/i.test(value)) {
            return true;
        }
        try {
            return new URL(value).protocol === 'https:';
        } catch {
            return false;
        }
    }

    function formatMoney(value) {
        const amount = Number(value);
        return `${Number.isFinite(amount) ? amount.toLocaleString('ar-EG') : '—'} ج.م`;
    }

    function formatDate(value) {
        const date = new Date(value || '');
        return Number.isNaN(date.getTime()) ? '—' : date.toLocaleString('ar-EG');
    }

    function getAuctionStatusLabel(status) {
        return {
            active: 'مباشر',
            ended: 'انتهى المزاد',
            claimed: 'تم اعتماد الدفع',
            cancelled: 'ملغي'
        }[status] || 'غير معروف';
    }

    function renderBidHistory(bidsHistory) {
        if (!Array.isArray(bidsHistory) || bidsHistory.length === 0) {
            return '<li class="auction-muted py-2 text-xs">لا توجد مزايدات بعد.</li>';
        }
        return [...bidsHistory].reverse().map(bid => `
            <li class="flex items-center justify-between gap-3 border-t border-slate-100 py-2 text-xs">
                <span class="auction-muted min-w-0 truncate">${escapeHtml(bid.maskedName || 'مزايد')}</span>
                <strong class="shrink-0">${escapeHtml(formatMoney(bid.amountEgp))}</strong>
                <time class="auction-muted shrink-0 text-[10px]" datetime="${escapeHtml(bid.createdAt || '')}">${escapeHtml(formatDate(bid.createdAt))}</time>
            </li>
        `).join('');
    }

    function renderAuctionCard(auction) {
        const status = auction.status === 'active' && Date.parse(auction.endsAt || '') <= Date.now()
            ? 'ended'
            : auction.status;
        const hasWinner = Boolean(auction.highestBidderName);
        const claimPending = auction.winnerClaimStatus === 'pending_verification';
        const imageUrl = isSafeImageUrl(auction.imageUrl) ? auction.imageUrl : '';
        const nextBid = Number(auction.currentBidEgp) + Number(auction.minIncrementEgp);
        return `
            <article class="auction-card" data-auction-id="${escapeHtml(auction.id)}"
                data-auction-status="${escapeHtml(status)}"
                data-ends-at="${escapeHtml(auction.endsAt || '')}"
                data-has-winner="${hasWinner ? 'true' : 'false'}"
                data-claim-pending="${claimPending ? 'true' : 'false'}">
                <div class="auction-card-media">
                    ${imageUrl
                        ? `<img src="${escapeHtml(imageUrl)}" alt="${escapeHtml(auction.title)}" loading="lazy">`
                        : '<i class="fa-solid fa-box-open text-4xl text-blue-700" aria-hidden="true"></i>'}
                    <span class="auction-condition-badge">${escapeHtml(auction.condition || 'قطعة مختارة')}</span>
                    <span class="auction-live-badge" data-auction-live ${status === 'active' ? '' : 'hidden'}>
                        <span class="auction-live-dot" aria-hidden="true"></span>LIVE
                    </span>
                    <span class="auction-ended-badge" data-auction-ended ${status === 'active' ? 'hidden' : ''}>
                        ${status === 'claimed' ? 'تم اعتماد الدفع' : 'انتهى المزاد'}
                    </span>
                </div>
                <div class="auction-card-content space-y-4">
                    <div>
                        <h3 class="text-lg font-black">${escapeHtml(auction.title)}</h3>
                        <p class="auction-card-description mt-1 text-sm leading-6">${escapeHtml(auction.description)}</p>
                    </div>
                    <div class="auction-countdown flex flex-col gap-1.5" aria-live="polite">
                        <span class="text-[10px] font-bold text-slate-500">الوقت المتبقي</span>
                        <strong class="auction-countdown-digits" data-auction-countdown>
                            ${status === 'active' ? 'جار الحساب...' : 'انتهى المزاد'}
                        </strong>
                        <span class="text-[10px] text-slate-500">أيام : ساعات : دقائق : ثواني</span>
                    </div>
                    <div class="grid grid-cols-2 gap-3">
                        <div class="rounded-xl bg-blue-50 p-3">
                            <span class="block text-[10px] font-bold text-slate-500">السعر الحالي</span>
                            <strong class="auction-current-price mt-1 block text-xl font-black">${escapeHtml(formatMoney(auction.currentBidEgp))}</strong>
                        </div>
                        <div class="rounded-xl bg-slate-50 p-3">
                            <span class="block text-[10px] font-bold text-slate-500">المزايدة التالية من</span>
                            <strong class="mt-1 block text-base font-black">${escapeHtml(formatMoney(nextBid))}</strong>
                        </div>
                        <div class="rounded-xl bg-slate-50 p-3">
                            <span class="block text-[10px] font-bold text-slate-500">عدد المزايدات</span>
                            <strong class="mt-1 block text-base font-black">${escapeHtml(Number(auction.bidsCount || 0).toLocaleString('ar-EG'))}</strong>
                        </div>
                        <div class="rounded-xl bg-slate-50 p-3">
                            <span class="block text-[10px] font-bold text-slate-500">المتصدر حالياً</span>
                            <strong class="auction-muted mt-1 block truncate text-sm">${escapeHtml(auction.highestBidderName || 'بانتظار أول مزايد')}</strong>
                        </div>
                    </div>
                    <details class="auction-history" data-auction-history>
                        <summary>سجل المزايدات الأخيرة</summary>
                        <ul class="auction-history-list">${renderBidHistory(auction.bidsHistory)}</ul>
                    </details>
                    ${status === 'ended' && claimPending
                        ? '<p class="auction-claim-pending rounded-lg bg-amber-50 p-3 text-xs font-bold">تم إرسال بيانات الفائز والإيصال، بانتظار مراجعة الإدارة.</p>'
                        : ''}
                    <div class="flex flex-wrap gap-2">
                        <button type="button" class="auction-primary-button min-h-11 flex-1 rounded-xl px-4 text-sm font-black"
                            data-auction-action="bid" data-auction-id="${escapeHtml(auction.id)}"
                            ${status === 'active' ? '' : 'hidden'}>
                            <i class="fa-solid fa-gavel ml-1" aria-hidden="true"></i>زايد الآن
                        </button>
                        <button type="button" class="auction-primary-button min-h-11 flex-1 rounded-xl px-4 text-sm font-black"
                            data-auction-action="claim" data-auction-id="${escapeHtml(auction.id)}"
                            ${(status === 'ended' && hasWinner && !claimPending) ? '' : 'hidden'}>
                            <i class="fa-solid fa-trophy ml-1" aria-hidden="true"></i>تأكيد الفوز والدفع
                        </button>
                    </div>
                </div>
            </article>
        `;
    }

    function renderHomeAuctionCard(auction) {
        const imageUrl = isSafeImageUrl(auction.imageUrl) ? auction.imageUrl : '';
        return `
            <article class="home-auction-card" data-auction-id="${escapeHtml(auction.id)}">
                <div class="home-auction-media">
                    ${imageUrl
                        ? `<img src="${escapeHtml(imageUrl)}" alt="${escapeHtml(auction.title)}" loading="lazy">`
                        : '<i class="fa-solid fa-box-open" aria-hidden="true"></i>'}
                    <span><span class="auction-live-dot" aria-hidden="true"></span> LIVE</span>
                </div>
                <div class="home-auction-content">
                    <h3>${escapeHtml(auction.title)}</h3>
                    <p>${escapeHtml(auction.description || 'قطعة مختارة للمزايدة المباشرة.')}</p>
                    <div class="home-auction-price">
                        <span>السعر الحالي</span>
                        <strong>${escapeHtml(formatMoney(auction.currentBidEgp))}</strong>
                    </div>
                    <button type="button" onclick="window.location.href='./features.html?view=auctions&amp;auction=${encodeURIComponent(auction.id)}'">زايد الآن <i class="fa-solid fa-arrow-left" aria-hidden="true"></i></button>
                </div>
            </article>
        `;
    }

    function renderHomeAuctions(errorMessage = '') {
        const section = document.getElementById('homeAuctionsSection');
        const grid = document.getElementById('homeAuctionsGrid');
        if (!grid) return;

        const activeAuctions = state.auctions.filter(auction =>
            auction.homeFeatured === true &&
            auction.status === 'active' &&
            !(Date.parse(auction.endsAt || '') <= Date.now())
        ).slice(0, 3);
        if (!activeAuctions.length) {
            section?.classList.add('hidden');
            grid.replaceChildren();
            return;
        }

        section?.classList.remove('hidden');
        grid.innerHTML = activeAuctions.map(renderHomeAuctionCard).join('');
        setStatus(
            'homeAuctionsStatus',
            errorMessage || `تُعرض ${activeAuctions.length.toLocaleString('ar-EG')} مزادات مباشرة.`,
            errorMessage ? 'error' : ''
        );
    }

    function renderPublicAuctions() {
        const grid = document.getElementById('publicAuctionsGrid');
        if (grid) {
            if (!state.auctions.length) {
                grid.innerHTML = '';
                setStatus('publicAuctionsStatus', 'لا توجد مزادات حالية أو منتهية حديثاً.');
            } else {
                const openHistoryIds = new Set([...grid.querySelectorAll('details[data-auction-history][open]')]
                    .map(details => details.closest('[data-auction-id]')?.dataset.auctionId)
                    .filter(Boolean));
                grid.innerHTML = state.auctions.map(renderAuctionCard).join('');
                grid.querySelectorAll('details[data-auction-history]').forEach(details => {
                    if (openHistoryIds.has(details.closest('[data-auction-id]')?.dataset.auctionId)) {
                        details.open = true;
                    }
                });
                setStatus('publicAuctionsStatus', `تُعرض ${state.auctions.length.toLocaleString('ar-EG')} مزادات. المزايدات تُحدّث مباشرة من الخادم.`);
            }
        }
        renderHomeAuctions();
        updateCountdowns();
    }

    function updateCountdowns() {
        document.querySelectorAll('[data-auction-countdown]').forEach(timer => {
            const card = timer.closest('[data-auction-id]');
            if (!card || card.dataset.auctionStatus !== 'active') return;
            const endsAt = Date.parse(card.dataset.endsAt || '');
            if (!Number.isFinite(endsAt)) {
                timer.textContent = 'وقت الانتهاء غير متاح';
                return;
            }

            const remainingMs = endsAt - Date.now();
            if (remainingMs <= 0) {
                card.dataset.auctionStatus = 'ended';
                timer.textContent = 'انتهى المزاد';
                const liveBadge = card.querySelector('[data-auction-live]');
                const endedBadge = card.querySelector('[data-auction-ended]');
                const bidButton = card.querySelector('[data-auction-action="bid"]');
                const claimButton = card.querySelector('[data-auction-action="claim"]');
                if (liveBadge) liveBadge.hidden = true;
                if (endedBadge) {
                    endedBadge.hidden = false;
                    endedBadge.textContent = 'انتهى المزاد';
                }
                if (bidButton) bidButton.hidden = true;
                if (claimButton) {
                    claimButton.hidden = card.dataset.hasWinner !== 'true' ||
                        card.dataset.claimPending === 'true';
                }
                const auction = state.auctions.find(item => item.id === card.dataset.auctionId);
                if (auction) auction.status = 'ended';
                return;
            }

            const totalSeconds = Math.floor(remainingMs / 1000);
            const days = Math.floor(totalSeconds / 86_400);
            const hours = Math.floor((totalSeconds % 86_400) / 3_600);
            const minutes = Math.floor((totalSeconds % 3_600) / 60);
            const seconds = totalSeconds % 60;
            timer.textContent = [days, hours, minutes, seconds]
                .map(value => String(value).padStart(2, '0'))
                .join(' : ');
        });
    }

    async function loadPublicAuctions() {
        if (state.publicLoading) return;
        state.publicLoading = true;
        setStatus('publicAuctionsStatus', 'جار تحميل المزادات...');
        try {
            const firebase = await waitForStoreFirebase();
            if (state.publicUnsubscribe) {
                setStatus('publicAuctionsStatus', 'المزادات متزامنة مباشرة من Firestore.');
                return;
            }
            state.publicUnsubscribe = firebase.subscribeToAuctions(auctions => {
                state.auctions = auctions;
                syncAuctionBidListeners(firebase, auctions);
                renderPublicAuctions();
            }, error => {
                console.warn('Firestore auctions listener unavailable; using API fallback:', error?.code || error?.message);
                state.publicUnsubscribe = null;
                loadPublicAuctionsFromApi();
            });
            return;
        } catch (error) {
            console.warn('Firebase auctions unavailable; using API fallback:', error?.message);
            await loadPublicAuctionsFromApi();
        } finally {
            state.publicLoading = false;
        }
    }

    async function loadPublicAuctionsFromApi() {
        try {
            const response = await fetch('/api/auctions', {
                headers: { Accept: 'application/json' },
                cache: 'no-store'
            });
            const payload = await readJsonResponse(response);
            state.auctions = Array.isArray(payload.auctions) ? payload.auctions : [];
            renderPublicAuctions();
        } catch (error) {
            console.error('Public auctions could not be loaded:', error);
            setStatus('publicAuctionsStatus', error.message || 'تعذر تحميل المزادات حالياً.', 'error');
            renderHomeAuctions(error.message || 'تعذر تحميل المزادات حالياً.');
        }
    }

    function openAuctionModal(modalId) {
        const modal = document.getElementById(modalId);
        if (!modal) return;
        modal.classList.remove('hidden');
        modal.querySelector('input:not([type="hidden"]), textarea, select')?.focus();
    }

    function closeAuctionModal(modalId) {
        document.getElementById(modalId)?.classList.add('hidden');
    }

    function openBidModal(auctionId) {
        const auction = state.auctions.find(item => item.id === auctionId);
        if (!auction) return;
        document.getElementById('auctionBidForm')?.reset();
        document.getElementById('auctionBidId').value = auctionId;
        document.getElementById('auctionBidItemTitle').textContent = auction.title || '';
        const minimumBid = Number(auction.currentBidEgp) + Number(auction.minIncrementEgp);
        const amountInput = document.getElementById('auctionBidAmount');
        amountInput.min = String(minimumBid);
        amountInput.value = String(minimumBid);
        document.getElementById('auctionMinimumBidText').textContent =
            `الحد الأدنى للمزايدة التالية: ${formatMoney(minimumBid)}`;
        setStatus('auctionBidStatus', '');
        openAuctionModal('auctionBidModal');
    }

    function openClaimModal(auctionId) {
        const auction = state.auctions.find(item => item.id === auctionId);
        if (!auction) return;
        document.getElementById('auctionClaimForm')?.reset();
        document.getElementById('auctionClaimId').value = auctionId;
        document.getElementById('auctionClaimItemTitle').textContent = auction.title || '';
        state.claimReceiptDataUrl = '';
        document.getElementById('auctionClaimReceiptPreviewWrap').classList.add('hidden');
        setStatus('auctionClaimStatus', '');
        openAuctionModal('auctionClaimModal');
    }

    function loadImage(file) {
        return new Promise((resolve, reject) => {
            const objectUrl = URL.createObjectURL(file);
            const image = new Image();
            image.onload = () => {
                URL.revokeObjectURL(objectUrl);
                resolve(image);
            };
            image.onerror = () => {
                URL.revokeObjectURL(objectUrl);
                reject(new Error('تعذر قراءة الصورة المحددة.'));
            };
            image.src = objectUrl;
        });
    }

    function base64ByteLength(dataUrl) {
        const encoded = dataUrl.split(',', 2)[1] || '';
        return Math.floor(encoded.length * 3 / 4) -
            (encoded.endsWith('==') ? 2 : encoded.endsWith('=') ? 1 : 0);
    }

    async function compressImage(file) {
        if (!(file instanceof File) || !file.type.startsWith('image/')) {
            throw new Error('اختر ملف صورة صالحاً.');
        }
        if (file.size > 15 * 1024 * 1024) {
            throw new Error('حجم الصورة الأصلي كبير جداً؛ اختر صورة أصغر من 15 ميجابايت.');
        }

        const image = await loadImage(file);
        let scale = Math.min(1, 1600 / Math.max(image.naturalWidth, image.naturalHeight));
        let canvas;
        let context;
        for (let dimensionAttempt = 0; dimensionAttempt < 5; dimensionAttempt += 1) {
            const width = Math.max(1, Math.round(image.naturalWidth * scale));
            const height = Math.max(1, Math.round(image.naturalHeight * scale));
            canvas = document.createElement('canvas');
            canvas.width = width;
            canvas.height = height;
            context = canvas.getContext('2d');
            if (!context) throw new Error('تعذر ضغط الصورة في هذا المتصفح.');
            context.drawImage(image, 0, 0, width, height);

            for (const quality of [0.82, 0.72, 0.62, 0.52, 0.44]) {
                const dataUrl = canvas.toDataURL('image/jpeg', quality);
                if (base64ByteLength(dataUrl) <= MAX_COMPRESSED_IMAGE_BYTES) {
                    return dataUrl;
                }
            }
            scale *= 0.78;
        }
        throw new Error('تعذر ضغط الصورة للحجم المسموح. اختر صورة أصغر.');
    }

    async function previewCompressedImage(file, imageElementId, wrapperId) {
        const dataUrl = await compressImage(file);
        const image = document.getElementById(imageElementId);
        const wrapper = document.getElementById(wrapperId);
        image.src = dataUrl;
        wrapper.classList.remove('hidden');
        return dataUrl;
    }

    async function submitBid(event) {
        event.preventDefault();
        if (state.bidSubmitting) return;
        const form = event.currentTarget;
        const auctionId = document.getElementById('auctionBidId').value;
        const phone = normalizeEgyptianPhone(document.getElementById('auctionBidderPhone').value);
        const bidAmount = Number(document.getElementById('auctionBidAmount').value);
        if (!phone) {
            setStatus('auctionBidStatus', 'أدخل رقم هاتف مصرياً صحيحاً.', 'error');
            return;
        }

        state.bidSubmitting = true;
        const button = document.getElementById('auctionBidSubmitButton');
        button.disabled = true;
        button.setAttribute('aria-busy', 'true');
        setStatus('auctionBidStatus', 'جار تسجيل المزايدة...');
        try {
            const firebase = await waitForStoreFirebase();
            if (firebase.auth?.currentUser) {
                await firebase.placeAuctionBid(
                    auctionId,
                    bidAmount,
                    document.getElementById('auctionBidderName').value.trim()
                );
                setStatus('auctionBidStatus', 'تم تسجيل مزايدتك بنجاح.', 'success');
                closeAuctionModal('auctionBidModal');
                form.reset();
                return;
            }
            const response = await fetch(`/api/auctions/${encodeURIComponent(auctionId)}/bid`, {
                method: 'POST',
                headers: {
                    Accept: 'application/json',
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({
                    bidderName: document.getElementById('auctionBidderName').value.trim(),
                    phone,
                    bidAmount
                })
            });
            const payload = await readJsonResponse(response);
            setStatus('auctionBidStatus', 'تم تسجيل مزايدتك بنجاح.', 'success');
            if (payload.auction) {
                const index = state.auctions.findIndex(item => item.id === auctionId);
                if (index >= 0) state.auctions[index] = payload.auction;
            }
            closeAuctionModal('auctionBidModal');
            form.reset();
            renderPublicAuctions();
        } catch (error) {
            console.error('Auction bid submission failed:', error);
            setStatus('auctionBidStatus', error.message || 'تعذر تسجيل المزايدة.', 'error');
            if (error.minimumBidEgp) {
                document.getElementById('auctionBidAmount').min = String(error.minimumBidEgp);
                document.getElementById('auctionBidAmount').value = String(error.minimumBidEgp);
            }
        } finally {
            state.bidSubmitting = false;
            button.disabled = false;
            button.removeAttribute('aria-busy');
        }
    }

    async function submitWinnerClaim(event) {
        event.preventDefault();
        if (state.claimSubmitting) return;
        const auctionId = document.getElementById('auctionClaimId').value;
        const phone = normalizeEgyptianPhone(document.getElementById('auctionClaimPhone').value);
        if (!phone) {
            setStatus('auctionClaimStatus', 'أدخل رقم الهاتف المصري المستخدم في المزايدة.', 'error');
            return;
        }
        if (!state.claimReceiptDataUrl) {
            setStatus('auctionClaimStatus', 'اختر صورة إيصال التحويل وانتظر اكتمال ضغطها.', 'error');
            return;
        }

        state.claimSubmitting = true;
        const button = document.getElementById('auctionClaimSubmitButton');
        button.disabled = true;
        button.setAttribute('aria-busy', 'true');
        setStatus('auctionClaimStatus', 'جار إرسال بيانات استلام الجائزة...');
        try {
            const response = await fetch(`/api/auctions/${encodeURIComponent(auctionId)}/claim`, {
                method: 'POST',
                headers: {
                    Accept: 'application/json',
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({
                    phone,
                    deliveryAddress: document.getElementById('auctionDeliveryAddress').value.trim(),
                    paymentMethod: document.getElementById('auctionClaimPaymentMethod').value,
                    receiptDataUrl: state.claimReceiptDataUrl
                })
            });
            const payload = await readJsonResponse(response);
            setStatus('auctionClaimStatus', payload.message || 'تم إرسال بيانات الفوز للمراجعة.', 'success');
            closeAuctionModal('auctionClaimModal');
            state.claimReceiptDataUrl = '';
            await loadPublicAuctions();
        } catch (error) {
            console.error('Auction winner claim failed:', error);
            setStatus('auctionClaimStatus', error.message || 'تعذر إرسال بيانات الفوز.', 'error');
        } finally {
            state.claimSubmitting = false;
            button.disabled = false;
            button.removeAttribute('aria-busy');
        }
    }

    async function adminRequest(url, options = {}) {
        if (typeof window.getStoreIdToken !== 'function') {
            throw new Error('تعذر تهيئة جلسة الإدارة.');
        }
        const token = await window.getStoreIdToken();
        if (!token) throw new Error('سجّل الدخول بحساب مدير لإدارة المزادات.');
        const headers = {
            Accept: 'application/json',
            Authorization: `Bearer ${token}`,
            ...(options.body ? { 'Content-Type': 'application/json' } : {}),
            ...options.headers
        };
        const response = await fetch(url, {
            ...options,
            headers,
            cache: 'no-store'
        });
        return readJsonResponse(response);
    }

    function renderAdminAuction(auction) {
        const imageUrl = isSafeImageUrl(auction.imageUrl) ? auction.imageUrl : '';
        const receiptUrl = isSafeImageUrl(auction.winnerClaimReceiptDataUrl)
            ? auction.winnerClaimReceiptDataUrl
            : '';
        const status = ['active', 'ended', 'claimed', 'cancelled'].includes(auction.status)
            ? auction.status
            : 'ended';
        const pendingClaim = auction.winnerClaimStatus === 'pending_verification';
        const bidHistory = renderBidHistory(auction.bidsHistory);
        const actions = [
            (status === 'active' || auction.homeFeatured)
                ? `<button type="button" class="auction-admin-action rounded-lg border px-3 py-2 text-xs font-bold" data-admin-auction-action="home" data-home-featured="${String(!auction.homeFeatured)}" data-auction-id="${escapeHtml(auction.id)}">${auction.homeFeatured ? 'إزالة من الرئيسية' : 'إضافة للرئيسية'}</button>`
                : '',
            status === 'active'
                ? `<button type="button" class="auction-admin-action rounded-lg border px-3 py-2 text-xs font-bold" data-admin-auction-action="end" data-auction-id="${escapeHtml(auction.id)}">إنهاء الآن</button>`
                : '',
            pendingClaim
                ? `<button type="button" class="auction-admin-action auction-primary-button rounded-lg px-3 py-2 text-xs font-bold" data-admin-auction-action="paid" data-auction-id="${escapeHtml(auction.id)}">اعتماد الدفع وتسليم الجائزة</button>`
                : '',
            ['active', 'ended'].includes(status) && !pendingClaim
                ? `<button type="button" class="auction-admin-action rounded-lg border px-3 py-2 text-xs font-bold" data-admin-auction-action="cancel" data-auction-id="${escapeHtml(auction.id)}">إلغاء المزاد</button>`
                : '',
            `<button type="button" class="auction-admin-action auction-delete-button rounded-lg border px-3 py-2 text-xs font-bold" data-admin-auction-action="delete" data-auction-id="${escapeHtml(auction.id)}">حذف</button>`
        ].filter(Boolean).join('');

        return `
            <article class="auction-admin-card space-y-4 p-4" data-admin-auction-id="${escapeHtml(auction.id)}">
                ${imageUrl ? `<img class="auction-admin-card-image" src="${escapeHtml(imageUrl)}" alt="${escapeHtml(auction.title)}" loading="lazy">` : ''}
                <div class="flex flex-wrap items-start justify-between gap-3">
                    <div class="min-w-0">
                        <h3 class="text-base font-black">${escapeHtml(auction.title)}</h3>
                        <p class="auction-muted mt-1 text-xs">${escapeHtml(auction.condition || '')}</p>
                    </div>
                    <span class="auction-admin-status" data-status="${escapeHtml(status)}">${escapeHtml(getAuctionStatusLabel(status))}</span>
                </div>
                <p class="auction-muted text-xs leading-6">${escapeHtml(auction.description || '')}</p>
                <div class="grid grid-cols-2 gap-2 text-xs sm:grid-cols-3">
                    <p><span class="auction-muted">السعر الحالي: </span><strong>${escapeHtml(formatMoney(auction.currentBidEgp))}</strong></p>
                    <p><span class="auction-muted">المزايدات: </span><strong>${escapeHtml(Number(auction.bidsCount || 0).toLocaleString('ar-EG'))}</strong></p>
                    <p><span class="auction-muted">ينتهي: </span><strong>${escapeHtml(formatDate(auction.endsAt))}</strong></p>
                    <p><span class="auction-muted">الفائز: </span><strong>${escapeHtml(auction.highestBidderName || 'لا يوجد')}</strong></p>
                    <p><span class="auction-muted">هاتف الفائز: </span><strong dir="ltr">${escapeHtml(auction.highestBidderPhone || '—')}</strong></p>
                    <p><span class="auction-muted">حالة الدفع: </span><strong>${escapeHtml({
                        unpaid: 'غير مدفوع',
                        pending_verification: 'بانتظار المراجعة',
                        paid: 'تم التحقق'
                    }[auction.winnerClaimStatus] || 'غير مدفوع')}</strong></p>
                </div>
                ${auction.winnerClaimDeliveryAddress
                    ? `<p class="rounded-lg bg-slate-50 p-3 text-xs leading-6"><strong>عنوان الاستلام: </strong>${escapeHtml(auction.winnerClaimDeliveryAddress)}</p>`
                    : ''}
                ${auction.winnerClaimPaymentMethod
                    ? `<p class="auction-muted text-xs">طريقة الدفع: ${auction.winnerClaimPaymentMethod === 'instapay' ? 'InstaPay' : 'فودافون كاش'}</p>`
                    : ''}
                ${receiptUrl
                    ? `<details><summary class="cursor-pointer text-xs font-bold text-blue-900">معاينة إيصال الفائز</summary><img class="auction-receipt-preview mt-2 w-full" src="${escapeHtml(receiptUrl)}" alt="إيصال دفع الفائز" loading="lazy"></details>`
                    : ''}
                <details class="auction-history">
                    <summary>سجل المزايدات (${escapeHtml(Number(auction.bidsCount || 0).toLocaleString('ar-EG'))})</summary>
                    <ul class="auction-history-list">${bidHistory}</ul>
                </details>
                <div class="flex flex-wrap gap-2">${actions}</div>
            </article>
        `;
    }

    async function loadAdminAuctions() {
        if (state.adminLoading) return;
        state.adminLoading = true;
        setStatus('adminAuctionsStatus', 'جار تحميل بيانات المزادات...');
        try {
            const firebase = await waitForStoreFirebase();
            if (state.adminUnsubscribe) {
                setStatus('adminAuctionsStatus', 'المزادات متزامنة مباشرة من Firestore.', 'success');
                return;
            }
            state.adminUnsubscribe = firebase.subscribeToAuctions(auctions => {
                const rows = document.getElementById('adminAuctionsRows');
                rows.innerHTML = auctions.length
                    ? auctions.map(renderAdminAuction).join('')
                    : '<p class="auction-admin-card p-5 text-sm">لا توجد مزادات مسجلة بعد.</p>';
                setStatus('adminAuctionsStatus', `تم تحميل ${auctions.length.toLocaleString('ar-EG')} مزادات.`, 'success');
            }, error => {
                console.warn('Firestore admin auctions listener unavailable; using API fallback:', error?.code || error?.message);
                state.adminUnsubscribe = null;
                loadAdminAuctionsFromApi();
            });
            return;
        } catch (error) {
            console.warn('Firebase admin auctions unavailable; using API fallback:', error?.message);
            await loadAdminAuctionsFromApi();
        } finally {
            state.adminLoading = false;
        }
    }

    async function loadAdminAuctionsFromApi() {
        try {
            const payload = await adminRequest('/api/admin/auctions');
            const auctions = Array.isArray(payload.auctions) ? payload.auctions : [];
            const rows = document.getElementById('adminAuctionsRows');
            rows.innerHTML = auctions.length
                ? auctions.map(renderAdminAuction).join('')
                : '<p class="auction-admin-card p-5 text-sm">لا توجد مزادات مسجلة بعد.</p>';
            setStatus('adminAuctionsStatus', `تم تحميل ${auctions.length.toLocaleString('ar-EG')} مزادات.`, 'success');
        } catch (error) {
            console.error('Admin auctions could not be loaded:', error);
            setStatus('adminAuctionsStatus', error.message || 'تعذر تحميل المزادات.', 'error');
        }
    }

    async function submitAdminAuction(event) {
        event.preventDefault();
        if (state.adminSubmitting) return;
        const form = event.currentTarget;
        const formData = new FormData(form);
        const imageFile = formData.get('imageFile');
        const imageUrl = String(formData.get('imageUrl') || '').trim();
        if (!(imageFile instanceof File && imageFile.size) && !isSafeImageUrl(imageUrl)) {
            setStatus('adminAuctionFormStatus', 'اختر صورة أو أدخل رابط صورة HTTPS صالحاً.', 'error');
            return;
        }

        state.adminSubmitting = true;
        const submitButton = document.getElementById('adminAuctionSubmitButton');
        submitButton.disabled = true;
        submitButton.setAttribute('aria-busy', 'true');
        setStatus('adminAuctionFormStatus', 'جار تجهيز الصورة وإنشاء المزاد...');
        try {
            let compressedImage = imageUrl;
            if (imageFile instanceof File && imageFile.size) {
                compressedImage = state.adminImageDataUrl || await compressImage(imageFile);
            }
            const endsAtInput = String(formData.get('endsAt') || '').trim();
            const endsAt = endsAtInput ? new Date(endsAtInput).toISOString() : '';
            const payload = {
                productId: String(formData.get('productId') || '').trim(),
                title: String(formData.get('title') || '').trim(),
                description: String(formData.get('description') || '').trim(),
                condition: String(formData.get('condition') || '').trim(),
                imageUrl: compressedImage,
                startingPriceEgp: Number(formData.get('startingPriceEgp')),
                minIncrementEgp: Number(formData.get('minIncrementEgp')),
                ...(endsAt ? { endsAt } : { durationHours: Number(formData.get('durationHours')) })
            };
            const firebase = await waitForStoreFirebase();
            if (firebase.isAdmin()) {
                await firebase.createAuction({
                    productId: payload.productId,
                    title: payload.title,
                    description: payload.description,
                    condition: payload.condition,
                    imageUrl: payload.imageUrl,
                    startingPrice: payload.startingPriceEgp,
                    minIncrement: payload.minIncrementEgp,
                    endsAt: payload.endsAt || new Date(Date.now() + payload.durationHours * 3600000).toISOString()
                });
                form.reset();
                state.adminImageDataUrl = '';
                setStatus('adminAuctionFormStatus', 'تم إنشاء المزاد بنجاح.', 'success');
                return;
            }
            await adminRequest('/api/admin/auctions', {
                method: 'POST',
                body: JSON.stringify(payload)
            });
            form.reset();
            state.adminImageDataUrl = '';
            setStatus('adminAuctionFormStatus', 'تم إنشاء المزاد بنجاح.', 'success');
            await Promise.all([loadAdminAuctions(), loadPublicAuctions()]);
        } catch (error) {
            console.error('Admin auction creation failed:', error);
            setStatus('adminAuctionFormStatus', error.message || 'تعذر إنشاء المزاد.', 'error');
        } finally {
            state.adminSubmitting = false;
            submitButton.disabled = false;
            submitButton.removeAttribute('aria-busy');
        }
    }

    async function handleAdminAuctionAction(button) {
        const auctionId = button.dataset.auctionId;
        const action = button.dataset.adminAuctionAction;
        if (!auctionId || !action || button.disabled) return;
        if (action === 'delete' && !window.confirm('هل تريد حذف هذا المزاد نهائياً؟')) return;

        button.disabled = true;
        try {
            const firebase = await waitForStoreFirebase();
            if (firebase.isAdmin()) {
                if (action === 'delete') await firebase.deleteAuction(auctionId);
                else if (action === 'home') {
                    await firebase.updateAuction(auctionId, { homeFeatured: button.dataset.homeFeatured === 'true' });
                } else if (action === 'end') {
                    await firebase.updateAuction(auctionId, { status: 'ended' });
                } else if (action === 'cancel') {
                    await firebase.updateAuction(auctionId, { status: 'cancelled' });
                } else {
                    throw new Error('الإجراء المطلوب غير مدعوم في مزامنة Firestore.');
                }
                button.disabled = false;
                return;
            }
            if (action === 'delete') {
                await adminRequest(`/api/admin/auctions/${encodeURIComponent(auctionId)}`, {
                    method: 'DELETE'
                });
            } else {
                await adminRequest(`/api/admin/auctions/${encodeURIComponent(auctionId)}`, {
                    method: 'PATCH',
                    body: JSON.stringify({
                        action,
                        ...(action === 'home' ? { homeFeatured: button.dataset.homeFeatured === 'true' } : {})
                    })
                });
            }
            await Promise.all([loadAdminAuctions(), loadPublicAuctions()]);
        } catch (error) {
            console.error(`Admin auction action "${action}" failed:`, error);
            setStatus('adminAuctionsStatus', error.message || 'تعذر تنفيذ إجراء المزاد.', 'error');
            button.disabled = false;
        }
    }

    function initialize() {
        document.getElementById('refreshPublicAuctionsButton')
            ?.addEventListener('click', loadPublicAuctions);
        document.getElementById('refreshAdminAuctionsButton')
            ?.addEventListener('click', loadAdminAuctions);
        document.getElementById('adminAuctionForm')
            ?.addEventListener('submit', submitAdminAuction);
        document.getElementById('auctionBidForm')
            ?.addEventListener('submit', submitBid);
        document.getElementById('auctionClaimForm')
            ?.addEventListener('submit', submitWinnerClaim);

        document.getElementById('publicAuctionsGrid')?.addEventListener('click', event => {
            const button = event.target.closest('[data-auction-action]');
            if (!button) return;
            if (button.dataset.auctionAction === 'bid') openBidModal(button.dataset.auctionId);
            if (button.dataset.auctionAction === 'claim') openClaimModal(button.dataset.auctionId);
        });
        document.getElementById('auctionBidModal')?.addEventListener('click', event => {
            if (event.target.id === 'auctionBidModal' || event.target.closest('[data-close-auction-bid]')) {
                closeAuctionModal('auctionBidModal');
            }
            const quickBid = event.target.closest('[data-add-bid]');
            if (quickBid) {
                const amountInput = document.getElementById('auctionBidAmount');
                const minimum = Number(amountInput.min) || 0;
                amountInput.value = String(Math.max(Number(amountInput.value) || minimum, minimum) +
                    Number(quickBid.dataset.addBid));
            }
        });
        document.getElementById('auctionClaimModal')?.addEventListener('click', event => {
            if (event.target.id === 'auctionClaimModal' || event.target.closest('[data-close-auction-claim]')) {
                closeAuctionModal('auctionClaimModal');
            }
        });
        document.getElementById('adminAuctionsRows')?.addEventListener('click', event => {
            const button = event.target.closest('[data-admin-auction-action]');
            if (button) handleAdminAuctionAction(button);
        });

        document.getElementById('auctionClaimReceipt')?.addEventListener('change', async event => {
            const file = event.currentTarget.files?.[0];
            state.claimReceiptDataUrl = '';
            if (!file) return;
            setStatus('auctionClaimStatus', 'جار ضغط صورة الإيصال...');
            try {
                state.claimReceiptDataUrl = await previewCompressedImage(
                    file,
                    'auctionClaimReceiptPreview',
                    'auctionClaimReceiptPreviewWrap'
                );
                setStatus('auctionClaimStatus', 'تم تجهيز الإيصال للإرسال.');
            } catch (error) {
                console.error('Auction receipt image compression failed:', error);
                setStatus('auctionClaimStatus', error.message || 'تعذر تجهيز صورة الإيصال.', 'error');
            }
        });
        document.querySelector('#adminAuctionForm [name="imageFile"]')?.addEventListener('change', async event => {
            const file = event.currentTarget.files?.[0];
            state.adminImageDataUrl = '';
            if (!file) return;
            setStatus('adminAuctionFormStatus', 'جار ضغط صورة الجهاز...');
            try {
                state.adminImageDataUrl = await compressImage(file);
                setStatus('adminAuctionFormStatus', 'تم ضغط الصورة. يمكنك إنشاء المزاد.');
            } catch (error) {
                console.error('Admin auction image compression failed:', error);
                setStatus('adminAuctionFormStatus', error.message || 'تعذر ضغط صورة الجهاز.', 'error');
            }
        });
        document.addEventListener('keydown', event => {
            if (event.key === 'Escape') {
                closeAuctionModal('auctionBidModal');
                closeAuctionModal('auctionClaimModal');
            }
        });

        loadPublicAuctions();
        window.setInterval(updateCountdowns, 1000);
        window.setInterval(() => {
            if (!document.hidden) loadPublicAuctions();
        }, PUBLIC_REFRESH_MS);
        window.setInterval(() => {
            if (!document.hidden && document.getElementById('page-admin')?.classList.contains('active')) {
                loadAdminAuctions();
            }
        }, 15_000);
    }

    window.loadAdminAuctions = loadAdminAuctions;
    window.closeAuctionBidModal = () => closeAuctionModal('auctionBidModal');
    window.closeAuctionClaimModal = () => closeAuctionModal('auctionClaimModal');
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', initialize, { once: true });
    } else {
        initialize();
    }
})();
