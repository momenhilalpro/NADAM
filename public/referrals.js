(() => {
    const state = {
        referrals: [],
        adminLoading: false,
        submitting: false
    };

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
        const result = await response.json().catch(() => ({}));
        if (!response.ok) throw new Error(result.error || `HTTP ${response.status}`);
        return result;
    }

    function setStatus(elementId, message, isError = false) {
        const element = document.getElementById(elementId);
        if (!element) return;
        element.textContent = message;
        element.classList.toggle('referral-status-error', isError);
        element.classList.toggle('referral-status-success', !isError);
    }

    function renderReferralLinks(referrals) {
        const grid = document.getElementById('referralLinksGrid');
        if (!grid) return;
        const section = document.getElementById('referralLinksSection');
        if (!referrals.length) {
            grid.innerHTML = '';
            section?.classList.add('hidden');
            setStatus('referralLinksStatus', 'لا توجد عروض شركاء منشورة حالياً.');
            return;
        }

        section?.classList.remove('hidden');
        grid.innerHTML = referrals.map(referral => {
            const trackedHref = `/r/${encodeURIComponent(referral.id)}`;
            const image = referral.imageUrl
                ? `<img src="${escapeHtml(referral.imageUrl)}" alt="${escapeHtml(referral.title)}" loading="lazy" referrerpolicy="no-referrer" class="referral-card-image">`
                : '<span class="referral-card-image-fallback" aria-hidden="true"><i class="fa-solid fa-handshake-angle"></i></span>';
            return `<article class="referral-public-card">
                <a class="referral-card-link" href="${escapeHtml(trackedHref)}" target="_blank" rel="noopener noreferrer sponsored" aria-label="تسوق ${escapeHtml(referral.title)} لدى ${escapeHtml(referral.partnerName)}">
                    <div class="referral-card-media">${image}</div>
                    <div class="referral-card-content">
                        <div class="flex flex-wrap items-center justify-between gap-2">
                            <span class="referral-partner-badge">${escapeHtml(referral.partnerName)}</span>
                            ${referral.commissionLabel ? `<span class="referral-commission-badge">${escapeHtml(referral.commissionLabel)}</span>` : ''}
                        </div>
                        <h3 class="mt-3 line-clamp-2 text-base font-black">${escapeHtml(referral.title)}</h3>
                        <p class="mt-2 line-clamp-3 text-xs leading-6 text-slate-600">${escapeHtml(referral.description)}</p>
                        <span class="referral-card-cta mt-4 inline-flex items-center gap-2">تسوق العرض الآن <i class="fa-solid fa-arrow-up-right-from-square" aria-hidden="true"></i></span>
                    </div>
                </a>
            </article>`;
        }).join('');
        setStatus('referralLinksStatus', `اكتشف ${referrals.length.toLocaleString('ar-EG')} من عروض الشركاء.`);
    }

    async function loadReferralLinks() {
        try {
            const isHome = document.body.dataset.appPage === 'store';
            const response = await fetch(`/api/referrals${isHome ? '?home=1' : ''}`, {
                headers: { Accept: 'application/json' },
                cache: 'no-store'
            });
            const result = await readJsonResponse(response);
            renderReferralLinks(Array.isArray(result.referrals) ? result.referrals : []);
        } catch (error) {
            console.error('Referral links could not be loaded:', error);
            document.getElementById('referralLinksSection')?.classList.add('hidden');
            setStatus('referralLinksStatus', error.message || 'تعذر تحميل روابط الشركاء حالياً.', true);
        }
    }

    async function adminRequest(url, options = {}) {
        if (typeof window.getStoreIdToken !== 'function') {
            throw new Error('تعذر تهيئة جلسة الإدارة.');
        }
        const token = await window.getStoreIdToken();
        if (!token) throw new Error('سجّل الدخول بحساب مدير لعرض روابط الإحالة.');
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

    function renderAdminReferralLinks(referrals, stats = {}) {
        const rows = document.getElementById('adminReferralRows');
        if (!rows) return;
        state.referrals = referrals;
        document.getElementById('adminReferralTotalClicks').textContent =
            Number(stats.totalClicks || 0).toLocaleString('ar-EG');
        document.getElementById('adminReferralActiveCount').textContent =
            Number(stats.activeLinks || 0).toLocaleString('ar-EG');

        if (!referrals.length) {
            rows.innerHTML = '<p class="referral-admin-empty rounded-xl border p-4 text-sm">لم تتم إضافة روابط إحالة بعد.</p>';
            return;
        }

        rows.innerHTML = referrals.map(referral => {
            const trackedHref = new URL(`/r/${encodeURIComponent(referral.id)}`, window.location.origin).toString();
            const image = referral.imageUrl
                ? `<img src="${escapeHtml(referral.imageUrl)}" alt="${escapeHtml(referral.title)}" loading="lazy" referrerpolicy="no-referrer" class="referral-admin-image">`
                : '<div class="referral-admin-image-fallback"><i class="fa-solid fa-handshake-angle" aria-hidden="true"></i></div>';
            return `<article class="referral-admin-card" data-referral-id="${escapeHtml(referral.id)}">
                <div class="referral-admin-card-top">
                    ${image}
                    <div class="min-w-0 flex-1">
                        <div class="flex flex-wrap items-center justify-between gap-2">
                            <h3 class="font-black">${escapeHtml(referral.title)}</h3>
                            <span class="referral-state-pill ${referral.isActive ? 'is-active' : 'is-inactive'}">${referral.isActive ? 'نشط' : 'متوقف'}</span>
                        </div>
                        <p class="mt-1 text-xs text-slate-600">${escapeHtml(referral.partnerName)}</p>
                        <p class="mt-2 line-clamp-2 text-xs leading-5 text-slate-600">${escapeHtml(referral.description)}</p>
                    </div>
                </div>
                <dl class="referral-admin-stats">
                    <div><dt>النقرات المسجلة</dt><dd>${Number(referral.clicksCount || 0).toLocaleString('ar-EG')}</dd></div>
                    <div><dt>شارة العرض</dt><dd>${escapeHtml(referral.commissionLabel || '—')}</dd></div>
                    <div><dt>ملاحظة العائد</dt><dd>${escapeHtml(referral.estimatedEarningPerClickOrSale || '—')}</dd></div>
                    <div><dt>تاريخ الإنشاء</dt><dd>${escapeHtml(formatDate(referral.createdAt))}</dd></div>
                    <div class="referral-admin-target"><dt>الوجهة</dt><dd><a href="${escapeHtml(referral.targetUrl)}" target="_blank" rel="noopener noreferrer">${escapeHtml(referral.targetUrl)}</a></dd></div>
                    <div class="referral-admin-target"><dt>رابط التتبع</dt><dd><code>${escapeHtml(trackedHref)}</code></dd></div>
                </dl>
                <div class="referral-admin-actions">
                    <button type="button" data-referral-action="edit" class="referral-admin-secondary">تعديل التفاصيل</button>
                    ${(referral.isActive || referral.homeFeatured) ? `<button type="button" data-referral-action="home" data-home-featured="${String(referral.homeFeatured)}" class="referral-admin-secondary">${referral.homeFeatured ? 'إزالة من الرئيسية' : 'إضافة للرئيسية'}</button>` : ''}
                    <button type="button" data-referral-action="copy" class="referral-admin-secondary">نسخ رابط التتبع</button>
                    <button type="button" data-referral-action="toggle" data-is-active="${String(referral.isActive)}" class="referral-admin-secondary">${referral.isActive ? 'إيقاف الرابط' : 'تفعيل الرابط'}</button>
                    <button type="button" data-referral-action="delete" class="referral-admin-danger">حذف</button>
                </div>
            </article>`;
        }).join('');
    }

    async function loadAdminReferrals() {
        const status = document.getElementById('adminReferralsStatus');
        if (!status || state.adminLoading) return;
        state.adminLoading = true;
        setStatus('adminReferralsStatus', 'جار تحميل روابط الإحالة والإحصاءات...');
        try {
            const result = await adminRequest('/api/admin/referrals', { cache: 'no-store' });
            renderAdminReferralLinks(
                Array.isArray(result.referrals) ? result.referrals : [],
                result.stats || {}
            );
            setStatus(
                'adminReferralsStatus',
                `تم تحديث ${Number(result.stats?.totalLinks || 0).toLocaleString('ar-EG')} رابطاً؛ تتجدد الإحصاءات تلقائياً كل 15 ثانية.`
            );
        } catch (error) {
            console.error('Admin referral links could not be loaded:', error);
            setStatus('adminReferralsStatus', error.message || 'تعذر تحميل روابط الإحالة.', true);
        } finally {
            state.adminLoading = false;
        }
    }

    async function submitReferralLink(event) {
        event.preventDefault();
        if (state.submitting) return;
        const form = event.currentTarget;
        const button = document.getElementById('referralLinkSubmitButton');
        const formData = new FormData(form);
        const body = Object.fromEntries(formData.entries());
        const referralId = String(body.referralId || '');
        delete body.referralId;
        body.isActive = form.elements.isActive.checked;
        state.submitting = true;
        button.disabled = true;
        setStatus('referralAdminFormStatus', referralId ? 'جار تحديث رابط الإحالة...' : 'جار حفظ رابط الإحالة...');
        try {
            await adminRequest(referralId
                ? `/api/admin/referrals/${encodeURIComponent(referralId)}`
                : '/api/admin/referrals', {
                method: referralId ? 'PATCH' : 'POST',
                body: JSON.stringify(body)
            });
            resetReferralForm();
            setStatus('referralAdminFormStatus', referralId ? 'تم تحديث رابط الدلالة بنجاح.' : 'تم حفظ رابط الدلالة بنجاح.');
            await loadAdminReferrals();
            await loadReferralLinks();
        } catch (error) {
            console.error('Referral link creation failed:', error);
            setStatus('referralAdminFormStatus', error.message || 'تعذر حفظ الرابط.', true);
        } finally {
            state.submitting = false;
            button.disabled = false;
        }
    }

    function resetReferralForm() {
        const form = document.getElementById('referralLinkForm');
        if (!form) return;
        form.reset();
        form.elements.referralId.value = '';
        document.getElementById('referralLinkSubmitButton').textContent = 'حفظ رابط الدلالة';
        document.getElementById('cancelReferralEditButton').classList.add('hidden');
    }

    function startEditingReferral(id) {
        const referral = state.referrals.find(entry => entry.id === id);
        const form = document.getElementById('referralLinkForm');
        if (!referral || !form) {
            setStatus('adminReferralsStatus', 'تعذر تحميل بيانات الرابط للتعديل.', true);
            return;
        }
        form.elements.referralId.value = referral.id;
        form.elements.title.value = referral.title || '';
        form.elements.partnerName.value = referral.partnerName || '';
        form.elements.targetUrl.value = referral.targetUrl || '';
        form.elements.imageUrl.value = referral.imageUrl || '';
        form.elements.commissionLabel.value = referral.commissionLabel || '';
        form.elements.estimatedEarningPerClickOrSale.value = referral.estimatedEarningPerClickOrSale || '';
        form.elements.description.value = referral.description || '';
        form.elements.isActive.checked = referral.isActive === true;
        document.getElementById('referralLinkSubmitButton').textContent = 'تحديث رابط الدلالة';
        document.getElementById('cancelReferralEditButton').classList.remove('hidden');
        setStatus('referralAdminFormStatus', `تعديل رابط ${referral.title}.`);
        form.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }

    async function copyTrackedReferralLink(id) {
        const trackedHref = new URL(`/r/${encodeURIComponent(id)}`, window.location.origin).toString();
        if (navigator.clipboard?.writeText) {
            await navigator.clipboard.writeText(trackedHref);
        } else {
            const temporaryInput = document.createElement('textarea');
            temporaryInput.value = trackedHref;
            temporaryInput.setAttribute('readonly', '');
            temporaryInput.style.position = 'fixed';
            temporaryInput.style.opacity = '0';
            document.body.appendChild(temporaryInput);
            temporaryInput.select();
            const copied = document.execCommand('copy');
            temporaryInput.remove();
            if (!copied) throw new Error('تعذر نسخ الرابط من هذا المتصفح.');
        }
        setStatus('adminReferralsStatus', 'تم نسخ رابط التتبع إلى الحافظة.');
    }

    async function handleAdminReferralAction(event) {
        const button = event.target.closest('[data-referral-action]');
        if (!button) return;
        const card = button.closest('[data-referral-id]');
        const id = card?.dataset.referralId;
        const action = button.dataset.referralAction;
        if (!id || !['edit', 'copy', 'toggle', 'delete', 'home'].includes(action)) return;
        if (action === 'edit') {
            startEditingReferral(id);
            return;
        }
        if (action === 'delete' && !window.confirm('سيُحذف رابط الإحالة نهائياً. هل تريد المتابعة؟')) return;

        button.disabled = true;
        try {
            if (action === 'copy') {
                await copyTrackedReferralLink(id);
                button.disabled = false;
                return;
            }
            if (action === 'delete') {
                await adminRequest(`/api/admin/referrals/${encodeURIComponent(id)}`, { method: 'DELETE' });
            } else if (action === 'home') {
                await adminRequest(`/api/admin/referrals/${encodeURIComponent(id)}`, {
                    method: 'PATCH',
                    body: JSON.stringify({ homeFeatured: button.dataset.homeFeatured !== 'true' })
                });
            } else {
                await adminRequest(`/api/admin/referrals/${encodeURIComponent(id)}`, {
                    method: 'PATCH',
                    body: JSON.stringify({ isActive: button.dataset.isActive !== 'true' })
                });
            }
            await loadAdminReferrals();
            await loadReferralLinks();
        } catch (error) {
            console.error('Referral link action failed:', error);
            setStatus('adminReferralsStatus', error.message || 'تعذر تنفيذ إجراء الرابط.', true);
            button.disabled = false;
        }
    }

    window.loadAdminReferrals = loadAdminReferrals;
    document.getElementById('referralLinkForm')?.addEventListener('submit', submitReferralLink);
    document.getElementById('cancelReferralEditButton')?.addEventListener('click', () => {
        resetReferralForm();
        setStatus('referralAdminFormStatus', 'تم إلغاء تعديل الرابط.');
    });
    document.getElementById('refreshReferralLinksButton')?.addEventListener('click', loadAdminReferrals);
    document.getElementById('adminReferralRows')?.addEventListener('click', handleAdminReferralAction);
    loadReferralLinks();
    window.setInterval(() => {
        if (!document.hidden && document.getElementById('page-admin')?.classList.contains('active')) {
            loadAdminReferrals();
        }
    }, 15_000);
})();
