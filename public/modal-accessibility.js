(() => {
    const closeActions = {
        adminProductModal: () => window.closeAdminProductModal(),
        advertiserModal: () => window.closeAdvertiserModal(),
        compareModal: () => window.closeCompareModal(),
        productModal: () => window.closeProductModal(),
        vipSubscriptionModal: () => window.closeVipSubscribeModal(),
        auctionBidModal: () => window.closeAuctionBidModal(),
        auctionClaimModal: () => window.closeAuctionClaimModal(),
        checkoutModal: () => window.closeCheckoutModal(),
        customerInfoModal: () => window.closeCustomerInfoModal(),
        invoiceModal: () => window.closeDigitalInvoice(),
        spinWheelModal: () => window.closeSpinWheel(),
        productQuizModal: () => window.closeProductQuiz(),
        authModal: () => window.closeAuthModal()
    };

    const panelSelectors = {
        adminProductModal: '#adminProductModalForm',
        advertiserModal: ':scope > section',
        compareModal: '.compare-modal-panel',
        productModal: '.inline-block',
        vipSubscriptionModal: '.vip-subscription-modal',
        auctionBidModal: '.auction-dialog',
        auctionClaimModal: '.auction-dialog',
        checkoutModal: '.inline-block',
        customerInfoModal: 'section',
        invoiceModal: '#invoiceContent',
        spinWheelModal: 'section',
        productQuizModal: 'section',
        authModal: '.auth-modal-panel'
    };

    function closeModal(modal) {
        const close = closeActions[modal.id];
        if (typeof close !== 'function') {
            console.error(`No modal close handler is registered for #${modal.id}.`);
            return;
        }
        close();
    }

    function isCloseControl(button) {
        if (button.matches('[aria-label^="إغلاق"], [title="إغلاق"], [data-close-auction-bid], [data-close-auction-claim]')) {
            return true;
        }
        if (['×', '✕', 'x', 'X'].includes(button.textContent.trim())) return true;
        const handler = button.getAttribute('onclick') || '';
        return /^close[A-Za-z0-9_]*\s*\([^)]*\)\s*;?\s*$/.test(handler.trim());
    }

    function initializeModals() {
        Object.keys(closeActions).forEach(id => {
            const modal = document.getElementById(id);
            if (!modal) return;
            if (!modal.hasAttribute('role')) modal.setAttribute('role', 'dialog');
            modal.setAttribute('aria-modal', 'true');
            modal.querySelectorAll('button').forEach(button => {
                if (!isCloseControl(button)) return;
                if (!button.hasAttribute('aria-label')) button.setAttribute('aria-label', 'إغلاق');
                if (!button.hasAttribute('title')) button.setAttribute('title', 'إغلاق');
            });
        });
    }

    document.addEventListener('keydown', event => {
        if (event.key !== 'Escape') return;
        const openModals = Object.keys(closeActions)
            .map(id => document.getElementById(id))
            .filter(modal => modal && !modal.classList.contains('hidden') &&
                getComputedStyle(modal).display !== 'none' && getComputedStyle(modal).visibility !== 'hidden')
            .sort((first, second) =>
                (Number.parseInt(getComputedStyle(second).zIndex, 10) || 0) -
                (Number.parseInt(getComputedStyle(first).zIndex, 10) || 0));
        const modal = openModals[0];
        if (!modal) return;
        event.preventDefault();
        event.stopImmediatePropagation();
        closeModal(modal);
    }, true);

    document.addEventListener('click', event => {
        const modal = event.target.closest?.('[id$="Modal"]');
        if (!modal || modal.classList.contains('hidden')) return;
        const panel = modal.querySelector(panelSelectors[modal.id] || 'section') || modal.firstElementChild;
        if (panel?.contains(event.target)) return;
        event.preventDefault();
        event.stopImmediatePropagation();
        closeModal(modal);
    }, true);

    initializeModals();
})();
