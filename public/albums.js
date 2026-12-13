(() => {
    const STORAGE_KEY = 'saqrAlbumsV1';
    const state = {
        albums: [],
        selectedId: '',
        unsubscribe: null,
        fallback: false
    };

    const escapeHtml = value => String(value ?? '').replace(/[&<>"']/g, character => ({
        '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
    })[character]);

    function readFallback() {
        try {
            const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]');
            return Array.isArray(saved) ? saved : [];
        } catch {
            return [];
        }
    }

    function writeFallback() {
        try {
            localStorage.setItem(STORAGE_KEY, JSON.stringify(state.albums));
        } catch (error) {
            console.warn('Album local fallback could not be saved:', error);
        }
    }

    function getAlbumItems(album) {
        return Array.isArray(album.items) ? album.items : [];
    }

    function safeImage(value) {
        try {
            return new URL(value).protocol === 'https:' ? value : '';
        } catch {
            return '';
        }
    }

    function renderSelector() {
        const selector = document.getElementById('albumSelector');
        if (!selector) return;
        selector.innerHTML = state.albums.map(album => `
            <button type="button" data-album-select="${escapeHtml(album.id)}" class="${album.id === state.selectedId ? 'active' : ''}">
                ${escapeHtml(album.title)}
            </button>
        `).join('');
        selector.querySelectorAll('[data-album-select]').forEach(button => {
            button.addEventListener('click', () => selectAlbum(button.dataset.albumSelect));
        });
    }

    function openAlbumItem(item) {
        const modal = document.getElementById('albumPreviewModal');
        if (!modal) return;
        document.getElementById('albumPreviewTitle').textContent = item.title || 'عنصر الألبوم';
        document.getElementById('albumPreviewDescription').textContent = item.description || '';
        const image = document.getElementById('albumPreviewImage');
        image.src = safeImage(item.imageUrl);
        image.alt = item.title || 'صورة الألبوم';
        const link = document.getElementById('albumPreviewLink');
        link.href = item.productId
            ? `./index.html?product=${encodeURIComponent(item.productId)}`
            : item.category
                ? `./index.html?category=${encodeURIComponent(item.category)}`
                : '#';
        link.classList.toggle('hidden', !item.productId && !item.category);
        modal.classList.remove('hidden');
        document.body.classList.add('overflow-hidden');
    }

    function closeAlbumPreview() {
        document.getElementById('albumPreviewModal')?.classList.add('hidden');
        document.body.classList.remove('overflow-hidden');
    }

    function renderAlbum() {
        const album = state.albums.find(item => item.id === state.selectedId) || state.albums[0];
        if (!album) {
            document.getElementById('albumContent')?.replaceChildren();
            document.getElementById('albumStatus').textContent = 'لا توجد ألبومات متاحة حالياً.';
            return;
        }
        state.selectedId = album.id;
        const grid = document.getElementById('albumContent');
        const items = getAlbumItems(album);
        document.getElementById('albumTitle').textContent = album.title;
        document.getElementById('albumDescription').textContent = album.description || '';
        grid.innerHTML = items.length
            ? items.map((item, index) => {
                const imageUrl = safeImage(item.imageUrl);
                return `
                    <article class="album-item" data-album-item="${index}">
                        <button type="button" class="album-item-preview" aria-label="عرض ${escapeHtml(item.title)}">
                            ${imageUrl ? `<img src="${escapeHtml(imageUrl)}" alt="${escapeHtml(item.title)}" loading="lazy">` : '<i class="fa-solid fa-image"></i>'}
                            <span>${escapeHtml(item.title)}</span>
                        </button>
                        ${item.productId || item.category ? `<a href="${item.productId ? `./index.html?product=${encodeURIComponent(item.productId)}` : `./index.html?category=${encodeURIComponent(item.category)}`}">فتح ${item.productId ? 'المنتج' : 'القسم'} <i class="fa-solid fa-arrow-left"></i></a>` : ''}
                    </article>`;
            }).join('')
            : '<p class="album-empty">هذا الألبوم لا يحتوي على عناصر بعد.</p>';
        grid.querySelectorAll('[data-album-item]').forEach(element => {
            element.querySelector('.album-item-preview')?.addEventListener('click', () => openAlbumItem(items[Number(element.dataset.albumItem)]));
        });
        document.getElementById('albumStatus').textContent = `يُعرض ${items.length} عنصرًا من ${album.title}.`;
        renderSelector();
    }

    function selectAlbum(id) {
        if (!state.albums.some(album => album.id === id)) return;
        state.selectedId = id;
        const url = new URL(window.location.href);
        url.searchParams.set('album', id);
        window.history.replaceState({ albumId: id }, '', url);
        renderAlbum();
    }

    function renderAdminAlbums() {
        const rows = document.getElementById('adminAlbumsRows');
        if (!rows) return;
        rows.innerHTML = state.albums.length
            ? state.albums.map(album => `
                <article class="album-admin-card" data-admin-album-id="${escapeHtml(album.id)}">
                    <div>
                        <span class="album-admin-status">${album.active === false ? 'مخفي' : 'نشط'}</span>
                        <h3>${escapeHtml(album.title)}</h3>
                        <p>${escapeHtml(album.description || '')}</p>
                        <small>${getAlbumItems(album).length} عنصرًا</small>
                    </div>
                    <div class="album-admin-actions">
                        <button type="button" data-album-action="edit">تعديل</button>
                        <button type="button" data-album-action="toggle">${album.active === false ? 'إظهار' : 'إخفاء'}</button>
                        <button type="button" data-album-action="delete">حذف</button>
                    </div>
                </article>`).join('')
            : '<p class="album-empty">لا توجد ألبومات مسجلة بعد.</p>';
    }

    async function waitForFirebase() {
        if (window.storeFirebase) return window.storeFirebase;
        await Promise.race([
            window.storeAuthReadyPromise || Promise.reject(new Error('Firebase غير متاح.')),
            new Promise((_, reject) => window.setTimeout(() => reject(new Error('انتهت مهلة تهيئة Firebase.')), 12000))
        ]);
        if (!window.storeFirebase) throw new Error('Firebase غير متاح.');
        return window.storeFirebase;
    }

    async function start() {
        state.albums = readFallback();
        const requestedAlbum = new URLSearchParams(window.location.search).get('album');
        if (requestedAlbum && state.albums.some(album => album.id === requestedAlbum)) {
            state.selectedId = requestedAlbum;
        }
        renderAlbum();
        renderAdminAlbums();
        try {
            const firebase = await waitForFirebase();
            state.unsubscribe?.();
            state.unsubscribe = firebase.subscribeToAlbums(albums => {
                state.albums = albums.filter(album => album.active !== false || firebase.isAdmin());
                state.fallback = false;
                if (!state.albums.some(album => album.id === state.selectedId)) {
                    state.selectedId = state.albums[0]?.id || '';
                }
                renderAlbum();
                renderAdminAlbums();
            }, error => {
                console.warn('Albums Firestore listener unavailable; using local fallback:', error?.code || error?.message);
                state.fallback = true;
                state.albums = readFallback();
                renderAlbum();
                renderAdminAlbums();
            }, firebase.isAdmin());
        } catch (error) {
            state.fallback = true;
            console.warn('Albums Firebase unavailable; using local fallback:', error?.message);
        }
    }

    async function submitAdminAlbum(event) {
        event.preventDefault();
        const form = event.currentTarget;
        const values = Object.fromEntries(new FormData(form).entries());
        const status = document.getElementById('adminAlbumsStatus');
        const button = document.getElementById('adminAlbumSubmitButton');
        const items = String(values.items || '').split('\n').map(line => {
            const [title, imageUrl, productId, category, description] = line.split('|').map(part => part?.trim() || '');
            return { title, imageUrl, productId, category, description };
        }).filter(item => item.title && item.imageUrl);
        if (!values.title || !items.length) {
            status.textContent = 'أدخل عنوان الألبوم وعنصرًا واحدًا على الأقل بصيغة: العنوان|رابط الصورة|معرّف المنتج|الفئة|الوصف';
            return;
        }
        const album = {
            title: values.title.trim(),
            description: String(values.description || '').trim(),
            active: values.active === 'on',
            priority: Number(values.priority || 0),
            items
        };
        button.disabled = true;
        status.textContent = 'جارٍ حفظ الألبوم...';
        try {
            const firebase = await waitForFirebase();
            if (values.albumId) await firebase.updateAlbum(values.albumId, album);
            else await firebase.createAlbum(album);
            status.textContent = 'تم حفظ الألبوم ومزامنته مباشرة.';
            form.reset();
            form.elements.albumId.value = '';
            button.textContent = 'إنشاء الألبوم';
        } catch (error) {
            if (!state.fallback) {
                const localAlbum = { id: values.albumId || `local-${Date.now()}`, ...album, updatedAt: new Date().toISOString() };
                state.albums = values.albumId
                    ? state.albums.map(item => item.id === values.albumId ? localAlbum : item)
                    : [...state.albums, localAlbum];
                writeFallback();
                state.fallback = true;
                renderAlbum();
                renderAdminAlbums();
                status.textContent = 'تم حفظ الألبوم محلياً مؤقتاً؛ ستتم المزامنة عند عودة Firebase.';
            } else {
                status.textContent = error.message || 'تعذر حفظ الألبوم.';
            }
        } finally {
            button.disabled = false;
        }
    }

    async function handleAdminAction(event) {
        const button = event.target.closest('[data-album-action]');
        if (!button) return;
        const card = button.closest('[data-admin-album-id]');
        const album = state.albums.find(item => item.id === card?.dataset.adminAlbumId);
        if (!album) return;
        const action = button.dataset.albumAction;
        if (action === 'delete' && !window.confirm('هل تريد حذف هذا الألبوم؟')) return;
        try {
            const firebase = await waitForFirebase();
            if (action === 'delete') await firebase.deleteAlbum(album.id);
            if (action === 'toggle') await firebase.updateAlbum(album.id, { active: album.active === false });
            if (action === 'edit') {
                const form = document.getElementById('adminAlbumForm');
                form.elements.albumId.value = album.id;
                form.elements.title.value = album.title;
                form.elements.description.value = album.description || '';
                form.elements.priority.value = album.priority || 0;
                form.elements.active.checked = album.active !== false;
                form.elements.items.value = getAlbumItems(album).map(item =>
                    [item.title, item.imageUrl, item.productId, item.category, item.description].join('|')
                ).join('\n');
                document.getElementById('adminAlbumSubmitButton').textContent = 'حفظ تعديل الألبوم';
                form.scrollIntoView({ behavior: 'smooth', block: 'center' });
            }
        } catch (error) {
            document.getElementById('adminAlbumsStatus').textContent = error.message || 'تعذر تنفيذ الإجراء.';
        }
    }

    window.openAlbumPreview = openAlbumItem;
    window.closeAlbumPreview = closeAlbumPreview;
    window.loadAdminAlbums = start;
    document.getElementById('adminAlbumForm')?.addEventListener('submit', submitAdminAlbum);
    document.getElementById('adminAlbumsRows')?.addEventListener('click', handleAdminAction);
    document.getElementById('albumPreviewModal')?.addEventListener('click', event => {
        if (event.target.id === 'albumPreviewModal' || event.target.closest('[data-close-album-preview]')) closeAlbumPreview();
    });
    document.addEventListener('keydown', event => {
        if (event.key === 'Escape') closeAlbumPreview();
    });
    start();
})();
