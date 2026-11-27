(() => {
    const state = {
        submitting: false,
        loadingSubscribers: false,
        subscribers: []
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
        const payload = await response.json().catch(() => ({}));
        if (!response.ok) throw new Error(payload.error || `HTTP ${response.status}`);
        return payload;
    }

    function setStatus(elementId, message, type = '') {
        const status = document.getElementById(elementId);
        if (!status) return;
        status.textContent = message;
        status.classList.toggle('newsletter-feedback-error', type === 'error');
        status.classList.toggle('newsletter-feedback-success', type === 'success');
    }

    async function submitNewsletterSubscription(event) {
        event.preventDefault();
        if (state.submitting) return;

        const form = event.currentTarget;
        const emailInput = document.getElementById('footerNewsletterEmail');
        const button = document.getElementById('footerNewsletterSubscribeButton');
        const email = emailInput.value.trim();
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || email.length > 254) {
            emailInput.setAttribute('aria-invalid', 'true');
            setStatus('footerNewsletterStatus', 'أدخل عنوان بريد إلكتروني صحيحاً.', 'error');
            emailInput.focus();
            return;
        }
        emailInput.removeAttribute('aria-invalid');
        const originalButtonMarkup = button.innerHTML;
        state.submitting = true;
        button.disabled = true;
        button.setAttribute('aria-busy', 'true');
        button.innerHTML = '<i class="fa-solid fa-spinner fa-spin" aria-hidden="true"></i> جارٍ الاشتراك';
        setStatus('footerNewsletterStatus', 'جارٍ تسجيل بريدك الإلكتروني...');

        try {
            const response = await fetch('/api/newsletter/subscribe', {
                method: 'POST',
                headers: {
                    Accept: 'application/json',
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({ email })
            });
            const payload = await readJsonResponse(response);
            form.reset();
            setStatus('footerNewsletterStatus', payload.message || 'تم تسجيل بريدك في النشرة البريدية.', 'success');
        } catch (error) {
            console.error('Newsletter subscription failed:', error);
            setStatus(
                'footerNewsletterStatus',
                error.message || 'تعذر تسجيل بريدك حالياً. حاول مرة أخرى لاحقاً.',
                'error'
            );
        } finally {
            state.submitting = false;
            button.disabled = false;
            button.removeAttribute('aria-busy');
            button.innerHTML = originalButtonMarkup;
        }
    }

    function formatDate(value) {
        if (!value) return '—';
        const date = new Date(value);
        return Number.isNaN(date.getTime()) ? '—' : date.toLocaleString('ar-EG');
    }

    function renderSubscribers(subscribers, totalCount) {
        const rows = document.getElementById('adminNewsletterRows');
        const total = document.getElementById('adminNewsletterTotal');
        const copyButton = document.getElementById('copyAdminNewsletterEmailsButton');
        if (!rows || !total || !copyButton) return;

        state.subscribers = subscribers;
        total.textContent = Number(totalCount).toLocaleString('ar-EG');
        copyButton.disabled = subscribers.length === 0;

        if (subscribers.length === 0) {
            rows.innerHTML = '<p class="newsletter-admin-row rounded-xl p-4 text-sm">لا يوجد مشتركون مسجلون بعد.</p>';
            return;
        }

        rows.innerHTML = subscribers.map(subscriber => `
            <article class="newsletter-admin-row flex flex-col gap-2 rounded-xl p-4 sm:flex-row sm:items-center sm:justify-between">
                <strong class="newsletter-admin-email text-sm" dir="ltr">${escapeHtml(subscriber.email)}</strong>
                <time class="newsletter-admin-date text-xs" datetime="${escapeHtml(subscriber.createdAt || '')}">${escapeHtml(formatDate(subscriber.createdAt))}</time>
            </article>
        `).join('');
    }

    async function adminRequest(url) {
        if (typeof window.getStoreIdToken !== 'function') {
            throw new Error('تعذر تهيئة جلسة الإدارة.');
        }
        const token = await window.getStoreIdToken();
        if (!token) throw new Error('سجّل الدخول بحساب مدير لعرض المشتركين.');
        const response = await fetch(url, {
            headers: {
                Accept: 'application/json',
                Authorization: `Bearer ${token}`
            },
            cache: 'no-store'
        });
        return readJsonResponse(response);
    }

    async function loadAdminNewsletterSubscribers() {
        if (state.loadingSubscribers) return;
        state.loadingSubscribers = true;
        setStatus('adminNewsletterStatus', 'جارٍ تحميل المشتركين...');
        try {
            const payload = await adminRequest('/api/admin/newsletter');
            const subscribers = Array.isArray(payload.subscribers) ? payload.subscribers : [];
            renderSubscribers(subscribers, payload.totalCount ?? subscribers.length);
            setStatus(
                'adminNewsletterStatus',
                `تم تحميل ${Number(payload.totalCount ?? subscribers.length).toLocaleString('ar-EG')} مشتركاً.`,
                'success'
            );
        } catch (error) {
            console.error('Admin newsletter subscribers could not be loaded:', error);
            setStatus(
                'adminNewsletterStatus',
                error.message || 'تعذر تحميل مشتركي النشرة البريدية.',
                'error'
            );
        } finally {
            state.loadingSubscribers = false;
        }
    }

    async function copyAllEmails() {
        const emails = state.subscribers.map(subscriber => subscriber.email).filter(Boolean);
        if (!emails.length) {
            setStatus('adminNewsletterStatus', 'لا توجد عناوين بريد لنسخها.', 'error');
            return;
        }

        const value = emails.join('\n');
        try {
            if (navigator.clipboard?.writeText) {
                await navigator.clipboard.writeText(value);
            } else {
                const temporaryInput = document.createElement('textarea');
                temporaryInput.value = value;
                temporaryInput.setAttribute('readonly', '');
                temporaryInput.style.position = 'fixed';
                temporaryInput.style.opacity = '0';
                document.body.appendChild(temporaryInput);
                let copied;
                try {
                    temporaryInput.select();
                    copied = document.execCommand('copy');
                } finally {
                    temporaryInput.remove();
                }
                if (!copied) throw new Error('تعذر نسخ العناوين من هذا المتصفح.');
            }
            setStatus('adminNewsletterStatus', `تم نسخ ${emails.length.toLocaleString('ar-EG')} بريداً إلكترونياً.`, 'success');
        } catch (error) {
            console.error('Newsletter subscriber emails could not be copied:', error);
            setStatus('adminNewsletterStatus', error.message || 'تعذر نسخ عناوين البريد.', 'error');
        }
    }

    window.loadAdminNewsletterSubscribers = loadAdminNewsletterSubscribers;
    document.getElementById('footerNewsletterForm')?.addEventListener('submit', submitNewsletterSubscription);
    document.getElementById('footerNewsletterEmail')?.addEventListener('input', event => {
        event.currentTarget.removeAttribute('aria-invalid');
    });
    document.getElementById('refreshAdminNewsletterButton')?.addEventListener('click', loadAdminNewsletterSubscribers);
    document.getElementById('copyAdminNewsletterEmailsButton')?.addEventListener('click', copyAllEmails);
})();
