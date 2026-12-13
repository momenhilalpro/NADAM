(() => {
    const appPage = document.body.dataset.appPage || 'store';
    let originalNavigateTo = window.navigateTo;
    let applyingHistoryState = false;
    let navigationBridgeInstalled = false;

    function setRouteUrl(pageId) {
        if (!pageId || applyingHistoryState) return;
        const url = new URL(window.location.href);
        if (appPage === 'features') {
            url.searchParams.set('view', pageId);
        } else if (appPage === 'account') {
            url.searchParams.set('view', pageId);
        } else if (appPage === 'admin') {
            url.searchParams.set('page', 'admin');
        } else {
            url.searchParams.set('page', pageId);
        }
        url.hash = '';
        if (`${url.pathname}${url.search}${url.hash}` !== `${window.location.pathname}${window.location.search}${window.location.hash}`) {
            window.history.pushState({ pageId }, '', url);
        }
    }

    function installNavigationBridge() {
        if (navigationBridgeInstalled) return;
        originalNavigateTo = window.navigateTo;
        if (typeof originalNavigateTo !== 'function') return;
        navigationBridgeInstalled = true;
        window.navigateTo = function navigateWithHistory(pageId) {
            const result = originalNavigateTo(pageId);
            setRouteUrl(pageId);
            return result;
        };
    }

    installNavigationBridge();

    function scrollToDeepTarget() {
        const params = new URLSearchParams(window.location.search);
        const hash = window.location.hash;
        const adId = params.get('ad') || (hash.startsWith('#ad-') ? hash.slice(4) : '');
        const auctionId = params.get('auction') || (hash.startsWith('#auction-') ? hash.slice(9) : '');
        const productId = params.get('product');
        const category = params.get('category');

        if (category) {
            if (typeof window.setCategoryFilter === 'function') {
                window.setCategoryFilter(category);
            }
            if (appPage === 'store' && typeof originalNavigateTo === 'function') {
                originalNavigateTo('catalog');
            }
        }
        if (productId && typeof window.openProductModal === 'function') {
            window.setTimeout(() => window.openProductModal(Number(productId)), 100);
        } else if (!productId && document.getElementById('productModal') &&
            !document.getElementById('productModal').classList.contains('hidden')) {
            window.closeProductModal?.();
        }
        if (adId) {
            window.setTimeout(() => {
                document.getElementById(`ad-${adId}`)?.scrollIntoView({ behavior: 'smooth', block: 'center' });
            }, 250);
        }
        if (auctionId) {
            window.setTimeout(() => {
                [...document.querySelectorAll('[data-auction-id]')]
                    .find(element => element.dataset.auctionId === auctionId)
                    ?.scrollIntoView({ behavior: 'smooth', block: 'center' });
            }, 250);
        }
    }

    function applyRouteFromLocation() {
        const params = new URLSearchParams(window.location.search);
        const requestedPage = params.get('view') || params.get('page');
        applyingHistoryState = true;
        try {
            if (requestedPage && typeof originalNavigateTo === 'function') {
                originalNavigateTo(requestedPage);
            }
            scrollToDeepTarget();
        } finally {
            applyingHistoryState = false;
        }
    }

    window.addEventListener('popstate', applyRouteFromLocation);
    document.addEventListener('DOMContentLoaded', () => {
        installNavigationBridge();
        window.setTimeout(applyRouteFromLocation, 0);
    });
})();
