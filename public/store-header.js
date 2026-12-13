(() => {
    const header = document.getElementById('storeHeader');
    if (!header) return;

    header.innerHTML = `
        <div id="announcementBar" class="saqr-announcement" role="region" aria-label="إعلانات المتجر">
            <a id="announcementText" href="./index.html?view=catalog">صقر العرب • عالمك التقني الموثوق</a>
        </div>
        <div class="saqr-topbar">
            <div class="store-header-content mx-auto grid max-w-7xl items-center gap-2 md:gap-4">
                <button id="mobileMenuButton" type="button" onclick="openMobileMenu()" class="store-header-menu" aria-label="فتح قائمة الأقسام">
                    <i class="fa-solid fa-bars-staggered" aria-hidden="true"></i>
                </button>
                <button type="button" class="store-header-brand" onclick="navigateTo('home')" aria-label="الانتقال إلى الرئيسية - صقر العرب">
                    <span class="store-brand-lockup">
                        <span class="store-brand-mark"><img src="/falcon-logo.svg" alt="" width="46" height="46"></span>
                        <span class="store-brand-copy">
                            <strong>صقر العرب</strong>
                            <small>عالمك التقني الموثوق</small>
                        </span>
                    </span>
                </button>
                <div class="store-header-actions">
                    <button id="headerLocationButton" type="button" onclick="requestHeaderLocation()" class="saqr-header-action saqr-location">
                        <i class="fa-solid fa-location-dot" aria-hidden="true"></i>
                        <span id="headerLocationText" role="status" aria-live="polite">تحديد الموقع</span>
                    </button>
                    <label for="currencySelect" class="saqr-header-action saqr-currency">
                        <i class="fa-solid fa-coins" aria-hidden="true"></i>
                        <select id="currencySelect" onchange="setStoreCurrency(this.value)" aria-label="عملة المتجر">
                            <option value="EGP">EGP ج.م</option>
                            <option value="SAR">SAR ر.س</option>
                            <option value="USD">USD $</option>
                        </select>
                    </label>
                    <button type="button" onclick="openSpinWheel()" class="saqr-header-action saqr-spin">
                        <i class="fa-solid fa-gift" aria-hidden="true"></i><span>عجلة الخصومات</span>
                    </button>
                    <div id="compareHeaderTrigger" onclick="openCompareModal()" class="saqr-header-action saqr-compare" role="button" tabindex="0">
                        <i class="fa-solid fa-code-compare" aria-hidden="true"></i>
                        <span><small>المقارنة</small><strong id="compareBadge">0 منتجات</strong></span>
                    </div>
                    <details class="saqr-account-menu">
                        <summary>
                            <span id="accountHeaderAvatar" class="customer-avatar customer-avatar-header"><i class="fa-solid fa-user-gear" aria-hidden="true"></i></span>
                            <span class="saqr-account-copy"><small id="accountHeaderName">مرحباً، تسجيل الدخول</small><strong>حسابي</strong></span>
                        </summary>
                        <div class="saqr-account-popover">
                            <button type="button" onclick="navigateTo('crm')"><i class="fa-solid fa-user" aria-hidden="true"></i>لوحة العميل</button>
                            <button type="button" onclick="navigateTo('wishlist')"><i class="fa-solid fa-heart" aria-hidden="true"></i>المفضلة</button>
                            <button id="authOpenButton" type="button" onclick="openAuthModal()"><i class="fa-solid fa-right-to-bracket" aria-hidden="true"></i>تسجيل الدخول</button>
                            <a href="./admin.html" onclick="navigateTo('admin'); return false;" class="admin-dropdown-link"><i class="fa-solid fa-chart-line" aria-hidden="true"></i>لوحة الإدارة</a>
                        </div>
                    </details>
                    <button id="mobileHeaderAuthButton" type="button" onclick="openAuthModal()" class="saqr-icon-action" aria-label="تسجيل الدخول">
                        <i class="fa-solid fa-user" aria-hidden="true"></i><span id="mobileHeaderAuthText">دخول</span>
                    </button>
                    <button type="button" onclick="navigateTo('wishlist')" class="saqr-icon-action" aria-label="قائمة المفضلة">
                        <i class="fa-solid fa-heart" aria-hidden="true"></i><span>المفضلة</span><b id="wishlistBadge">0</b>
                    </button>
                    <button type="button" onclick="navigateTo('trash')" class="saqr-icon-action saqr-trash" aria-label="سلة المهملات">
                        <i class="fa-solid fa-trash-can" aria-hidden="true"></i><span>المهملات</span><b id="trashBadge">0</b>
                    </button>
                    <button id="cartHeaderTrigger" type="button" onclick="toggleCartDrawer()" class="saqr-icon-action saqr-cart" aria-label="فتح سلة التسوق">
                        <i class="fa-solid fa-cart-shopping" aria-hidden="true"></i><span>السلة</span><b id="floatingCartBadge">0</b>
                    </button>
                </div>
            </div>
        </div>
        <nav class="store-category-nav" aria-label="التنقل بين صفحات وأقسام المتجر">
            <div class="category-ticker-viewport hide-scroll-bar">
                <button id="megaMenuButton" type="button" onclick="toggleMegaMenu()" aria-expanded="false" aria-controls="megaMenuPanel">
                    <i class="fa-solid fa-bars-staggered" aria-hidden="true"></i>كل الأقسام
                </button>
                <button onclick="navigateTo('home')"><i class="fa-solid fa-house" aria-hidden="true"></i>الرئيسية</button>
                <button onclick="navigateTo('catalog')"><i class="fa-solid fa-layer-group" aria-hidden="true"></i>الكتالوج <span id="totalProductsCountText"></span></button>
                <button onclick="navigateTo('albums')"><i class="fa-solid fa-images" aria-hidden="true"></i>الألبومات</button>
                <button onclick="navigateTo('auctions')"><i class="fa-solid fa-gavel" aria-hidden="true"></i>المزادات</button>
                <button onclick="navigateTo('vip')"><i class="fa-solid fa-crown" aria-hidden="true"></i>اشتراك VIP</button>
                <button type="button" data-category="laptops" class="category-nav-item">لابتوبات</button>
                <button type="button" data-category="phones" class="category-nav-item">الهواتف</button>
                <button type="button" data-category="monitors" class="category-nav-item">الشاشات</button>
                <button type="button" data-category="gaming" class="category-nav-item">القيمنق</button>
                <button type="button" data-category="audio" class="category-nav-item">الصوتيات والساعات</button>
                <button type="button" data-category="cameras" class="category-nav-item">الكاميرات</button>
                <button type="button" data-category="smarthome" class="category-nav-item">المنزل الذكي</button>
                <button type="button" data-category="cables" class="category-nav-item">الشواحن والوصلات</button>
                <button type="button" onclick="openAdvertiserModal()"><i class="fa-solid fa-bullhorn" aria-hidden="true"></i>أعلن معنا</button>
                <a id="adminNavButton" href="./admin.html" onclick="navigateTo('admin'); return false;" class="admin-dropdown-link"><i class="fa-solid fa-chart-line" aria-hidden="true"></i>لوحة الإدارة</a>
            </div>
        </nav>
        <div class="store-search-row" role="search" aria-label="البحث عن المنتجات">
            <div class="saqr-search-shell">
                <select id="searchCategorySelect" onchange="handleStoreSearch()" aria-label="تصفية البحث حسب القسم">
                    <option value="all">جميع الأقسام</option>
                    <option value="laptops">لابتوبات وكمبيوتر</option>
                    <option value="phones">هواتف وتابلت</option>
                    <option value="monitors">شاشات وتلفزيونات</option>
                    <option value="audio">سماعات وساعات</option>
                    <option value="gaming">ألعاب وملحقات</option>
                    <option value="cameras">كاميرات وتصوير</option>
                    <option value="smarthome">منزل ذكي</option>
                    <option value="cables">شواحن ووصلات</option>
                </select>
                <input id="searchInput" type="search" oninput="handleStoreSearch()" placeholder="ابحث في صقر العرب عن منتج أو علامة تجارية..." aria-label="بحث">
                <button id="voiceSearchButton" type="button" onclick="startVoiceSearch()" aria-label="البحث بالصوت"><i id="voiceSearchIcon" class="fa-solid fa-microphone" aria-hidden="true"></i></button>
                <button type="button" onclick="handleStoreSearch()" aria-label="بحث"><i class="fa-solid fa-magnifying-glass" aria-hidden="true"></i></button>
            </div>
            <button type="button" onclick="openProductQuiz()" class="saqr-search-quiz"><i class="fa-solid fa-wand-magic-sparkles" aria-hidden="true"></i><span>اعثر على منتجك</span></button>
        </div>
        <div id="megaMenuBackdrop" class="fixed inset-x-0 z-[39] hidden bg-slate-950/45 backdrop-blur-sm" onclick="closeMegaMenu()"></div>
        <div id="megaMenuPanel" class="absolute inset-x-0 top-full z-[41] hidden border-t border-slate-200 bg-white text-slate-900 shadow-2xl" dir="rtl" role="dialog" aria-modal="true" aria-label="قائمة أقسام المتجر">
            <header class="mega-menu-header">
                <div>
                    <p>أهلاً بك في</p>
                    <h2>صقر العرب</h2>
                    <button type="button" onclick="closeMegaMenu(); openAuthModal()" class="mega-menu-sign-in">تسجيل الدخول أو إنشاء حساب</button>
                </div>
                <button type="button" onclick="closeMegaMenu()" class="mega-menu-close" aria-label="إغلاق قائمة الأقسام"><i class="fa-solid fa-xmark"></i></button>
            </header>
            <div class="mx-auto grid max-h-[calc(100vh-18rem)] w-full max-w-7xl grid-cols-[220px_minmax(0,1fr)] overflow-hidden">
                <aside class="border-l border-slate-200 bg-slate-50 p-3" aria-label="الفئات الرئيسية">
                    <button type="button" data-mega-category="electronics" class="mega-main-category" data-main-category="electronics"><i class="fa-solid fa-microchip"></i>الإلكترونيات</button>
                    <button type="button" data-mega-category="phones" class="mega-main-category" data-main-category="phones"><i class="fa-solid fa-mobile-screen-button"></i>الهواتف والتابلت</button>
                    <button type="button" data-mega-category="laptops" class="mega-main-category" data-main-category="laptops"><i class="fa-solid fa-laptop"></i>اللابتوبات والكمبيوتر</button>
                    <button type="button" data-mega-category="smart" class="mega-main-category" data-main-category="smart"><i class="fa-solid fa-house-signal"></i>الأجهزة الذكية</button>
                </aside>
                <section id="megaMenuContent" class="min-w-0 overflow-y-auto p-5"></section>
            </div>
        </div>
        <div id="mobileMenuOverlay" class="fixed inset-0 z-[74] hidden bg-slate-950/70 backdrop-blur-sm lg:hidden" onclick="closeMobileMenu()"></div>
        <aside id="mobileMenuDrawer" class="fixed bottom-0 right-0 top-0 z-[75] hidden w-[min(86vw,22rem)] bg-slate-950 text-white shadow-2xl lg:hidden">
            <div class="saqr-mobile-heading">
                <button type="button" onclick="navigateTo('home'); closeMobileMenu()"><img src="/falcon-logo.svg" alt="" width="42" height="42"><span><strong>صقر العرب</strong><small>عالمك التقني الموثوق</small></span></button>
                <button type="button" onclick="closeMobileMenu()" aria-label="إغلاق القائمة"><i class="fa-solid fa-xmark"></i></button>
            </div>
            <nav>
                <button type="button" onclick="navigateTo('home'); closeMobileMenu()"><i class="fa-solid fa-house"></i>الرئيسية</button>
                <button type="button" onclick="navigateTo('catalog'); closeMobileMenu()"><i class="fa-solid fa-layer-group"></i>الكتالوج</button>
                <button type="button" onclick="navigateTo('albums'); closeMobileMenu()"><i class="fa-solid fa-images"></i>الألبومات</button>
                <button type="button" onclick="navigateTo('auctions'); closeMobileMenu()"><i class="fa-solid fa-gavel"></i>المزادات</button>
                <button type="button" onclick="navigateTo('vip'); closeMobileMenu()"><i class="fa-solid fa-crown"></i>اشتراك VIP</button>
                <button type="button" onclick="navigateTo('crm'); closeMobileMenu()"><i class="fa-solid fa-user"></i>لوحة العميل</button>
                <button type="button" onclick="navigateTo('wishlist'); closeMobileMenu()"><i class="fa-solid fa-heart"></i>المفضلة</button>
                <button type="button" onclick="navigateTo('trash'); closeMobileMenu()"><i class="fa-solid fa-trash-can"></i>سلة المهملات</button>
                <button type="button" onclick="openAdvertiserModal(); closeMobileMenu()"><i class="fa-solid fa-bullhorn"></i>أعلن معنا</button>
                <a href="./admin.html" onclick="navigateTo('admin'); return false;" class="admin-dropdown-link"><i class="fa-solid fa-chart-line"></i>لوحة الإدارة</a>
            </nav>
        </aside>
    `;
})();
