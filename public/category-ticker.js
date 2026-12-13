(() => {
    function initializeCategoryTicker() {
        const viewport = document.querySelector('#storeHeader .category-ticker-viewport');
        if (!viewport) return;

        const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
        const searchInput = document.getElementById('searchInput');
        const state = {
            minimum: 0,
            maximum: 0,
            direction: 1,
            frame: 0,
            previousFrameTime: 0,
            resumeTimer: 0,
            cooldown: false,
            searchActive: false,
            hovered: viewport.matches(':hover'),
            focused: viewport.matches(':focus-within'),
            pointerActive: false,
            pointerId: null,
            pointerStartX: 0,
            pointerStartScroll: 0,
            dragging: false,
            suppressClick: false,
            suppressClickTimer: 0
        };
        const speed = 27;

        function measureScrollBounds() {
            const previousScroll = viewport.scrollLeft;
            viewport.scrollLeft = Number.MAX_SAFE_INTEGER;
            const positiveLimit = viewport.scrollLeft;
            viewport.scrollLeft = -Number.MAX_SAFE_INTEGER;
            const negativeLimit = viewport.scrollLeft;
            state.minimum = Math.min(positiveLimit, negativeLimit);
            state.maximum = Math.max(positiveLimit, negativeLimit);
            viewport.scrollLeft = Math.min(state.maximum, Math.max(state.minimum, previousScroll));
            if (viewport.scrollLeft <= state.minimum) state.direction = 1;
            else if (viewport.scrollLeft >= state.maximum) state.direction = -1;
        }

        function canAutoScroll() {
            return !reducedMotion.matches &&
                !state.cooldown &&
                !state.hovered &&
                !state.focused &&
                !state.searchActive &&
                !state.pointerActive &&
                !state.dragging &&
                state.maximum > state.minimum;
        }

        function stopTicker() {
            if (state.frame) window.cancelAnimationFrame(state.frame);
            state.frame = 0;
            state.previousFrameTime = 0;
        }

        function animate(timestamp) {
            state.frame = 0;
            if (!canAutoScroll()) return;

            if (state.previousFrameTime) {
                const elapsedSeconds = Math.min((timestamp - state.previousFrameTime) / 1000, 0.25);
                let nextScroll = viewport.scrollLeft + state.direction * speed * elapsedSeconds;
                if (nextScroll >= state.maximum) {
                    nextScroll = state.maximum;
                    state.direction = -1;
                } else if (nextScroll <= state.minimum) {
                    nextScroll = state.minimum;
                    state.direction = 1;
                }
                viewport.scrollLeft = nextScroll;
            }
            state.previousFrameTime = timestamp;
            state.frame = window.requestAnimationFrame(animate);
        }

        function startTicker() {
            if (!state.frame && canAutoScroll()) {
                state.frame = window.requestAnimationFrame(animate);
            }
        }

        function pauseNow() {
            window.clearTimeout(state.resumeTimer);
            state.cooldown = true;
            stopTicker();
        }

        function resumeAfterInteraction() {
            window.clearTimeout(state.resumeTimer);
            state.cooldown = true;
            state.resumeTimer = window.setTimeout(() => {
                state.cooldown = false;
                startTicker();
            }, 1200);
        }

        viewport.addEventListener('pointerenter', event => {
            if (event.pointerType !== 'mouse' && event.pointerType !== 'pen') return;
            state.hovered = true;
            pauseNow();
        });
        viewport.addEventListener('pointerleave', event => {
            if (event.pointerType !== 'mouse' && event.pointerType !== 'pen') return;
            state.hovered = false;
            resumeAfterInteraction();
        });
        viewport.addEventListener('focusin', () => {
            state.focused = true;
            pauseNow();
        });
        viewport.addEventListener('focusout', event => {
            if (viewport.contains(event.relatedTarget)) return;
            state.focused = false;
            resumeAfterInteraction();
        });
        viewport.addEventListener('touchstart', pauseNow, { passive: true });
        viewport.addEventListener('touchend', resumeAfterInteraction, { passive: true });
        viewport.addEventListener('touchcancel', resumeAfterInteraction, { passive: true });
        viewport.addEventListener('wheel', resumeAfterInteraction, { passive: true });

        searchInput?.addEventListener('focus', () => {
            state.searchActive = true;
            pauseNow();
        });
        searchInput?.addEventListener('input', () => {
            state.searchActive = true;
            pauseNow();
        });
        searchInput?.addEventListener('blur', () => {
            state.searchActive = false;
            resumeAfterInteraction();
        });

        viewport.addEventListener('pointerdown', event => {
            if (event.pointerType === 'touch' || event.button !== 0) return;
            state.pointerActive = true;
            state.pointerId = event.pointerId;
            state.pointerStartX = event.clientX;
            state.pointerStartScroll = viewport.scrollLeft;
            state.dragging = false;
            pauseNow();
        });

        window.addEventListener('pointermove', event => {
            if (!state.pointerActive || event.pointerId !== state.pointerId) return;
            const deltaX = event.clientX - state.pointerStartX;
            if (!state.dragging && Math.abs(deltaX) > 5) {
                state.dragging = true;
                viewport.classList.add('is-dragging');
            }
            if (!state.dragging) return;
            const rtl = window.getComputedStyle(viewport).direction === 'rtl';
            const dragScroll = state.pointerStartScroll + (rtl ? deltaX : -deltaX);
            viewport.scrollLeft = Math.min(state.maximum, Math.max(state.minimum, dragScroll));
            if (event.cancelable) event.preventDefault();
        }, { passive: false });

        function finishPointerInteraction(event) {
            if (!state.pointerActive || event.pointerId !== state.pointerId) return;
            state.pointerActive = false;
            state.pointerId = null;
            if (state.dragging) {
                state.suppressClick = true;
                window.clearTimeout(state.suppressClickTimer);
                state.suppressClickTimer = window.setTimeout(() => {
                    state.suppressClick = false;
                }, 400);
            }
            state.dragging = false;
            viewport.classList.remove('is-dragging');
            resumeAfterInteraction();
        }

        window.addEventListener('pointerup', finishPointerInteraction);
        window.addEventListener('pointercancel', finishPointerInteraction);
        viewport.addEventListener('click', event => {
            if (!state.suppressClick || event.detail === 0) return;
            state.suppressClick = false;
            event.preventDefault();
            event.stopImmediatePropagation();
        }, true);

        measureScrollBounds();
        const resizeObserver = 'ResizeObserver' in window
            ? new ResizeObserver(() => {
                measureScrollBounds();
                startTicker();
            })
            : null;
        resizeObserver?.observe(viewport);
        window.addEventListener('resize', () => {
            measureScrollBounds();
            startTicker();
        }, { passive: true });

        const handleMotionPreferenceChange = () => {
            if (reducedMotion.matches) stopTicker();
            else startTicker();
        };
        if (typeof reducedMotion.addEventListener === 'function') {
            reducedMotion.addEventListener('change', handleMotionPreferenceChange);
        } else {
            reducedMotion.addListener(handleMotionPreferenceChange);
        }

        startTicker();
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', initializeCategoryTicker, { once: true });
    } else {
        initializeCategoryTicker();
    }
})();
