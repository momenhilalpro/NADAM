// أسعار المجموعة الأصلية مرجعية؛ أسعار الإضافات استرشادية والمخزون يبدأ صفراً حتى يؤكده المدير.
        const defaultCatalogProducts = [
            {
                id: 1,
                name: 'Lenovo Legion 5 15IAX10 (83F00045ED)',
                category: 'laptops',
                brand: 'Lenovo',
                price: 82000,
                oldPrice: 82000,
                rating: '0.0',
                reviews: 0,
                stock: 0,
                img: 'https://www.abcshop-eg.com/web/image/product.product/2521/image_1024/%5B83F00045ED%5D%20LENOVO%20LEGION%205%2015IAX10?unique=a0eb23d',
                imageSourceUrl: 'https://www.abcshop-eg.com/en/shop/83f00045ed-lenovo-legion-5-15iax10-5738',
                priceSourceUrl: 'https://www.abcshop-eg.com/en/shop/83f00045ed-lenovo-legion-5-15iax10-5738',
                priceVerifiedAt: '2026-11-15',
                specs: 'Intel Core Ultra 7 255HX، NVIDIA GeForce RTX 5060 8GB، ذاكرة 32GB DDR5، تخزين 1TB SSD، شاشة 15.6 بوصة WQXGA بتردد 165Hz.',
                score: 95,
                isDeal: false
            },
            {
                id: 2,
                name: 'Samsung Galaxy S25 Ultra 12GB/256GB',
                category: 'phones',
                brand: 'Samsung',
                price: 63999,
                oldPrice: 65499,
                rating: '0.0',
                reviews: 0,
                stock: 0,
                img: 'https://images.samsung.com/is/image/samsung/assets/eg/smartphones/galaxy-s25-ultra/buy/Ultrakv_global_PC_v2_AR.jpg?imbypass=true',
                imageSourceUrl: 'https://www.samsung.com/eg/smartphones/galaxy-s25-ultra/',
                priceSourceUrl: 'https://eshop.vodafone.com.eg/en/prod/samsung-galaxy-s25-ultra-256GB',
                priceVerifiedAt: '2026-11-15',
                specs: 'شاشة Dynamic AMOLED 2X مقاس 6.9 بوصة بتردد 120Hz، Snapdragon 8 Elite for Galaxy، ذاكرة 12GB، تخزين 256GB، كاميرا رئيسية 200MP.',
                score: 98,
                isDeal: true
            },
            {
                id: 3,
                name: 'Apple iPhone 17 256GB',
                category: 'phones',
                brand: 'Apple',
                price: 74499,
                oldPrice: 74499,
                rating: '0.0',
                reviews: 0,
                stock: 0,
                img: 'https://www.apple.com/v/iphone-17/i/images/overview/welcome/hero_startframe__e9e7pcnguyqi_xlarge.jpg',
                imageSourceUrl: 'https://www.apple.com/eg/iphone-17/',
                priceSourceUrl: 'https://eshop.vodafone.com.eg/en/prod/i-phone-17',
                priceVerifiedAt: '2026-11-15',
                specs: 'شاشة Super Retina XDR مقاس 6.3 بوصة مع ProMotion، شريحة A19، كاميرا خلفية Fusion مزدوجة بدقة 48MP، سعة تخزين 256GB.',
                score: 97,
                isDeal: false
            },
            {
                id: 4,
                name: 'Apple Watch Ultra 2 49mm GPS + Cellular',
                category: 'audio',
                brand: 'Apple',
                price: 38999,
                oldPrice: 45999,
                rating: '0.0',
                reviews: 0,
                stock: 0,
                img: 'https://topstore-eg.com/wp-content/uploads/2024/01/Apple-Watch-Ultra-2-top-store.jpg',
                imageSourceUrl: 'https://topstore-eg.com/product/apple-watch-ultra-2/',
                priceSourceUrl: 'https://eshop.vodafone.com.eg/en/prod/apple-watch-ultra-2-black-alpine-loop',
                priceVerifiedAt: '2026-11-15',
                specs: 'هيكل تيتانيوم 49mm، شريحة S9، GPS ثنائي التردد، مقاومة للماء حتى 100 متر، وعمر بطارية يصل إلى 36 ساعة.',
                score: 94,
                isDeal: false
            },
            {
                id: 5,
                name: 'Apple AirPods Pro 3',
                category: 'audio',
                brand: 'Apple',
                price: 13999,
                oldPrice: 14999,
                rating: '0.0',
                reviews: 0,
                stock: 0,
                img: 'https://www.apple.com/v/airpods-pro/t/images/overview/welcome/hero__b0eal3mn03ua_large.jpg',
                imageSourceUrl: 'https://www.apple.com/eg/airpods-pro/',
                priceSourceUrl: 'https://www.apple.com/eg/airpods-pro/',
                priceVerifiedAt: '2026-11-15',
                specs: 'إلغاء ضوضاء نشط، صوت مكاني مخصص، مستشعر لمعدل ضربات القلب، ومقاومة للعرق والماء للاستخدام اليومي.',
                score: 93,
                isDeal: true
            }
        ];

        const additionalCatalogProducts = [
            ['Lenovo IdeaPad Slim 3 15IRH10', 'laptops', 'Lenovo', 27999, 29999, 'معالج Intel Core i5 من الجيل الثالث عشر، ذاكرة 16GB DDR5، قرص 512GB SSD، شاشة 15.6 بوصة FHD.'],
            ['Lenovo LOQ 15IAX9E', 'laptops', 'Lenovo', 42999, 44999, 'معالج Intel Core i5-12450HX، بطاقة NVIDIA GeForce RTX 4050، ذاكرة 16GB، قرص 512GB SSD، شاشة 144Hz.'],
            ['Lenovo ThinkPad E14 Gen 6', 'laptops', 'Lenovo', 45999, 45999, 'معالج Intel Core Ultra 5، ذاكرة 16GB DDR5، قرص 512GB SSD، شاشة 14 بوصة WUXGA، قارئ بصمة.'],
            ['ASUS Vivobook 15 X1504VA', 'laptops', 'ASUS', 31999, 33999, 'معالج Intel Core i5-1335U، ذاكرة 16GB، قرص 512GB SSD، شاشة 15.6 بوصة FHD مضادة للوهج.'],
            ['ASUS TUF Gaming A15 FA506NCR', 'laptops', 'ASUS', 46999, 48999, 'معالج AMD Ryzen 7 7435HS، بطاقة RTX 4050، ذاكرة 16GB DDR5، قرص 512GB SSD، شاشة 144Hz.'],
            ['HP Pavilion 15-eg3000', 'laptops', 'HP', 34999, 34999, 'معالج Intel Core i5-1335U، ذاكرة 16GB، قرص 512GB SSD، شاشة 15.6 بوصة FHD، كاميرا HD.'],
            ['HP Victus 15-fa1093ne', 'laptops', 'HP', 44999, 46999, 'معالج Intel Core i5-13420H، بطاقة RTX 4050، ذاكرة 16GB، قرص 512GB SSD، شاشة 144Hz.'],
            ['Dell Inspiron 15 3530', 'laptops', 'Dell', 29999, 31999, 'معالج Intel Core i5-1334U، ذاكرة 16GB، قرص 512GB SSD، شاشة 15.6 بوصة FHD، لوحة أرقام.'],
            ['Dell G15 5530', 'laptops', 'Dell', 57999, 59999, 'معالج Intel Core i7-13650HX، بطاقة RTX 4060، ذاكرة 16GB DDR5، قرص 1TB SSD، شاشة 165Hz.'],
            ['Acer Aspire 5 A515-58M', 'laptops', 'Acer', 32999, 32999, 'معالج Intel Core i5-1335U، ذاكرة 16GB، قرص 512GB SSD، شاشة IPS مقاس 15.6 بوصة FHD.'],
            ['Acer Nitro V 15 ANV15-51', 'laptops', 'Acer', 48999, 50999, 'معالج Intel Core i7-13620H، بطاقة RTX 4050، ذاكرة 16GB DDR5، قرص 512GB SSD، شاشة 144Hz.'],
            ['MSI Thin 15 B13VE', 'laptops', 'MSI', 45999, 47999, 'معالج Intel Core i7-13620H، بطاقة RTX 4050، ذاكرة 16GB، قرص 512GB SSD، شاشة 144Hz.'],
            ['Apple MacBook Air 13-inch M3 16GB/512GB', 'laptops', 'Apple', 69999, 72999, 'شريحة Apple M3 بثمانية أنوية CPU، ذاكرة موحدة 16GB، تخزين 512GB، شاشة Liquid Retina مقاس 13.6 بوصة.'],
            ['Apple MacBook Air 15-inch M3 16GB/512GB', 'laptops', 'Apple', 79999, 79999, 'شريحة Apple M3، ذاكرة موحدة 16GB، تخزين 512GB، شاشة Liquid Retina مقاس 15.3 بوصة، كاميرا 1080p.'],
            ['Huawei MateBook D 16 2024', 'laptops', 'Huawei', 36999, 38999, 'معالج Intel Core i5-12450H، ذاكرة 16GB، قرص 512GB SSD، شاشة 16 بوصة FHD+، هيكل معدني.'],

            ['Samsung Galaxy A26 5G 8GB/256GB', 'phones', 'Samsung', 13999, 14999, 'شاشة Super AMOLED مقاس 6.7 بوصة بتردد 120Hz، كاميرا رئيسية 50MP مع OIS، بطارية 5000mAh، مقاومة IP67.'],
            ['Samsung Galaxy A36 5G 8GB/256GB', 'phones', 'Samsung', 18999, 19999, 'شاشة Super AMOLED مقاس 6.7 بوصة، معالج Snapdragon 6 Gen 3، كاميرا 50MP مع OIS، شحن 45W.'],
            ['Samsung Galaxy A56 5G 8GB/256GB', 'phones', 'Samsung', 23999, 24999, 'معالج Exynos 1580، شاشة Super AMOLED 120Hz، كاميرا رئيسية 50MP مع OIS، مقاومة ماء وغبار IP67.'],
            ['Samsung Galaxy S24 FE 8GB/256GB', 'phones', 'Samsung', 36999, 38999, 'معالج Exynos 2400e، شاشة Dynamic AMOLED 2X 120Hz، كاميرا 50MP مع تقريب بصري 3x، مقاومة IP68.'],
            ['Samsung Galaxy S25 12GB/256GB', 'phones', 'Samsung', 52999, 54999, 'معالج Snapdragon 8 Elite for Galaxy، شاشة Dynamic AMOLED 2X مقاس 6.2 بوصة، كاميرا 50MP، تخزين 256GB.'],
            ['Apple iPhone 16e 128GB', 'phones', 'Apple', 42999, 44999, 'شريحة A18، شاشة Super Retina XDR OLED مقاس 6.1 بوصة، كاميرا Fusion بدقة 48MP، منفذ USB-C.'],
            ['Apple iPhone 16 Plus 128GB', 'phones', 'Apple', 59999, 61999, 'شريحة A18، شاشة Super Retina XDR مقاس 6.7 بوصة، كاميرا Fusion مزدوجة 48MP، بطارية طويلة العمر.'],
            ['Xiaomi Redmi Note 14 8GB/256GB', 'phones', 'Xiaomi', 10999, 11999, 'شاشة AMOLED مقاس 6.67 بوصة بتردد 120Hz، كاميرا 108MP، بطارية 5500mAh، شحن سريع 33W.'],
            ['Xiaomi Redmi Note 14 Pro 5G 12GB/512GB', 'phones', 'Xiaomi', 19999, 20999, 'شاشة AMOLED 1.5K بتردد 120Hz، معالج Dimensity 7300-Ultra، كاميرا 200MP مع OIS، مقاومة IP68.'],
            ['POCO X7 Pro 12GB/512GB', 'phones', 'Xiaomi', 24999, 25999, 'معالج Dimensity 8400-Ultra، شاشة AMOLED 1.5K 120Hz، بطارية 6000mAh، شحن سريع 90W.'],
            ['Xiaomi Redmi 14C 8GB/256GB', 'phones', 'Xiaomi', 7499, 7999, 'شاشة 6.88 بوصة بتردد 120Hz، معالج Helio G81-Ultra، كاميرا 50MP، بطارية 5160mAh، تخزين 256GB.'],
            ['HONOR X9c 12GB/256GB', 'phones', 'HONOR', 21999, 22999, 'شاشة AMOLED منحنية 6.78 بوصة، كاميرا 108MP مع OIS، بطارية 6600mAh، مقاومة للصدمات والماء.'],
            ['OPPO Reno13 F 5G 12GB/256GB', 'phones', 'OPPO', 23999, 24999, 'شاشة AMOLED 120Hz، معالج Snapdragon 6 Gen 1، كاميرا 50MP مع OIS، بطارية 5800mAh وشحن 45W.'],
            ['OPPO A5 Pro 8GB/256GB', 'phones', 'OPPO', 11999, 12999, 'شاشة LCD مقاس 6.67 بوصة، معالج Dimensity 6300، كاميرا 50MP، بطارية 5800mAh، مقاومة IP69.'],
            ['Infinix Note 50 Pro 12GB/256GB', 'phones', 'Infinix', 14999, 15999, 'شاشة AMOLED 144Hz، معالج Helio G100 Ultimate، كاميرا 50MP مع OIS، شحن سلكي 90W ولاسلكي 30W.'],

            ['Dell 24 Plus P2425H', 'monitors', 'Dell', 9999, 10999, 'شاشة IPS مقاس 23.8 بوصة بدقة FHD وتردد 100Hz، تغطية sRGB بنسبة 99%، حامل قابل للتعديل ومنافذ DisplayPort وHDMI.'],
            ['LG UltraGear 27GS60F-B', 'monitors', 'LG', 13999, 14999, 'شاشة IPS للألعاب مقاس 27 بوصة FHD بتردد 180Hz، زمن استجابة 1ms، دعم AMD FreeSync وNVIDIA G-SYNC Compatible.'],
            ['Samsung Odyssey G5 27-inch G55C', 'monitors', 'Samsung', 16999, 17999, 'شاشة VA منحنية QHD مقاس 27 بوصة بتردد 165Hz، زمن استجابة 1ms، دعم HDR10 وAMD FreeSync.'],
            ['ASUS TUF Gaming VG249Q3A', 'monitors', 'ASUS', 11999, 12999, 'شاشة Fast IPS مقاس 23.8 بوصة FHD بتردد 180Hz، استجابة 1ms، تقنيتا ELMB وFreeSync Premium.'],
            ['MSI G274F 27-inch', 'monitors', 'MSI', 14999, 15999, 'شاشة Rapid IPS مقاس 27 بوصة FHD بتردد 180Hz، استجابة 1ms، تغطية ألوان واسعة وAdaptive-Sync.'],
            ['AOC 24G4E 23.8-inch', 'monitors', 'AOC', 10499, 10999, 'شاشة Fast IPS للألعاب بدقة FHD وتردد 180Hz، زمن استجابة 1ms، دعم Adaptive-Sync ومنافذ HDMI وDisplayPort.'],
            ['BenQ GW2790 27-inch', 'monitors', 'BenQ', 8999, 9499, 'شاشة IPS مقاس 27 بوصة FHD بتردد 100Hz، تقنيات Eye-Care وBrightness Intelligence، سماعتان مدمجتان.'],
            ['LG UltraFine 27UP850-W', 'monitors', 'LG', 23999, 24999, 'شاشة IPS مقاس 27 بوصة بدقة 4K UHD، تغطية DCI-P3 بنسبة 95%، دعم HDR400 وUSB-C مع توصيل طاقة.'],
            ['Samsung ViewFinity S6 32-inch S32D600', 'monitors', 'Samsung', 21999, 22999, 'شاشة IPS مقاس 32 بوصة بدقة QHD، تردد 100Hz، دعم HDR10 وUSB-C، حامل مريح قابل لضبط الارتفاع.'],
            ['Dell UltraSharp U2723QE', 'monitors', 'Dell', 35999, 36999, 'شاشة IPS Black مقاس 27 بوصة بدقة 4K، تغطية DCI-P3 بنسبة 98%، موزع USB-C ومنافذ متعددة.'],
            ['Philips 24E1N1100A 23.8-inch', 'monitors', 'Philips', 7499, 7999, 'شاشة IPS مقاس 23.8 بوصة FHD بتردد 100Hz، تقنية LowBlue، سماعات مدمجة ومنافذ HDMI وVGA.'],
            ['Xiaomi Monitor A27i', 'monitors', 'Xiaomi', 7999, 8499, 'شاشة IPS مقاس 27 بوصة FHD بتردد 100Hz، تغطية sRGB بنسبة 99%، تصميم نحيف ومنافذ HDMI وDisplayPort.'],
            ['Lenovo Legion R27q-30', 'monitors', 'Lenovo', 19999, 20999, 'شاشة IPS للألعاب مقاس 27 بوصة QHD بتردد 180Hz، زمن استجابة 0.5ms، دعم AMD FreeSync Premium.'],
            ['ASUS ProArt PA278QV', 'monitors', 'ASUS', 22999, 23999, 'شاشة IPS احترافية مقاس 27 بوصة بدقة QHD، تغطية sRGB بنسبة 100%، معايرة ألوان وتقنيات ProArt Preset.'],
            ['LG MyView Smart Monitor 27SR50F-W', 'monitors', 'LG', 14999, 15999, 'شاشة IPS ذكية مقاس 27 بوصة FHD، نظام webOS، اتصال Wi-Fi وBluetooth، دعم AirPlay 2 وMiracast.'],

            ['Sony WH-1000XM5 Wireless Headphones', 'audio', 'Sony', 17999, 18999, 'سماعة رأس لاسلكية بإلغاء ضوضاء نشط، مشغلات 30mm، اتصال Bluetooth متعدد النقاط، تشغيل يصل إلى 30 ساعة.'],
            ['Sony WH-1000XM4 Wireless Headphones', 'audio', 'Sony', 14999, 15999, 'إلغاء ضوضاء نشط مع معالج QN1، اتصال Bluetooth، ميزة Speak-to-Chat، بطارية تصل إلى 30 ساعة.'],
            ['JBL Tune 770NC', 'audio', 'JBL', 5999, 6499, 'سماعة رأس فوق الأذن بإلغاء ضوضاء تكيفي، صوت JBL Pure Bass، Bluetooth 5.3، تشغيل يصل إلى 70 ساعة.'],
            ['JBL Flip 6 Portable Speaker', 'audio', 'JBL', 5499, 5999, 'مكبر صوت محمول مقاوم للماء والغبار بمعيار IP67، صوت ثنائي الاتجاه، Bluetooth 5.1، تشغيل حتى 12 ساعة.'],
            ['JBL Charge 5 Portable Speaker', 'audio', 'JBL', 7999, 8499, 'مكبر صوت محمول بمعيار IP67، بطارية تشغيل حتى 20 ساعة، منفذ شحن USB، اتصال JBL PartyBoost.'],
            ['Anker Soundcore Life Q30', 'audio', 'Anker', 4299, 4599, 'سماعة رأس بإلغاء ضوضاء هجين متعدد الأوضاع، صوت عالي الدقة، اتصال مزدوج، تشغيل يصل إلى 40 ساعة.'],
            ['Soundcore Liberty 4 NC', 'audio', 'Anker', 4999, 5499, 'سماعات أذن لاسلكية بإلغاء ضوضاء تكيفي، دعم LDAC، ستة ميكروفونات، علبة شحن وتشغيل إجمالي حتى 50 ساعة.'],
            ['Samsung Galaxy Buds FE', 'audio', 'Samsung', 3999, 4299, 'سماعات أذن لاسلكية بإلغاء ضوضاء نشط، وضع صوت محيط، مقاومة IPX2، تكامل مع أجهزة Galaxy.'],
            ['Samsung Galaxy Buds3', 'audio', 'Samsung', 6999, 7499, 'سماعات أذن مفتوحة بتصميم Blade، صوت 360، إلغاء ضوضاء نشط، اتصال Bluetooth ومقاومة IP57.'],
            ['Sony WF-C700N', 'audio', 'Sony', 5499, 5999, 'سماعات أذن صغيرة بإلغاء ضوضاء نشط، صوت DSEE، اتصال متعدد النقاط، مقاومة رذاذ IPX4.'],
            ['JBL Wave Buds 2', 'audio', 'JBL', 2499, 2799, 'سماعات أذن True Wireless بصوت JBL Pure Bass، إلغاء ضوضاء نشط، مقاومة IP54، تشغيل حتى 40 ساعة.'],
            ['Sony SRS-XB100', 'audio', 'Sony', 2499, 2699, 'مكبر صوت Bluetooth صغير بصوت EXTRA BASS، مقاومة للماء والغبار IP67، ميكروفون للمكالمات وبطارية 16 ساعة.'],
            ['Bose QuietComfort Ultra Headphones', 'audio', 'Bose', 24999, 25999, 'سماعة رأس بإلغاء ضوضاء من الفئة الممتازة، صوت غامر، أوضاع Quiet وAware، اتصال Bluetooth وبطارية 24 ساعة.'],
            ['JBL PartyBox Encore Essential 2', 'audio', 'JBL', 14999, 15999, 'مكبر صوت للحفلات بقدرة 100W، إضاءة متزامنة مع الموسيقى، مقاومة IPX4، اتصال Bluetooth ومدخل ميكروفون.'],
            ['Soundcore Motion+ Bluetooth Speaker', 'audio', 'Anker', 4499, 4899, 'مكبر صوت محمول عالي الدقة بقدرة 30W، دعم aptX، مقاومة IPX7، بطارية تشغيل تصل إلى 12 ساعة.'],

            ['Sony PlayStation 5 Slim Disc Edition', 'gaming', 'Sony', 28999, 29999, 'وحدة ألعاب PlayStation 5 بتصميم Slim ومحرك أقراص، تخزين SSD بسعة 1TB، دعم 4K وHDR ووحدة DualSense.'],
            ['Sony PlayStation 5 Slim Digital Edition', 'gaming', 'Sony', 25999, 26999, 'وحدة ألعاب رقمية بتصميم Slim، تخزين SSD بسعة 1TB، تشغيل ألعاب حتى 4K، وحدة تحكم DualSense مرفقة.'],
            ['Microsoft Xbox Series S 1TB', 'gaming', 'Microsoft', 21999, 22999, 'وحدة ألعاب رقمية بتخزين SSD بسعة 1TB، أداء يصل إلى 120 إطاراً في الثانية، دعم Quick Resume وXbox Game Pass.'],
            ['Microsoft Xbox Series X 1TB', 'gaming', 'Microsoft', 34999, 35999, 'وحدة ألعاب بدقة 4K أصلية، معالج رسومي 12 تيرافلوب، تخزين SSD بسعة 1TB، محرك أقراص Blu-ray.'],
            ['Nintendo Switch OLED Model', 'gaming', 'Nintendo', 18999, 19999, 'جهاز ألعاب محمول بشاشة OLED مقاس 7 بوصات، ذاكرة داخلية 64GB، حامل عريض قابل للتعديل وقاعدة توصيل.'],
            ['Nintendo Switch Lite', 'gaming', 'Nintendo', 11999, 12999, 'جهاز ألعاب محمول خفيف بشاشة 5.5 بوصة، تصميم موحد للألعاب المحمولة، بطارية تصل إلى 7 ساعات.'],
            ['Valve Steam Deck OLED 512GB', 'gaming', 'Valve', 36999, 37999, 'حاسوب ألعاب محمول بشاشة OLED HDR مقاس 7.4 بوصة وتردد 90Hz، تخزين NVMe بسعة 512GB، اتصال Wi-Fi 6E.'],
            ['ASUS ROG Ally Z1 Extreme 512GB', 'gaming', 'ASUS', 39999, 41999, 'جهاز ألعاب محمول بمعالج Ryzen Z1 Extreme، شاشة FHD بتردد 120Hz، ذاكرة 16GB LPDDR5، تخزين 512GB SSD.'],
            ['Sony DualSense Edge Wireless Controller', 'gaming', 'Sony', 11999, 12499, 'وحدة تحكم لاسلكية قابلة للتخصيص لمنصة PS5، أزرار خلفية قابلة للتبديل، ملفات تحكم وأغطية عصا متعددة.'],
            ['Sony DualSense Wireless Controller', 'gaming', 'Sony', 3999, 4299, 'وحدة تحكم PS5 لاسلكية بخصائص ردود الفعل اللمسية والمحفزات التكيفية، ميكروفون مدمج ومنفذ USB-C.'],
            ['Xbox Wireless Controller Carbon Black', 'gaming', 'Microsoft', 3499, 3799, 'وحدة تحكم لاسلكية متوافقة مع Xbox وWindows، زر مشاركة مخصص، اتصال Bluetooth ومقبس سماعة 3.5mm.'],
            ['Logitech G29 Driving Force', 'gaming', 'Logitech', 17999, 18999, 'عجلة قيادة للألعاب مع ردود فعل Force Feedback ثنائية المحرك، دواسات أرضية، متوافقة مع PS5 وPS4 وPC.'],
            ['Logitech G923 TRUEFORCE', 'gaming', 'Logitech', 22999, 23999, 'عجلة قيادة بمحرك TRUEFORCE عالي الدقة، دواسات متدرجة، متوافقة مع PlayStation وPC.'],
            ['Logitech G502 HERO Gaming Mouse', 'gaming', 'Logitech', 2499, 2699, 'فأرة ألعاب بمستشعر HERO بدقة تصل إلى 25600 DPI، أحد عشر زراً قابلاً للبرمجة وأوزان قابلة للتعديل.'],
            ['Razer Basilisk V3', 'gaming', 'Razer', 3499, 3799, 'فأرة ألعاب سلكية بمستشعر Focus+ بدقة 26000 DPI، أحد عشر زراً قابلاً للبرمجة وإضاءة Chroma RGB.'],

            ['Canon EOS R50 with RF-S 18-45mm Lens', 'cameras', 'Canon', 42999, 44999, 'كاميرا Mirrorless بمستشعر APS-C بدقة 24.2MP، تسجيل فيديو 4K، تركيز Dual Pixel CMOS AF II وعدسة 18-45mm.'],
            ['Canon EOS R10 with RF-S 18-45mm Lens', 'cameras', 'Canon', 54999, 56999, 'كاميرا APS-C بدقة 24.2MP، تصوير متتابع حتى 15 إطاراً في الثانية، فيديو 4K وعدسة RF-S 18-45mm.'],
            ['Sony Alpha a6400 with 16-50mm Lens', 'cameras', 'Sony', 44999, 46999, 'كاميرا Mirrorless بمستشعر APS-C بدقة 24.2MP، تركيز تلقائي سريع، فيديو 4K وعدسة Power Zoom 16-50mm.'],
            ['Sony ZV-E10 with 16-50mm Lens', 'cameras', 'Sony', 39999, 41999, 'كاميرا مخصصة لصناع المحتوى بمستشعر APS-C بدقة 24.2MP، شاشة متحركة، ميكروفون اتجاهي وفيديو 4K.'],
            ['Nikon Z50 II Body', 'cameras', 'Nikon', 59999, 61999, 'كاميرا Mirrorless بمستشعر DX بدقة 20.9MP، معالج EXPEED 7، تركيز ذكي متعدد الأهداف وفيديو 4K UHD.'],
            ['Fujifilm X-S20 Body', 'cameras', 'Fujifilm', 74999, 77999, 'كاميرا APS-C بدقة 26.1MP، تثبيت صورة خماسي المحاور، تسجيل 6.2K و4K، بطارية عالية السعة.'],
            ['Canon PowerShot V10 Vlogging Camera', 'cameras', 'Canon', 21999, 22999, 'كاميرا صغيرة لصناع المحتوى بمستشعر 1 بوصة، فيديو 4K، شاشة قابلة للإمالة، حامل مدمج وميكروفون ستيريو.'],
            ['GoPro HERO13 Black', 'cameras', 'GoPro', 24999, 25999, 'كاميرا حركة مقاومة للماء، فيديو 5.3K60، تثبيت HyperSmooth 6.0، بطارية Enduro ودعم عدسات HB-Series.'],
            ['DJI Osmo Pocket 3 Creator Combo', 'cameras', 'DJI', 32999, 33999, 'كاميرا محمولة بمستشعر CMOS مقاس 1 بوصة، تصوير 4K120، مثبت ثلاثي المحاور، شاشة OLED دوارة وميكروفون لاسلكي.'],
            ['DJI Osmo Action 5 Pro Adventure Combo', 'cameras', 'DJI', 27999, 28999, 'كاميرا حركة بمستشعر 1/1.3 بوصة، تصوير 4K120، شاشتان OLED، مقاومة للماء حتى 20 متراً وبطاريتان.'],
            ['Canon RF-S 18-45mm F4.5-6.3 IS STM', 'cameras', 'Canon', 9999, 10499, 'عدسة زوم خفيفة لكاميرات Canon RF-S، نطاق بؤري 18-45mm، تثبيت بصري للصورة ومحرك تركيز STM هادئ.'],
            ['Sony FE 50mm F1.8', 'cameras', 'Sony', 12999, 13499, 'عدسة ثابتة لكاميرات Sony E كاملة الإطار، فتحة F1.8، محرك تركيز خطي وتصميم مدمج لصور البورتريه.'],
            ['Sigma 18-50mm F2.8 DC DN Contemporary', 'cameras', 'Sigma', 27999, 28999, 'عدسة زوم APS-C بفتحة ثابتة F2.8، متاحة بتركيب Sony E، تركيز تلقائي هادئ وبنية مدمجة.'],
            ['SanDisk Extreme PRO SDXC UHS-I 128GB', 'cameras', 'SanDisk', 1799, 1999, 'بطاقة ذاكرة SDXC بسعة 128GB، سرعة قراءة تصل إلى 200MB/s، مناسبة لتسجيل فيديو 4K UHD.'],
            ['Godox TT685 II TTL Speedlite for Sony', 'cameras', 'Godox', 7999, 8499, 'فلاش TTL لكاميرات Sony، رقم دليل GN60، اتصال لاسلكي 2.4GHz، رأس قابل للتدوير ودعم مزامنة HSS.'],

            ['Amazon Echo Dot 5th Gen', 'smarthome', 'Amazon', 3999, 4299, 'مكبر صوت ذكي مع Alexa، تحكم صوتي بالأجهزة المتوافقة، مستشعر حرارة مدمج واتصال Wi-Fi وBluetooth.'],
            ['Amazon Echo Show 8 3rd Gen', 'smarthome', 'Amazon', 11999, 12499, 'شاشة ذكية مقاس 8 بوصات بدقة HD، Alexa مدمجة، كاميرا 13MP لمكالمات الفيديو ومحور تحكم للأجهزة المنزلية.'],
            ['Google Nest Hub 2nd Gen', 'smarthome', 'Google', 8999, 9499, 'شاشة ذكية مقاس 7 بوصات مع Google Assistant، تحكم صوتي بالمنزل، اتصال Wi-Fi وBluetooth وتصميم بلا كاميرا.'],
            ['Google Nest Mini 2nd Gen', 'smarthome', 'Google', 2999, 3299, 'مكبر صوت ذكي صغير مع Google Assistant، اتصال Wi-Fi وBluetooth، تحكم صوتي بالأجهزة المتوافقة.'],
            ['Xiaomi Smart Speaker IR Control', 'smarthome', 'Xiaomi', 2499, 2699, 'مكبر صوت ذكي مع مساعد Google، باعث أشعة تحت الحمراء للتحكم بالتلفاز والمكيف، اتصال Wi-Fi وBluetooth.'],
            ['TP-Link Tapo C220 Pan/Tilt Camera', 'smarthome', 'TP-Link', 2299, 2499, 'كاميرا مراقبة داخلية بدقة 2K QHD، دوران أفقي ورأسي، كشف الحركة والأشخاص، صوت ثنائي الاتجاه وتخزين microSD.'],
            ['TP-Link Tapo C210 Pan/Tilt Camera', 'smarthome', 'TP-Link', 1799, 1999, 'كاميرا مراقبة داخلية بدقة 3MP، تغطية بانورامية وميل، رؤية ليلية، تنبيهات حركة وصوت ثنائي الاتجاه.'],
            ['TP-Link Tapo C520WS Outdoor Camera', 'smarthome', 'TP-Link', 3999, 4299, 'كاميرا خارجية بدقة 2K QHD، دوران 360 درجة، رؤية ليلية ملونة، مقاومة للعوامل الجوية IP66 وكشف ذكي.'],
            ['TP-Link Tapo P110 Mini Smart Plug', 'smarthome', 'TP-Link', 1199, 1299, 'مقبس ذكي مع قياس استهلاك الطاقة، جدولة التشغيل، تحكم عبر التطبيق أو المساعد الصوتي، اتصال Wi-Fi.'],
            ['TP-Link Tapo P100 Mini Smart Plug', 'smarthome', 'TP-Link', 899, 999, 'مقبس ذكي صغير بجدولة ومؤقت، تحكم عن بعد عبر تطبيق Tapo، وضع الغياب، لا يحتاج إلى موزع إضافي.'],
            ['TP-Link Tapo L530E Smart Bulb', 'smarthome', 'TP-Link', 899, 999, 'مصباح LED ذكي متعدد الألوان بقاعدة E27، تعتيم وجدولة، تحكم عبر Wi-Fi وتطبيق Tapo.'],
            ['Philips Hue White and Color Ambiance Starter Kit', 'smarthome', 'Philips', 15999, 16999, 'طقم إضاءة ذكي يضم جسر Hue وثلاثة مصابيح ملونة، تحكم بالتطبيق، مشاهد ضوئية وتوافق مع المساعدات الصوتية.'],
            ['Aqara Hub M2', 'smarthome', 'Aqara', 4999, 5299, 'محور تحكم للمنزل الذكي يدعم Zigbee 3.0، الأشعة تحت الحمراء، Ethernet، وتوافق Apple Home وGoogle Home.'],
            ['Aqara Door and Window Sensor P2', 'smarthome', 'Aqara', 1999, 2199, 'مستشعر فتح وإغلاق بتقنية Thread وMatter، تنبيهات فورية، تصميم لاسلكي صغير وبطارية طويلة العمر.'],
            ['SwitchBot Bot Smart Switch', 'smarthome', 'SwitchBot', 2499, 2699, 'مشغل ذكي يضغط الأزرار والمفاتيح التقليدية، تحكم عبر Bluetooth، جداول تشغيل وتوافق مع SwitchBot Hub.'],

            ['Anker 333 USB-C to USB-C Cable 1.8m', 'cables', 'Anker', 699, 799, 'كابل USB-C إلى USB-C بطول 1.8 متر، شحن Power Delivery حتى 100W، غلاف مقوى للاستخدام اليومي.'],
            ['Anker 543 Bio-Based USB-C Cable 1.8m', 'cables', 'Anker', 899, 999, 'كابل USB-C إلى USB-C بقدرة شحن تصل إلى 100W، بطول 1.8 متر، غلاف متين بمواد نباتية جزئياً.'],
            ['Baseus Cafule USB-C to USB-C 2m', 'cables', 'Baseus', 399, 499, 'كابل USB-C بطول مترين، شحن سريع حتى 100W، موصلات مقواة ونقل بيانات للاستخدام مع الأجهزة المتوافقة.'],
            ['UGREEN USB-C 100W Cable 2m', 'cables', 'UGREEN', 549, 649, 'كابل USB-C إلى USB-C بطول مترين، يدعم Power Delivery حتى 100W، غلاف مجدول وموصلات مقاومة للانثناء.'],
            ['Anker 735 Nano II 65W Charger', 'cables', 'Anker', 2499, 2699, 'شاحن GaN بقدرة 65W وثلاثة منافذ، يشحن الحواسيب والهواتف المتوافقة، تصميم صغير مع حماية متعددة.'],
            ['UGREEN Nexode 65W GaN Charger', 'cables', 'UGREEN', 2199, 2399, 'شاحن GaN بقدرة 65W مع منفذي USB-C ومنفذ USB-A، توزيع ذكي للطاقة وحماية من الحرارة والتيار الزائد.'],
            ['Baseus GaN5 Pro 100W Charger', 'cables', 'Baseus', 2999, 3199, 'شاحن GaN بقدرة إجمالية 100W، ثلاثة منافذ USB-C وUSB-A، شاشة حالة صغيرة وحماية من زيادة التيار.'],
            ['Apple 20W USB-C Power Adapter', 'cables', 'Apple', 1699, 1799, 'محول طاقة USB-C بقدرة 20W، يدعم الشحن السريع لأجهزة iPhone وiPad المتوافقة، يباع دون كابل.'],
            ['Samsung 25W USB-C Power Adapter', 'cables', 'Samsung', 1399, 1499, 'محول طاقة USB-C بقدرة 25W مع Super Fast Charging، حماية من التيار والحرارة، يباع دون كابل.'],
            ['Belkin BoostCharge 3-in-1 USB-C Cable', 'cables', 'Belkin', 999, 1099, 'كابل شحن متعدد الأطراف USB-C وLightning وMicro-USB، طول 1.2 متر، مناسب لشحن أجهزة متعددة متوافقة.'],

            ['Lenovo Yoga Pro 9i Gen 9', 'laptops', 'Lenovo', 89999, 92999, 'معالج Intel Core Ultra 9، ذاكرة 32GB، تخزين 1TB SSD، شاشة Mini-LED مقاس 16 بوصة ودقة 3.2K.', '93405'],
            ['Lenovo ThinkPad X1 Carbon Gen 12', 'laptops', 'Lenovo', 99999, 102999, 'معالج Intel Core Ultra 7، ذاكرة 32GB، تخزين 1TB SSD، شاشة 14 بوصة WUXGA وهيكل خفيف من ألياف الكربون.', '30204603'],
            ['Dell XPS 13 9340', 'laptops', 'Dell', 84999, 87999, 'معالج Intel Core Ultra 7، ذاكرة 16GB، تخزين 512GB SSD، شاشة InfinityEdge مقاس 13.4 بوصة.', '21325155'],
            ['Dell Precision 5690', 'laptops', 'Dell', 139999, 144999, 'محطة عمل بمعالج Intel Core Ultra 7، ذاكرة 32GB، تخزين 1TB SSD، بطاقة NVIDIA RTX 1000 Ada وشاشة 16 بوصة.', '19935029'],
            ['ASUS ROG Zephyrus G16 GU605', 'laptops', 'ASUS', 124999, 129999, 'معالج Intel Core Ultra 9، بطاقة NVIDIA RTX 4070، ذاكرة 32GB، شاشة OLED مقاس 16 بوصة بتردد 240Hz.', '15977087'],
            ['ASUS Zenbook S 16 UM5606', 'laptops', 'ASUS', 79999, 82999, 'معالج AMD Ryzen AI 9، ذاكرة 32GB، تخزين 1TB SSD، شاشة OLED لمس 3K مقاس 16 بوصة.', '5412272'],
            ['HP Spectre x360 14-eu0000', 'laptops', 'HP', 89999, 92999, 'حاسوب قابل للتحويل بمعالج Intel Core Ultra 7، ذاكرة 16GB، تخزين 1TB SSD، شاشة OLED لمس 14 بوصة.', '3550482'],
            ['HP EliteBook 1040 G11', 'laptops', 'HP', 94999, 97999, 'حاسوب أعمال بمعالج Intel Core Ultra 7، ذاكرة 32GB، تخزين 1TB SSD، شاشة WUXGA مقاس 14 بوصة.', '8569471'],
            ['Acer Predator Helios Neo 16 PHN16-72', 'laptops', 'Acer', 69999, 72999, 'معالج Intel Core i7-14700HX، بطاقة NVIDIA RTX 4060، ذاكرة 16GB DDR5، شاشة WQXGA بتردد 165Hz.', '17115908'],
            ['MSI Stealth 16 AI Studio A1V', 'laptops', 'MSI', 119999, 124999, 'معالج Intel Core Ultra 9، بطاقة NVIDIA RTX 4070، ذاكرة 32GB، تخزين 1TB SSD وشاشة QHD+ بتردد 240Hz.', '11129922'],

            ['Google Pixel 9 Pro XL 256GB', 'phones', 'Google', 64999, 67999, 'شاشة LTPO OLED مقاس 6.8 بوصة بتردد 120Hz، كاميرا ثلاثية مع تقريب بصري، معالج Google Tensor G4.', '3945679'],
            ['Google Pixel 8a 128GB', 'phones', 'Google', 24999, 25999, 'شاشة Actua OLED مقاس 6.1 بوصة، معالج Google Tensor G3، كاميرا رئيسية 64MP وشحن لاسلكي.', '13844013'],
            ['OnePlus 13 16GB/512GB', 'phones', 'OnePlus', 59999, 62999, 'معالج Snapdragon 8 Elite، شاشة LTPO 4.1 AMOLED بدقة QHD+، كاميرا Hasselblad ثلاثية وبطارية 6000mAh.', '3945698'],
            ['OnePlus 12R 16GB/256GB', 'phones', 'OnePlus', 32999, 34999, 'معالج Snapdragon 8 Gen 2، شاشة LTPO AMOLED مقاس 6.78 بوصة، بطارية 5500mAh وشحن 100W.', '30639091'],
            ['Xiaomi 14T 12GB/512GB', 'phones', 'Xiaomi', 27999, 29999, 'معالج MediaTek Dimensity 8300-Ultra، شاشة AMOLED 144Hz، كاميرات Leica وبطارية 5000mAh.', '7989740'],
            ['Xiaomi 15 Ultra 16GB/512GB', 'phones', 'Xiaomi', 74999, 77999, 'معالج Snapdragon 8 Elite، شاشة LTPO AMOLED، نظام كاميرات Leica رباعي وبطارية 5410mAh.', '47261'],
            ['HONOR Magic7 Pro 12GB/512GB', 'phones', 'HONOR', 62999, 65999, 'معالج Snapdragon 8 Elite، شاشة LTPO OLED، كاميرا رئيسية 50MP وبطارية سيليكون-كربون 5850mAh.', '24181865'],
            ['HONOR 200 Pro 12GB/512GB', 'phones', 'HONOR', 38999, 40999, 'شاشة OLED رباعية الانحناء، معالج Snapdragon 8s Gen 3، كاميرا Portrait بدقة 50MP وشحن 100W.', '3850263'],
            ['OPPO Find X8 16GB/512GB', 'phones', 'OPPO', 52999, 54999, 'معالج MediaTek Dimensity 9400، شاشة AMOLED مقاس 6.59 بوصة، كاميرات Hasselblad ثلاثية ومقاومة IP68.', '3850561'],
            ['vivo X200 Pro 16GB/512GB', 'phones', 'vivo', 64999, 67999, 'معالج MediaTek Dimensity 9400، كاميرا ZEISS Telephoto بدقة 200MP، شاشة LTPO AMOLED وبطارية 6000mAh.', '4391643'],
            ['Motorola Edge 50 Ultra 16GB/1TB', 'phones', 'Motorola', 49999, 52999, 'معالج Snapdragon 8s Gen 3، شاشة pOLED بتردد 144Hz، كاميرا رئيسية 50MP وشحن TurboPower بقدرة 125W.', '21854468'],
            ['Motorola Razr 50 Ultra 12GB/512GB', 'phones', 'Motorola', 55999, 57999, 'هاتف قابل للطي بشاشة داخلية pOLED مقاس 6.9 بوصة وخارجية 4 بوصات، معالج Snapdragon 8s Gen 3.', '40261617'],
            ['Nothing Phone (2a) Plus 12GB/256GB', 'phones', 'Nothing', 21999, 22999, 'معالج MediaTek Dimensity 7350 Pro، شاشة AMOLED مقاس 6.7 بوصة بتردد 120Hz، واجهة Glyph وكاميرا مزدوجة 50MP.', '6901037'],
            ['realme GT 6 16GB/512GB', 'phones', 'realme', 36999, 38999, 'معالج Snapdragon 8s Gen 3، شاشة LTPO AMOLED بتردد 120Hz، كاميرا Sony LYT-808 وبطارية 5500mAh.', '32171277'],
            ['Sony Xperia 1 VI 12GB/256GB', 'phones', 'Sony', 69999, 72999, 'شاشة OLED مقاس 6.5 بوصة بتردد 120Hz، كاميرا ZEISS ثلاثية، منفذ سماعة 3.5mm ومقاومة IP65/IP68.', '14486282'],

            ['ViewSonic VX2728J-2K 27-inch', 'monitors', 'ViewSonic', 17999, 18999, 'شاشة IPS للألعاب بدقة QHD وتردد 180Hz، زمن استجابة 1ms، دعم AMD FreeSync Premium ومنافذ DisplayPort وHDMI.', '39694504'],
            ['Gigabyte M27Q 27-inch', 'monitors', 'Gigabyte', 19999, 20999, 'شاشة SS IPS بدقة QHD وتردد 170Hz، استجابة 0.5ms، موزع KVM ودعم HDR وتقنية Adaptive-Sync.', '8102680'],
            ['Acer Nitro XV272U V3 27-inch', 'monitors', 'Acer', 18999, 19999, 'شاشة IPS للألعاب بدقة QHD وتردد 180Hz، زمن استجابة 0.5ms، دعم AMD FreeSync Premium وتقنية HDR.', '326518'],
            ['ASUS ProArt PA32UCX-PK 32-inch', 'monitors', 'ASUS', 119999, 124999, 'شاشة احترافية Mini LED بدقة 4K HDR، تغطية ألوان واسعة، معايرة ألوان مدمجة ومنافذ Thunderbolt 3.', '8100067'],
            ['Samsung Smart Monitor M8 32-inch M80D', 'monitors', 'Samsung', 29999, 30999, 'شاشة ذكية 4K UHD مقاس 32 بوصة، نظام Tizen، كاميرا SlimFit، اتصال Wi-Fi وUSB-C مع طاقة 65W.', '31145466'],
            ['Dell UltraSharp U3223QE 32-inch', 'monitors', 'Dell', 69999, 72999, 'شاشة IPS Black بدقة 4K UHD، تغطية DCI-P3 بنسبة 98%، موزع USB-C بقدرة 90W وحامل قابل للتعديل.', '1034650'],
            ['BenQ MOBIUZ EX2710Q 27-inch', 'monitors', 'BenQ', 24999, 25999, 'شاشة IPS للألعاب بدقة QHD وتردد 165Hz، صوت treVolo مدمج، HDRi ودعم FreeSync Premium.', '5202925'],
            ['AOC Q27G3XMN 27-inch', 'monitors', 'AOC', 22999, 23999, 'شاشة Mini LED بدقة QHD وتردد 180Hz، تعتيم محلي، HDR1000، زمن استجابة 1ms ودعم Adaptive-Sync.', '4740529'],
            ['Lenovo ThinkVision P27u-20 27-inch', 'monitors', 'Lenovo', 49999, 51999, 'شاشة IPS احترافية بدقة 4K UHD، تغطية ألوان دقيقة، منفذ Thunderbolt 4 وموزع USB مدمج.', '4383380'],
            ['MSI MAG 274UPF 27-inch', 'monitors', 'MSI', 39999, 41999, 'شاشة Rapid IPS بدقة 4K UHD وتردد 144Hz، استجابة 1ms، منافذ HDMI 2.1 وUSB-C ودعم Adaptive-Sync.', '26150617'],

            ['Bose QuietComfort Headphones', 'audio', 'Bose', 18999, 19999, 'سماعة رأس لاسلكية بإلغاء ضوضاء قابل للتعديل، أوضاع Quiet وAware، اتصال Bluetooth وبطارية تشغيل حتى 24 ساعة.', '210927'],
            ['Sennheiser Momentum 4 Wireless', 'audio', 'Sennheiser', 19999, 20999, 'سماعة رأس لاسلكية بصوت عالي الدقة، إلغاء ضوضاء تكيفي، اتصال Bluetooth وبطارية تشغيل تصل إلى 60 ساعة.', '7772548'],
            ['Beats Studio Pro Wireless', 'audio', 'Beats', 16999, 17999, 'سماعة رأس بإلغاء ضوضاء نشط، صوت مكاني، اتصال USB-C وBluetooth وبطارية تصل إلى 40 ساعة.', '5650531'],
            ['Bose SoundLink Flex Portable Speaker', 'audio', 'Bose', 8999, 9499, 'مكبر صوت محمول مقاوم للماء والغبار بمعيار IP67، تقنية PositionIQ، اتصال Bluetooth وتشغيل يصل إلى 12 ساعة.', '3081173'],
            ['Marshall Emberton II', 'audio', 'Marshall', 9999, 10499, 'مكبر صوت Bluetooth محمول بتصميم Marshall، مقاوم للماء بمعيار IP67، صوت 360 درجة وتشغيل يتجاوز 30 ساعة.', '8356854'],
            ['Marshall Acton III Bluetooth Speaker', 'audio', 'Marshall', 17999, 18999, 'مكبر صوت منزلي بتصميم كلاسيكي، اتصال Bluetooth 5.2، عناصر تحكم تناظرية وصوت ستيريو قوي.', '5269699'],
            ['Shure AONIC 50 Gen 2', 'audio', 'Shure', 22999, 23999, 'سماعة رأس لاسلكية بصوت مكاني وإلغاء ضوضاء قابل للتخصيص، دعم aptX Adaptive وبطارية تصل إلى 45 ساعة.', '8866731'],
            ['Jabra Elite 10 Gen 2', 'audio', 'Jabra', 11999, 12499, 'سماعات أذن لاسلكية بصوت Dolby Atmos، إلغاء ضوضاء نشط، اتصال متعدد النقاط ومقاومة IP57.', '11599421'],
            ['Jabra Elite 8 Active Gen 2', 'audio', 'Jabra', 9999, 10499, 'سماعات أذن رياضية بتصنيف متانة IP68، إلغاء ضوضاء تكيفي، اتصال Bluetooth متعدد النقاط وعلبة شحن متينة.', '8721956'],
            ['Nothing Ear (a)', 'audio', 'Nothing', 5499, 5999, 'سماعات أذن لاسلكية بإلغاء ضوضاء نشط حتى 45dB، دعم LDAC، ثلاثة ميكروفونات وعلبة شحن شفافة.', '33797659'],
            ['Soundcore Space One Pro', 'audio', 'Anker', 9999, 10499, 'سماعة رأس قابلة للطي بإلغاء ضوضاء تكيفي، صوت عالي الدقة، اتصال متعدد النقاط وبطارية تصل إلى 60 ساعة.', '586416'],
            ['Bowers & Wilkins Px7 S2e', 'audio', 'Bowers & Wilkins', 23999, 24999, 'سماعة رأس لاسلكية بمشغلات 40mm، إلغاء ضوضاء نشط، دعم aptX Adaptive وبطارية حتى 30 ساعة.', '128611'],

            ['Sony PlayStation Portal Remote Player', 'gaming', 'Sony', 11999, 12499, 'مشغل ألعاب عن بُعد بشاشة LCD مقاس 8 بوصات بدقة 1080p وتردد 60Hz، أزرار DualSense واتصال Wi-Fi.', '7862390'],
            ['Meta Quest 3 512GB', 'gaming', 'Meta', 34999, 36999, 'نظارة واقع افتراضي ومختلط بدقة 2064×2208 لكل عين، معالج Snapdragon XR2 Gen 2، تخزين 512GB.', '4511372'],
            ['Meta Quest 3S 128GB', 'gaming', 'Meta', 19999, 20999, 'نظارة واقع مختلط بمعالج Snapdragon XR2 Gen 2، تتبع كامل للحركة، ذاكرة 128GB ووحدتا تحكم Touch Plus.', '9409819'],
            ['Razer Kishi Ultra Mobile Controller', 'gaming', 'Razer', 7999, 8499, 'وحدة تحكم محمولة قابلة للتمدد لهواتف Android وiPhone USB-C، أزرار قابلة للبرمجة ودعم Razer Nexus.', '7862350'],
            ['8BitDo Ultimate 2.4G Wireless Controller', 'gaming', '8BitDo', 2999, 3299, 'وحدة تحكم لاسلكية بعصا تحكم Hall Effect، قاعدة شحن، اتصال 2.4GHz وBluetooth وتوافق مع الحاسوب.', '28978366'],
            ['Thrustmaster T248 Racing Wheel', 'gaming', 'Thrustmaster', 21999, 22999, 'عجلة قيادة هجينة للألعاب مع شاشة تفاعلية، دواسات مغناطيسية وردود فعل Force Feedback، متوافقة مع PlayStation وPC.', '18966445'],
            ['Corsair K70 RGB PRO Mechanical Keyboard', 'gaming', 'Corsair', 8999, 9499, 'لوحة مفاتيح ميكانيكية كاملة الحجم بمفاتيح Cherry MX، إضاءة RGB لكل مفتاح ومعدل استجابة يصل إلى 8000Hz.', '7887636'],
            ['SteelSeries Apex Pro TKL Wireless', 'gaming', 'SteelSeries', 16999, 17999, 'لوحة مفاتيح ألعاب لاسلكية بمفاتيح OmniPoint قابلة لضبط الحساسية، شاشة OLED وإضاءة RGB.', '8885021'],
            ['Razer BlackWidow V4 Pro', 'gaming', 'Razer', 12999, 13499, 'لوحة مفاتيح ميكانيكية كاملة بمفاتيح Razer Green، قرص تحكم متعدد الوظائف، إضاءة Chroma RGB ومسند معصم.', '7862493'],
            ['Logitech G Pro X Superlight 2', 'gaming', 'Logitech', 7999, 8499, 'فأرة ألعاب لاسلكية بوزن 60 غراماً، مستشعر HERO 2 بدقة 32000 DPI، مفاتيح LIGHTFORCE واتصال LIGHTSPEED.', '9072379'],
            ['Razer BlackShark V2 Pro 2023', 'gaming', 'Razer', 9999, 10499, 'سماعة ألعاب لاسلكية بصوت THX Spatial Audio، ميكروفون HyperClear Super Wideband وبطارية حتى 70 ساعة.', '7858742'],
            ['Elgato Stream Deck MK.2', 'gaming', 'Elgato', 7999, 8499, 'لوحة تحكم للبث وصناعة المحتوى تضم 15 مفتاح LCD قابلاً للبرمجة، ملفات تعريف متعددة وتكامل مع تطبيقات البث.', '39046606'],

            ['Canon EOS R6 Mark II Body', 'cameras', 'Canon', 119999, 124999, 'كاميرا Mirrorless كاملة الإطار بدقة 24.2MP، تصوير متتابع حتى 40 إطاراً في الثانية، تثبيت خماسي المحاور وفيديو 4K60.', '16671406'],
            ['Sony Alpha 7 IV Body', 'cameras', 'Sony', 139999, 144999, 'كاميرا كاملة الإطار بدقة 33MP، معالج BIONZ XR، تركيز Real-time Eye AF وتسجيل فيديو 4K60.', '9044090'],
            ['Nikon Z fc with 16-50mm Lens', 'cameras', 'Nikon', 49999, 51999, 'كاميرا Mirrorless بتصميم كلاسيكي ومستشعر DX بدقة 20.9MP، شاشة متغيرة الزاوية وفيديو 4K UHD.', '39629716'],
            ['Fujifilm X100VI', 'cameras', 'Fujifilm', 99999, 104999, 'كاميرا مدمجة بمستشعر APS-C X-Trans CMOS 5 HR بدقة 40.2MP، عدسة ثابتة 23mm وتثبيت صورة داخلي.', '23325537'],
            ['Panasonic Lumix S5II Body', 'cameras', 'Panasonic', 89999, 92999, 'كاميرا كاملة الإطار بدقة 24.2MP، تركيز Phase Hybrid AF، تثبيت صورة خماسي المحاور وفيديو 6K.', '35265842'],
            ['Nikon Z5 Body', 'cameras', 'Nikon', 69999, 72999, 'كاميرا Mirrorless كاملة الإطار بدقة 24.3MP، تثبيت صورة داخل الجسم، شريحتي SD وفيديو 4K UHD.', '3733981'],
            ['Canon EOS R7 Body', 'cameras', 'Canon', 79999, 82999, 'كاميرا APS-C بدقة 32.5MP، تثبيت داخلي، تصوير متتابع سريع وفيديو 4K60 مع تركيز Dual Pixel CMOS AF II.', '27658186'],
            ['Sony FE 24-70mm F2.8 GM II', 'cameras', 'Sony', 89999, 92999, 'عدسة زوم احترافية كاملة الإطار بفتحة ثابتة F2.8، محرك XD Linear رباعي وتصميم مقاوم للغبار والرطوبة.', '320617'],
            ['Sigma 24-70mm F2.8 DG DN II Art', 'cameras', 'Sigma', 59999, 62999, 'عدسة زوم كاملة الإطار بفتحة ثابتة F2.8، محرك HLA سريع، طلاء مقاوم للماء والزيوت وتركيب Sony E.', '32752599'],
            ['Tamron 28-75mm F2.8 Di III VXD G2', 'cameras', 'Tamron', 39999, 41999, 'عدسة زوم سريعة لكاميرات Sony E كاملة الإطار، فتحة F2.8، محرك VXD خطي وتركيز قريب محسّن.', '26873540'],
            ['Godox V1Pro-S Round Head Flash', 'cameras', 'Godox', 16999, 17999, 'فلاش كاميرا برأس دائري متوافق مع Sony، نظام لاسلكي 2.4GHz، بطارية قابلة للشحن ولمبة مساعدة قابلة للفصل.', '3856053'],
            ['DJI RS 4 Mini Gimbal Stabilizer', 'cameras', 'DJI', 24999, 25999, 'مثبت كاميرا محمول يدعم التتبع الذكي، قفل محاور آلي، اتصال Bluetooth وحمولة مناسبة للكاميرات الصغيرة.', '3945336'],

            ['Garmin Venu 3', 'audio', 'Garmin', 27999, 28999, 'ساعة ذكية بشاشة AMOLED، تتبع النوم والطاقة Body Battery، مكالمات Bluetooth، GPS وبطارية تصل إلى 14 يوماً.', '13007642'],
            ['Garmin Forerunner 265', 'audio', 'Garmin', 26999, 27999, 'ساعة جري بشاشة AMOLED، تقارير التدريب والاستعداد، GPS متعدد النطاقات وملفات رياضية متنوعة.', '9142237'],
            ['Garmin Fenix 7 Pro Solar', 'audio', 'Garmin', 49999, 51999, 'ساعة رياضية متينة بشحن شمسي، GPS متعدد النطاقات، خرائط مدمجة ومصباح LED وتتبع متقدم للأنشطة.', '19961773'],
            ['Amazfit Balance', 'audio', 'Amazfit', 12999, 13499, 'ساعة ذكية بشاشة AMOLED، GPS مزدوج النطاق، قياس الجاهزية البدنية وتتبع النوم وبطارية تدوم حتى 14 يوماً.', '14979022'],
            ['Huawei Watch GT 5 Pro 46mm', 'audio', 'Huawei', 22999, 23999, 'ساعة ذكية بهيكل من التيتانيوم، شاشة AMOLED، تتبع رياضي متقدم، GPS وبطارية طويلة العمر.', '6857197'],
            ['Withings ScanWatch Nova', 'audio', 'Withings', 29999, 30999, 'ساعة هجينة بشاشة OLED صغيرة، تخطيط قلب ECG، قياس الأكسجين وتتبع النوم مع بطارية تصل إلى 30 يوماً.', '31642725'],
            ['Xiaomi Watch 2 Pro LTE', 'audio', 'Xiaomi', 13999, 14999, 'ساعة Wear OS بشاشة AMOLED، اتصال LTE، خرائط Google وGoogle Wallet ومستشعرات صحية متعددة.', '30094119'],
            ['Fitbit Sense 2', 'audio', 'Fitbit', 14999, 15999, 'ساعة ذكية لمتابعة الإجهاد والنوم ومعدل القلب، GPS مدمج، إشعارات الهاتف وبطارية تدوم لأكثر من 6 أيام.', '19089175'],

            ['Eufy SoloCam S340', 'smarthome', 'Eufy', 11999, 12499, 'كاميرا مراقبة خارجية لاسلكية بدقة 3K، عدستان مع تقريب هجين، تتبع آلي ولوح شمسي للشحن.', '430208'],
            ['Reolink Argus 4 Pro', 'smarthome', 'Reolink', 14999, 15999, 'كاميرا مراقبة خارجية لاسلكية بدقة 4K ورؤية بانورامية 180 درجة، رؤية ليلية ملونة وتخزين محلي.', '36852946'],
            ['Google Nest Doorbell (Battery)', 'smarthome', 'Google', 9999, 10499, 'جرس باب ذكي يعمل بالبطارية، فيديو HDR، تنبيهات الأشخاص والطرود، اتصال Wi-Fi وتخزين أحداث سحابي.', '5966513'],
            ['Aqara Camera Hub G3', 'smarthome', 'Aqara', 8999, 9499, 'كاميرا داخلية بدقة 2K مع تحريك وتتبع ذكي، محور Zigbee، دعم HomeKit Secure Video وMatter.', '30546987'],
            ['TP-Link Deco BE65 Wi-Fi 7 Mesh', 'smarthome', 'TP-Link', 22999, 23999, 'نظام Mesh Wi-Fi 7 ثلاثي النطاق، منافذ 2.5GbE، تغطية منزلية واسعة وإدارة عبر تطبيق Deco.', '28254441'],
            ['ASUS RT-BE88U Wi-Fi 7 Router', 'smarthome', 'ASUS', 29999, 30999, 'راوتر Wi-Fi 7 ثنائي النطاق، منفذا 10GbE، حماية AiProtection وشبكة Mesh عبر AiMesh.', '9892617'],
            ['Philips Hue Bridge Pro', 'smarthome', 'Philips', 7999, 8499, 'محور إضاءة ذكي يربط مصابيح Hue، يدعم Matter، أتمتة متقدمة وتحكم محلي حتى عند انقطاع الإنترنت.', '8369215'],
            ['SwitchBot Lock Pro', 'smarthome', 'SwitchBot', 8999, 9499, 'قفل ذكي بتركيب دون استبدال القفل الحالي، فتح عبر التطبيق، دعم Matter باستخدام Hub وتسجيل أحداث الدخول.', '27574914'],
            ['Aqara Smart Lock U200', 'smarthome', 'Aqara', 13999, 14999, 'قفل ذكي يدعم Matter over Thread، فتح بالبصمة والرمز وNFC، توافق Apple Home ومفتاح احتياطي.', '30170004'],
            ['TP-Link Tapo C425 Solar Kit', 'smarthome', 'TP-Link', 8999, 9499, 'كاميرا مراقبة خارجية لاسلكية بدقة 2K، رؤية ليلية ملونة، تصنيف IP66 ولوح شمسي للشحن المستمر.', '22307556'],

            ['Anker Prime 240W USB-C Cable 1.8m', 'cables', 'Anker', 1299, 1399, 'كابل USB-C مجدول يدعم شحناً يصل إلى 240W، شاشة ذكية لعرض الطاقة وطول 1.8 متر.', '4072683'],
            ['Belkin BoostCharge Pro Flex USB-C 240W', 'cables', 'Belkin', 1499, 1599, 'كابل USB-C مرن ومتين يدعم Power Delivery حتى 240W، نقل بيانات USB 2.0 وطول مترين.', '4526431'],
            ['UGREEN USB-C to HDMI 2.1 Cable 2m', 'cables', 'UGREEN', 1199, 1299, 'كابل USB-C إلى HDMI بطول مترين، يدعم دقة 8K عند 60Hz و4K عند 120Hz للأجهزة المتوافقة.', '12671356'],
            ['Cable Matters Thunderbolt 4 Cable 0.8m', 'cables', 'Cable Matters', 1999, 2199, 'كابل Thunderbolt 4 معتمد يدعم نقل بيانات 40Gbps، شاشة 8K وشحن Power Delivery حتى 100W.', '4097203'],
            ['Anker 778 Thunderbolt Docking Station', 'cables', 'Anker', 18999, 19999, 'قاعدة توصيل Thunderbolt 4 متعددة المنافذ، دعم شاشتين 4K، طاقة تصل إلى 100W ومنافذ USB وEthernet.', '4004228'],
            ['Satechi Thunderbolt 4 Slim Hub', 'cables', 'Satechi', 9999, 10499, 'موزع Thunderbolt 4 نحيف بأربعة منافذ، نقل بيانات 40Gbps، دعم شاشات عالية الدقة وشحن حتى 96W.', '1028674'],
            ['CalDigit TS4 Thunderbolt Station', 'cables', 'CalDigit', 29999, 30999, 'قاعدة Thunderbolt 4 تضم 18 منفذاً، شحن حاسوب حتى 98W، منفذ 2.5GbE ودعم شاشات متعددة.', '35921904'],
            ['Baseus Blade 100W Power Bank 20000mAh', 'cables', 'Baseus', 4499, 4799, 'بطارية محمولة بسعة 20000mAh وقدرة 100W، منفذا USB-C وشاشة رقمية لمتابعة مستوى الشحن.', '5658532'],
            ['Anker 737 Power Bank 24000mAh 140W', 'cables', 'Anker', 6999, 7299, 'بطارية محمولة بسعة 24000mAh وشحن ثنائي الاتجاه بقدرة 140W، شاشة ذكية وثلاثة منافذ.', '28286039'],
            ['UGREEN Nexode Power Bank 25000mAh 145W', 'cables', 'UGREEN', 5999, 6299, 'بطارية محمولة بسعة 25000mAh وقدرة إجمالية 145W، منفذا USB-C ومنفذ USB-A وشحن سريع للحواسيب.', '6296911'],
            ['Belkin BoostCharge Pro 3-in-1 Wireless Charger', 'cables', 'Belkin', 8999, 9499, 'قاعدة شحن لاسلكي مغناطيسية ثلاثية لأجهزة iPhone وApple Watch وAirPods المتوافقة، بتصميم قابل للطي.', '17800265']
        ];
        const defaultCatalogProductImages = {
            laptops: 'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?auto=format&fit=crop&w=800&q=80',
            phones: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&w=800&q=80',
            monitors: 'https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?auto=format&fit=crop&w=800&q=80',
            audio: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=800&q=80',
            gaming: 'https://images.unsplash.com/photo-1593305841991-05c297ba4575?auto=format&fit=crop&w=800&q=80',
            cameras: 'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&w=800&q=80',
            smarthome: 'https://images.unsplash.com/photo-1558008258-3256797b43f3?auto=format&fit=crop&w=800&q=80',
            cables: 'https://images.unsplash.com/photo-1583394838336-acd977736f90?auto=format&fit=crop&w=800&q=80'
        };
        defaultCatalogProducts.push(...additionalCatalogProducts.map(([name, category, brand, price, oldPrice, specs, photoId], index) => {
            const id = index + 6;
            const imageUrl = photoId
                ? `https://images.pexels.com/photos/${photoId}/pexels-photo-${photoId}.jpeg?auto=compress&cs=tinysrgb&w=800`
                : defaultCatalogProductImages[category];
            return {
                id,
                name,
                category,
                brand,
                price,
                oldPrice,
                rating: '0.0',
                reviews: 0,
                stock: 0,
                img: imageUrl,
                imageSourceUrl: imageUrl,
                priceSourceUrl: `https://www.amazon.eg/s?k=${encodeURIComponent(name)}`,
                specs,
                score: 72 + (id * 7) % 27,
                isDeal: oldPrice > price,
                catalogSeedId: `default-${photoId ? 'v2' : 'v1'}-${id}`
            };
        }));

        function getCatalogProductIdentity(product) {
            if (!product || typeof product !== 'object') return '';
            return [product.category, product.brand, product.name, product.specs]
                .map(value => String(value || '').normalize('NFKC').trim().replace(/\s+/g, ' ').toLocaleLowerCase())
                .join('|');
        }
        function removeExactDuplicateCatalogProducts(products) {
            const seenIdentities = new Set();
            return products.filter(product => {
                const identity = getCatalogProductIdentity(product);
                if (!identity || seenIdentities.has(identity)) return false;
                seenIdentities.add(identity);
                return true;
            });
        }
        defaultCatalogProducts.splice(0, defaultCatalogProducts.length, ...removeExactDuplicateCatalogProducts(defaultCatalogProducts));
        window.getCatalogProductIdentity = getCatalogProductIdentity;

        const productsData = defaultCatalogProducts.map(product => ({ ...product }));
        window.getDefaultStoreCatalogForFirestore = () =>
            defaultCatalogProducts.map(product => ({ ...product }));
        function isSyntheticCatalogPlaceholder(product) {
            return /\(نسخة الفئة #\d+\)$/.test(String(product?.name || '')) ||
                /ضمان الوكيل الأصلي #\d+/.test(String(product?.specs || ''));
        }
        window.isSyntheticCatalogPlaceholder = isSyntheticCatalogPlaceholder;

        // توسيع حد شريط السعر عند إضافة منتج أغلى من الحد الافتراضي للكتالوج.
        function updatePriceRangeBounds() {
            const slider = document.getElementById('priceRange');
            if (!slider) return;
            const previousMax = Number(slider.max);
            const currentValue = Number(slider.value);
            const highestPrice = productsData.reduce((highest, product) => Math.max(highest, product.price), 0);
            const nextMax = Math.max(250000, Math.ceil(highestPrice / 1000) * 1000);
            slider.max = String(nextMax);
            if (currentValue >= previousMax) slider.value = String(nextMax);
            updatePriceLabel(slider.value);
        }

        // Global State & Pagination
        let currentPage = 1;
        const itemsPerPage = 12;
        let filteredProductsList = [...productsData];

        let cart = [];
        let trash = [];
        let compareItems = [];
        let editingAdminProductId = null;
        let compareAnalysisRequestId = 0;
        // إعداد قواعد الولاء ومفتاح التخزين؛ كل نقطتين تساويان جنيهاً واحداً من الخصم.
        const loyaltyStorageKey = 'alNadamMultiUserStoreV1';
        const catalogStorageKey = 'alNadamCatalogV1';
        const currencyStorageKey = 'alNadamCurrencySettingsV1';
        const promoCouponStorageKey = 'alNadamSpinCouponsV1';
        const spinStateStorageKey = 'alNadamSpinStateV1';
        const spinWheelSeenStorageKey = 'saqr_spin_wheel_seen_v1';
        const pendingSpinCouponStorageKey = 'alNadamPendingSpinCouponV1';
        const recentlyViewedStorageKey = 'saqarRecentlyViewedV1';
        const priceAlertsStorageKey = 'alNadamPriceAlertsV1';
        const quizCouponStorageKey = 'alNadamQuizCouponsV1';
        const supportChatHistoryStorageKey = 'alNadamSupportChatHistoryV1';
        const supportChatModeStorageKey = 'alNadamSupportChatModeV1';
        const flashSaleStorageKey = 'alNadamFlashSaleV1';
        const flashSaleDurationMs = 2 * 60 * 60 * 1000;
        const flashSaleDiscountPercent = 15;
        const exchangeRates = { EGP: 1, SAR: 0.077, USD: 0.020 };
        const currencySymbols = { EGP: 'ج.م', SAR: 'ر.س', USD: '$' };
        const currencyNames = { EGP: 'الجنيه المصري', SAR: 'الريال السعودي', USD: 'الدولار الأمريكي' };
        const productCategories = ['laptops', 'phones', 'monitors', 'audio', 'gaming', 'cameras', 'smarthome', 'cables'];
        const activePromoCoupons = {
            SAQR10: { type: 'percentage', value: 10 },
            WELCOME: { type: 'fixed', value: 50 }
        };
        const loyaltyPointsPerPound = 2;
        const pointsEarnedPerTenPounds = 1;
        let usersById = {};
        let activeUserId = '';
        let activeUser = null;
        let firebaseAuthenticatedUser = null;
        let firebaseStoreItemsSyncQueue = Promise.resolve();
        const PRIMARY_STORE_ADMIN_EMAIL = 'momenhilal6942@gmail.com';
        let firestoreUsers = [];
        let firestoreCategories = [];
        let loyaltyPoints = 0;
        let appliedLoyaltyPoints = false;
        let appliedCouponCode = '';
        let wishlistProductIds = [];
        let recentlyViewedProductIds = [];
        let userCart = [];
        let userTrash = [];
        let persistedOrders = [];
        let productReviewsById = {};
        let productRatingsUnsubscribe = null;
        let productSalesById = {};
        let productSalesFetchedAt = {};
        let productSalesRequests = {};
        let productSalesRefreshTimer = null;
        let aiRecommendationsInFlight = null;
        let lastAIRecommendationRequestKey = '';
        let lastAIRecommendationRequestAt = 0;
        let geminiQuotaCooldownUntil = 0;
        let firestoreOrders = [];
        let currentProductModalId = null;
        let productSpeechRequestId = 0;
        let activeProductSpeech = null;
        let currentInvoiceOrder = null;
        let activeCategory = 'all';
        let lastViewedCategory = '';
        let selectedCurrency = 'EGP';
        let spinState = { used: false, code: '' };
        let spinWheelSeen = false;
        let pendingSpinCoupon = '';
        let selectedShippingCost = 150;
        let deliverySimulationTimer = null;
        let supportChatMode = 'ai';
        let flashSaleState = { startedAt: 0, endsAt: 0, expired: false };
        let flashSaleTimer = null;
        let socialProofTimer = null;
        let lastSocialProofPurchaseKey = '';
        const vipMembershipPlans = Object.freeze({
            monthly: Object.freeze({ planTitle: 'الباقة الشهرية VIP', priceEgp: 50, discountPercent: 10, durationDays: 30 }),
            quarterly: Object.freeze({ planTitle: 'باقة النخبة الربع سنوية', priceEgp: 130, discountPercent: 15, durationDays: 90 })
        });
        let activeVipMembership = null;
        let vipLookupRevision = 0;
        let vipCheckoutLookupTimer = null;
        let vipReceiptDataUrl = '';
        let adminSubscriptionsLoading = false;
        let subscriptionsUnsubscribe = null;

        async function waitForStoreFirebase() {
            if (window.storeFirebase) return window.storeFirebase;
            await Promise.race([
                window.storeAuthReadyPromise || Promise.reject(new Error('Firebase غير متاح.')),
                new Promise((_, reject) => window.setTimeout(() => reject(new Error('انتهت مهلة تهيئة Firebase.')), 12000))
            ]);
            if (!window.storeFirebase) throw new Error('خدمات Firebase غير متاحة حالياً.');
            return window.storeFirebase;
        }

        function subscriptionIsActive(subscription) {
            return subscription?.status === 'active' &&
                Number.isFinite(Date.parse(subscription.expiresAt || '')) &&
                Date.parse(subscription.expiresAt) > Date.now();
        }

        let ordersHistory = [];

        function normalizeVipPhone(value) {
            const digits = String(value || '')
                .normalize('NFKC')
                .replace(/[٠-٩]/g, digit => String('٠١٢٣٤٥٦٧٨٩'.indexOf(digit)))
                .replace(/\D/g, '');
            const localDigits = digits.startsWith('0020')
                ? `0${digits.slice(4)}`
                : digits.startsWith('20')
                    ? `0${digits.slice(2)}`
                    : digits;
            const normalized = /^1[0125]\d{8}$/.test(localDigits) ? `0${localDigits}` : localDigits;
            return /^01[0125]\d{8}$/.test(normalized) ? normalized : '';
        }

        function setVipStatus(elementId, message, isError = false) {
            const element = document.getElementById(elementId);
            if (!element) return;
            element.textContent = message;
            element.classList.toggle('text-red-400', isError);
            element.classList.toggle('text-emerald-800', !isError);
        }

        function getCurrentVipBenefits() {
            if (!activeVipMembership || !activeVipMembership.expiresAt ||
                Date.parse(activeVipMembership.expiresAt) <= Date.now()) {
                activeVipMembership = null;
                return null;
            }
            return activeVipMembership;
        }

        function renderVipBenefits() {
            let membership = getCurrentVipBenefits();
            const checkoutPhone = normalizeVipPhone(
                document.getElementById('custPhone')?.value || activeUser?.phone || ''
            );
            if (membership && membership.phone !== checkoutPhone) {
                activeVipMembership = null;
                membership = null;
            }
            const cartBadge = document.getElementById('cartVipBenefitsBadge');
            const checkoutBadge = document.getElementById('checkoutVipBenefitsBadge');
            const cartDiscountRow = document.getElementById('cartVipDiscountRow');
            const checkoutDiscountRow = document.getElementById('checkoutVipDiscountRow');
            const discount = membership
                ? Math.round(getCartSubtotal() * membership.discountPercent / 100)
                : 0;
            [cartBadge, checkoutBadge].forEach(element => element?.classList.toggle('hidden', !membership));
            [cartDiscountRow, checkoutDiscountRow].forEach(element => {
                element?.classList.toggle('hidden', !membership);
                element?.classList.toggle('flex', Boolean(membership));
            });
            const cartAmount = document.getElementById('cartVipDiscountAmount');
            const checkoutAmount = document.getElementById('checkoutVipDiscountAmount');
            if (cartAmount) cartAmount.textContent = formatMoney(discount);
            if (checkoutAmount) checkoutAmount.textContent = formatMoney(discount);
            return { membership, discount };
        }

        async function fetchVipMembership(phone) {
            const normalizedPhone = normalizeVipPhone(phone);
            const revision = ++vipLookupRevision;
            if (!normalizedPhone) {
                activeVipMembership = null;
                renderVipBenefits();
                updateCartUI();
                updateCheckoutTotals();
                setVipStatus('checkoutVipStatus', 'أدخل رقم هاتف مصري صحيح للتحقق من مزايا VIP.');
                return null;
            }
            if (activeVipMembership?.phone === normalizedPhone && getCurrentVipBenefits()) {
                setVipStatus('checkoutVipStatus', `اشتراكك فعّال حتى ${new Date(activeVipMembership.expiresAt).toLocaleDateString('ar-EG')}.`);
                return activeVipMembership;
            }

            try {
                const firebase = await waitForStoreFirebase();
                if (firebase.auth?.currentUser) {
                    const subscription = await firebase.getUserSubscription();
                    if (subscriptionIsActive(subscription)) {
                        activeVipMembership = {
                            phone: normalizedPhone,
                            planId: subscription.planId,
                            planTitle: subscription.planTitle || vipMembershipPlans[subscription.planId]?.planTitle || 'VIP',
                            discountPercent: Number(subscription.discountPercent),
                            freeShipping: subscription.freeShipping === true,
                            expiresAt: subscription.expiresAt
                        };
                        setVipStatus('checkoutVipStatus', `تم التحقق من اشتراكك حتى ${new Date(subscription.expiresAt).toLocaleDateString('ar-EG')}.`);
                        updateCartUI();
                        updateCheckoutTotals();
                        return activeVipMembership;
                    }
                }
                const response = await fetch(`/api/subscriptions/check?phone=${encodeURIComponent(normalizedPhone)}`, {
                    headers: { Accept: 'application/json' },
                    cache: 'no-store'
                });
                const payload = await response.json().catch(() => ({}));
                if (!response.ok) throw new Error(payload.error || 'تعذر التحقق من اشتراك VIP.');
                if (revision !== vipLookupRevision) return null;
                const subscription = payload.subscription;
                const validDiscount = subscription && [10, 15].includes(Number(subscription.discountPercent));
                const validExpiry = subscription && Number.isFinite(Date.parse(subscription.expiresAt)) &&
                    Date.parse(subscription.expiresAt) > Date.now();
                if (payload.active === true && validDiscount && validExpiry &&
                    subscription.freeShipping === true &&
                    Object.prototype.hasOwnProperty.call(vipMembershipPlans, subscription.planId)) {
                    activeVipMembership = {
                        phone: normalizedPhone,
                        planId: subscription.planId,
                        planTitle: String(subscription.planTitle || vipMembershipPlans[subscription.planId].planTitle),
                        discountPercent: Number(subscription.discountPercent),
                        freeShipping: true,
                        expiresAt: subscription.expiresAt
                    };
                    setVipStatus('checkoutVipStatus', `تم التحقق من اشتراكك حتى ${new Date(subscription.expiresAt).toLocaleDateString('ar-EG')}.`);
                } else {
                    activeVipMembership = null;
                    setVipStatus('checkoutVipStatus', 'لا يوجد اشتراك VIP فعّال لهذا الرقم.');
                }
                updateCartUI();
                updateCheckoutTotals();
                return activeVipMembership;
            } catch (error) {
                if (revision === vipLookupRevision) {
                    activeVipMembership = null;
                    renderVipBenefits();
                    updateCartUI();
                    updateCheckoutTotals();
                    setVipStatus('checkoutVipStatus', error.message || 'تعذر التحقق من الاشتراك. حاول مجدداً.', true);
                }
                return null;
            }
        }

        function handleCheckoutVipPhoneInput() {
            clearTimeout(vipCheckoutLookupTimer);
            vipLookupRevision += 1;
            const phone = document.getElementById('custPhone')?.value || '';
            const normalizedPhone = normalizeVipPhone(phone);
            if (!normalizedPhone) {
                const hadVipMembership = Boolean(activeVipMembership);
                activeVipMembership = null;
                setVipStatus('checkoutVipStatus', 'أدخل رقم هاتفك للتحقق من مزايا VIP.');
                if (hadVipMembership) {
                    updateCartUI();
                    updateCheckoutTotals();
                }
                return;
            }
            if (activeVipMembership && activeVipMembership.phone !== normalizedPhone) {
                activeVipMembership = null;
                updateCartUI();
                updateCheckoutTotals();
            }
            setVipStatus('checkoutVipStatus', 'جارٍ التحقق من اشتراكك...');
            vipCheckoutLookupTimer = setTimeout(() => fetchVipMembership(normalizedPhone), 450);
        }

        function activateVipBenefits() {
            const phone = document.getElementById('custPhone')?.value || '';
            if (!normalizeVipPhone(phone)) {
                setVipStatus('checkoutVipStatus', 'أدخل رقم هاتف مصري صحيحاً أولاً.', true);
                document.getElementById('custPhone')?.focus();
                return;
            }
            fetchVipMembership(phone);
        }

        async function checkVipMembership(event) {
            event?.preventDefault();
            const phone = document.getElementById('vipCheckPhone')?.value || '';
            const normalizedPhone = normalizeVipPhone(phone);
            if (!normalizedPhone) {
                setVipStatus('vipCheckStatus', 'أدخل رقم هاتف مصري صحيحاً من 11 رقماً.', true);
                return;
            }
            setVipStatus('vipCheckStatus', 'جارٍ التحقق من حالة العضوية...');
            try {
                const firebase = await waitForStoreFirebase();
                if (firebase.auth?.currentUser) {
                    const subscription = await firebase.getUserSubscription();
                    if (subscriptionIsActive(subscription) && subscription.phone === normalizedPhone) {
                        setVipStatus('vipCheckStatus', `اشتراك فعّال: ${subscription.planTitle} — خصم ${Number(subscription.discountPercent)}% وشحن مجاني حتى ${new Date(subscription.expiresAt).toLocaleDateString('ar-EG')}.`);
                        return;
                    }
                }
            } catch (error) {
                console.warn('Firestore subscription check unavailable; using API fallback:', error?.message);
            }
            fetch(`/api/subscriptions/check?phone=${encodeURIComponent(normalizedPhone)}`, {
                headers: { Accept: 'application/json' },
                cache: 'no-store'
            })
                .then(async response => {
                    const payload = await response.json().catch(() => ({}));
                    if (!response.ok) throw new Error(payload.error || 'تعذر التحقق من الاشتراك.');
                    if (payload.active && payload.subscription &&
                        [10, 15].includes(Number(payload.subscription.discountPercent)) &&
                        payload.subscription.freeShipping === true &&
                        Number.isFinite(Date.parse(payload.subscription.expiresAt)) &&
                        Date.parse(payload.subscription.expiresAt) > Date.now()) {
                        setVipStatus('vipCheckStatus', `اشتراك فعّال: ${payload.subscription.planTitle} — خصم ${Number(payload.subscription.discountPercent)}% وشحن مجاني حتى ${new Date(payload.subscription.expiresAt).toLocaleDateString('ar-EG')}.`);
                    } else {
                        setVipStatus('vipCheckStatus', 'لا يوجد اشتراك VIP فعّال لهذا الرقم.');
                    }
                })
                .catch(error => setVipStatus('vipCheckStatus', error.message || 'تعذر التحقق. حاول مجدداً.', true));
        }

        function openVipSubscribeModal(planId) {
            const plan = vipMembershipPlans[planId];
            if (!plan) {
                showToast('الباقة المختارة غير متاحة.', 'error');
                return;
            }
            document.getElementById('vipSelectedPlanId').value = planId;
            document.getElementById('vipSelectedPlanSummary').textContent =
                `${plan.planTitle} — ${plan.durationDays} يوم — ${formatMoney(plan.priceEgp)} — خصم ${plan.discountPercent}% وشحن مجاني`;
            document.getElementById('vipSubscriptionFormStatus').textContent = '';
            document.getElementById('vipSubscriptionModal').classList.remove('hidden');
            document.body.classList.add('overflow-hidden');
        }

        function closeVipSubscribeModal() {
            document.getElementById('vipSubscriptionModal')?.classList.add('hidden');
            document.body.classList.remove('overflow-hidden');
        }

        async function compressVipReceipt(file) {
            if (!file || !/^image\/(jpeg|png|webp)$/.test(file.type)) {
                throw new Error('اختر صورة بصيغة JPG أو PNG أو WebP.');
            }
            if (file.size > 12 * 1024 * 1024) throw new Error('حجم الصورة الأصلي كبير جداً؛ اختر صورة أصغر من 12 ميجابايت.');

            const objectUrl = URL.createObjectURL(file);
            try {
                const image = new Image();
                image.src = objectUrl;
                await new Promise((resolve, reject) => {
                    image.onload = resolve;
                    image.onerror = () => reject(new Error('تعذر فتح صورة الإيصال.'));
                });
                let width = image.naturalWidth;
                let height = image.naturalHeight;
                const maxDimension = 1440;
                const scale = Math.min(1, maxDimension / Math.max(width, height));
                width = Math.max(1, Math.round(width * scale));
                height = Math.max(1, Math.round(height * scale));
                const canvas = document.createElement('canvas');
                const context = canvas.getContext('2d');
                if (!context) throw new Error('المتصفح لا يدعم ضغط صورة الإيصال.');

                for (let attempt = 0; attempt < 12; attempt += 1) {
                    canvas.width = width;
                    canvas.height = height;
                    context.clearRect(0, 0, width, height);
                    context.drawImage(image, 0, 0, width, height);
                    const dataUrl = canvas.toDataURL('image/jpeg', 0.82);
                    if (dataUrl.length <= 390 * 1024) return dataUrl;
                    if (width <= 360 || height <= 360) break;
                    width = Math.max(1, Math.round(width * 0.82));
                    height = Math.max(1, Math.round(height * 0.82));
                }
                throw new Error('تعذر ضغط الإيصال إلى الحجم المسموح. اختر صورة أصغر.');
            } finally {
                URL.revokeObjectURL(objectUrl);
            }
        }

        async function handleVipReceiptChange(event) {
            const file = event.target.files?.[0];
            const previewWrap = document.getElementById('vipReceiptPreviewWrap');
            const preview = document.getElementById('vipReceiptPreview');
            const submitButton = document.getElementById('vipSubscriptionSubmitButton');
            vipReceiptDataUrl = '';
            previewWrap?.classList.add('hidden');
            if (!file) return;
            submitButton.disabled = true;
            setVipStatus('vipSubscriptionFormStatus', 'جارٍ ضغط صورة الإيصال...');
            try {
                vipReceiptDataUrl = await compressVipReceipt(file);
                if (preview) preview.src = vipReceiptDataUrl;
                previewWrap?.classList.remove('hidden');
                setVipStatus('vipSubscriptionFormStatus', 'تم تجهيز الإيصال وإظهاره للمعاينة.');
            } catch (error) {
                event.target.value = '';
                setVipStatus('vipSubscriptionFormStatus', error.message || 'تعذر تجهيز صورة الإيصال.', true);
            } finally {
                submitButton.disabled = false;
            }
        }

        async function submitVipSubscription(event) {
            event.preventDefault();
            const form = event.currentTarget;
            const submitButton = document.getElementById('vipSubscriptionSubmitButton');
            const planId = document.getElementById('vipSelectedPlanId').value;
            const customerName = document.getElementById('vipCustomerName').value.trim();
            const phone = normalizeVipPhone(document.getElementById('vipCustomerPhone').value);
            const paymentMethod = document.getElementById('vipPaymentMethod').value;
            const receiptFile = document.getElementById('vipReceiptFile').files?.[0];
            if (!vipMembershipPlans[planId] || customerName.length < 2 || !phone || !receiptFile) {
                setVipStatus('vipSubscriptionFormStatus', 'أكمل البيانات واختر صورة إيصال صالحة.', true);
                return;
            }

            submitButton.disabled = true;
            setVipStatus('vipSubscriptionFormStatus', 'جارٍ إرسال طلب الاشتراك...');
            try {
                const receiptDataUrl = vipReceiptDataUrl || await compressVipReceipt(receiptFile);
                const plan = vipMembershipPlans[planId];
                let firestoreSaved = false;
                try {
                    const firebase = await waitForStoreFirebase();
                    if (firebase.auth?.currentUser) {
                        await firebase.upsertUserSubscription({
                            phone,
                            customerName,
                            planId,
                            plan: planId,
                            planTitle: plan.planTitle,
                            priceEgp: plan.priceEgp,
                            discountPercent: plan.discountPercent,
                            freeShipping: plan.freeShipping,
                            paymentMethod,
                            receiptDataUrl
                        });
                        firestoreSaved = true;
                    }
                } catch (error) {
                    console.warn('Firestore subscription save unavailable; using API fallback:', error?.message);
                }
                const response = await fetch('/api/subscriptions', {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                        Accept: 'application/json',
                        ...(firestoreSaved && window.getStoreIdToken
                            ? { Authorization: `Bearer ${await window.getStoreIdToken()}` }
                            : {})
                    },
                    body: JSON.stringify({
                        customerName,
                        phone,
                        planId,
                        paymentMethod,
                        receiptDataUrl,
                        firebaseUid: firestoreSaved ? window.storeFirebase.auth.currentUser.uid : undefined
                    })
                });
                const payload = await response.json().catch(() => ({}));
                if (!response.ok && !firestoreSaved) throw new Error(payload.error || 'تعذر إرسال طلب الاشتراك.');
                form.reset();
                vipReceiptDataUrl = '';
                document.getElementById('vipReceiptPreviewWrap')?.classList.add('hidden');
                setVipStatus(
                    'vipSubscriptionFormStatus',
                    firestoreSaved
                        ? 'تم حفظ طلب الاشتراك في Firestore، وستراجعه الإدارة قبل تفعيل المزايا.'
                        : 'تم استلام طلبك بنجاح. ستُراجع الإدارة الإيصال يدوياً قبل تفعيل المزايا.'
                );
            } catch (error) {
                setVipStatus('vipSubscriptionFormStatus', error.message || 'تعذر إرسال الطلب. حاول مجدداً.', true);
            } finally {
                submitButton.disabled = false;
            }
        }

        function renderAdminSubscriptions(subscriptions) {
            const container = document.getElementById('adminSubscriptionsRows');
            if (!container) return;
            if (!subscriptions.length) {
                container.innerHTML = '<p class="vip-admin-empty rounded-xl border p-4 text-sm">لا توجد طلبات اشتراك حتى الآن.</p>';
                return;
            }
            const statusLabels = { pending: 'بانتظار المراجعة', active: 'فعّال', expired: 'منتهي / موقوف', rejected: 'مرفوض' };
            const paymentLabels = { vodafone_cash: 'Vodafone Cash', instapay: 'InstaPay' };
            container.innerHTML = subscriptions.map(subscription => {
                const status = statusLabels[subscription.status] || 'غير معروف';
                const expiry = subscription.expiresAt
                    ? new Date(subscription.expiresAt).toLocaleString('ar-EG')
                    : 'لم يُفعّل بعد';
                const receipt = /^data:image\/(?:jpeg|jpg|png|webp|gif);base64,/i.test(subscription.receiptDataUrl || '')
                    ? `<a href="${escapeHtml(subscription.receiptDataUrl)}" target="_blank" rel="noopener noreferrer" class="vip-receipt-link"><img src="${escapeHtml(subscription.receiptDataUrl)}" alt="إيصال ${escapeHtml(subscription.customerName)}" class="vip-admin-receipt"></a>`
                    : '<p class="text-xs text-slate-600">لا توجد معاينة متاحة.</p>';
                const controls = subscription.status === 'active'
                    ? `<button type="button" data-vip-admin-action="expired" class="vip-admin-danger rounded-lg px-3 py-2 text-xs font-black">إيقاف / إلغاء</button>`
                    : `<button type="button" data-vip-admin-action="active" class="vip-admin-activate rounded-lg px-3 py-2 text-xs font-black">تفعيل الاشتراك</button>`;
                const reject = subscription.status === 'pending'
                    ? '<button type="button" data-vip-admin-action="rejected" class="vip-admin-danger rounded-lg px-3 py-2 text-xs font-black">رفض</button>'
                    : '';
                return `<article class="vip-admin-card rounded-2xl border p-4" data-vip-subscription-id="${escapeHtml(subscription.id)}">
                    <div class="flex flex-col gap-4 sm:flex-row">
                        <div class="sm:w-40 sm:shrink-0">${receipt}</div>
                        <div class="min-w-0 flex-1">
                            <div class="flex flex-wrap items-center justify-between gap-2">
                                <h3 class="font-black">${escapeHtml(subscription.customerName)}</h3>
                                <span class="vip-status-pill" data-status="${escapeHtml(subscription.status)}">${status}</span>
                            </div>
                            <p class="mt-2 text-xs" dir="ltr">${escapeHtml(subscription.phone)}</p>
                            <p class="mt-1 text-xs">${escapeHtml(subscription.planTitle)} · ${Number(subscription.priceEgp)} ج.م · ${paymentLabels[subscription.paymentMethod] || 'غير محدد'}</p>
                            <p class="mt-1 text-[11px] text-slate-600">تاريخ الطلب: ${subscription.createdAt ? escapeHtml(new Date(subscription.createdAt).toLocaleString('ar-EG')) : 'غير متاح'}</p>
                            <p class="mt-1 text-[11px] text-slate-600">الانتهاء: ${escapeHtml(expiry)}</p>
                            <div class="mt-3 flex flex-wrap gap-2">${controls}${reject}</div>
                        </div>
                    </div>
                </article>`;
            }).join('');
            container.querySelectorAll('[data-vip-admin-action]').forEach(button => {
                button.addEventListener('click', () => updateAdminVipSubscription(
                    button.closest('[data-vip-subscription-id]')?.dataset.vipSubscriptionId,
                    button.dataset.vipAdminAction,
                    button
                ));
            });
        }

        async function loadAdminSubscriptions() {
            if (adminSubscriptionsLoading) return;
            if (typeof window.getStoreIdToken !== 'function') {
                setVipStatus('adminSubscriptionsStatus', 'تعذر تهيئة تسجيل دخول الإدارة.', true);
                return;
            }
            adminSubscriptionsLoading = true;
            setVipStatus('adminSubscriptionsStatus', 'جارٍ تحميل طلبات الاشتراك...');
            try {
                const firebase = await waitForStoreFirebase();
                if (firebase.isAdmin()) {
                    subscriptionsUnsubscribe?.();
                    subscriptionsUnsubscribe = firebase.subscribeToSubscriptions(subscriptions => {
                        renderAdminSubscriptions(subscriptions);
                        setVipStatus('adminSubscriptionsStatus', `تم تحميل ${subscriptions.length} اشتراكاً من Firestore.`);
                    }, error => {
                        console.warn('Firestore subscriptions listener unavailable; using API fallback:', error?.code || error?.message);
                        subscriptionsUnsubscribe = null;
                        loadAdminSubscriptionsFromApi();
                    });
                    return;
                }
                await loadAdminSubscriptionsFromApi();
            } catch (error) {
                setVipStatus('adminSubscriptionsStatus', error.message || 'تعذر تحميل الاشتراكات.', true);
                console.error('VIP subscriptions admin load failed:', error);
            } finally {
                adminSubscriptionsLoading = false;
            }
        }

        async function loadAdminSubscriptionsFromApi() {
            try {
                const token = await window.getStoreIdToken();
                if (!token) throw new Error('انتهت جلسة الإدارة. سجّل الدخول مجدداً.');
                const response = await fetch('/api/admin/subscriptions', {
                    headers: { Authorization: `Bearer ${token}`, Accept: 'application/json' },
                    cache: 'no-store'
                });
                const payload = await response.json().catch(() => ({}));
                if (!response.ok) throw new Error(payload.error || 'تعذر تحميل الاشتراكات.');
                renderAdminSubscriptions(Array.isArray(payload.subscriptions) ? payload.subscriptions : []);
                setVipStatus('adminSubscriptionsStatus', `تم تحميل ${payload.subscriptions?.length || 0} اشتراكاً.`);
            } catch (error) {
                setVipStatus('adminSubscriptionsStatus', error.message || 'تعذر تحميل الاشتراكات.', true);
                console.error('VIP subscriptions admin load failed:', error);
            }
        }

        async function updateAdminVipSubscription(id, status, button) {
            if (!id || !['active', 'expired', 'rejected'].includes(status)) return;
            button.disabled = true;
            try {
                const firebase = await waitForStoreFirebase();
                if (firebase.isAdmin()) {
                    await firebase.updateSubscription(id, { status });
                    button.disabled = false;
                    return;
                }
                const token = await window.getStoreIdToken();
                if (!token) throw new Error('انتهت جلسة الإدارة. سجّل الدخول مجدداً.');
                const response = await fetch(`/api/admin/subscriptions/${encodeURIComponent(id)}`, {
                    method: 'PATCH',
                    headers: {
                        Authorization: `Bearer ${token}`,
                        'Content-Type': 'application/json',
                        Accept: 'application/json'
                    },
                    body: JSON.stringify({ status })
                });
                const payload = await response.json().catch(() => ({}));
                if (!response.ok) throw new Error(payload.error || 'تعذر تحديث الاشتراك.');
                await loadAdminSubscriptions();
            } catch (error) {
                button.disabled = false;
                setVipStatus('adminSubscriptionsStatus', error.message || 'تعذر تحديث الاشتراك.', true);
            }
        }

        function openCustomerInfoModal(type) {
            const modal = document.getElementById('customerInfoModal');
            const title = document.getElementById('customerInfoTitle');
            const content = document.getElementById('customerInfoContent');
            if (!modal || !title || !content) return;

            const customerInfoPages = {
                shipping: {
                    title: 'الشحن والتوصيل',
                    html: `<div class="space-y-4"><div class="rounded-lg border border-amazon-orange/30 bg-orange-50 p-4"><h3 class="mb-1 font-black text-amazon-navy">تكلفة الشحن</h3><p>يظهر سعر الشحن قبل تأكيد الطلب حسب الشركة والمنطقة المختارة. الشحن المجاني متاح عند تطبيق عرض مؤهل أو الوصول إلى الحد المعلن في المتجر.</p></div><ul class="space-y-3 list-disc pr-5"><li>أرامكس: توصيل سريع للمحافظات، مع تكلفة تظهر عند إتمام الطلب.</li><li>دي إتش إل: خيار توصيل سريع في المناطق المتاحة.</li><li>البريد المصري: خيار اقتصادي متاح حسب المحافظة ووزن الطلب.</li><li>يتم تأكيد وقت الوصول والخطوة التالية عبر واتساب بعد تسجيل الطلب.</li></ul><p class="text-gray-600">مدة التوصيل تقديرية وقد تتغير بسبب العطل الرسمية أو ظروف النقل أو المناطق النائية.</p></div>`
                },
                returns: {
                    title: 'سياسة الاستبدال والإرجاع',
                    html: `<div class="space-y-4"><p>يمكن طلب الاستبدال أو الإرجاع خلال <strong>14 يومًا</strong> من استلام المنتج، بشرط أن يكون المنتج بحالته الأصلية وبكل ملحقاته وعبوته، ما لم يذكر خلاف ذلك في صفحة المنتج.</p><ul class="space-y-3 list-disc pr-5"><li>تواصل معنا أولًا عبر واتساب وأرسل رقم الطلب وسبب الطلب وصور المنتج إن أمكن.</li><li>لا يشمل الإرجاع المنتجات تالفة بسبب سوء الاستخدام أو سائلًا استُخدم فيه المنتج وفقًا لنوعه.</li><li>تُراجع الطلبات أولًا ثم يتم تأكيد الاستبدال أو الاسترداد قبل إرسال المنتج للخدمة.</li><li>تكلفة الشحن الخاصة بالإرجاع أو الاستبدال تُحدد حسب سبب الطلب وحالة المنتج.</li></ul><a href="https://wa.me/201024683950" target="_blank" rel="noopener noreferrer" class="inline-flex items-center gap-2 rounded-lg bg-[#1E3A8A] px-4 py-2.5 font-bold text-white transition-colors hover:bg-[#1D4ED8]"><i class="fa-brands fa-whatsapp text-lg"></i>طلب استبدال أو إرجاع</a></div>`
                },
                privacy: {
                    title: 'سياسة الخصوصية',
                    html: `<div class="space-y-4"><p>نحن نحترم خصوصية بياناتك ونستخدمها لتقديم الطلبات، وتحسين تجربة المتجر، والتواصل بخصوص طلباتك واستفساراتك.</p><ul class="space-y-3 list-disc pr-5"><li>قد نستخدم الاسم ورقم الهاتف وعنوان التوصيل لإكمال ومعالجة الطلب.</li><li>بيانات الدفع لا تُحفظ في نماذج المتجر؛ ويتم تأكيد المدفوعات عبر القنوات المعتمدة.</li><li>قد تُحفظ بعض التفضيلات والإعدادات في المتصفح لتحسين تجربة الاستخدام.</li><li>لا يتم بيع بيانات العملاء أو مشاركتها لأغراض إعلانية خارج نطاق تشغيل الطلب والخدمات المرتبطة به.</li><li>يمكنك طلب مراجعة بياناتك أو حذفها عبر قناة الدعم، ما لم تتطلب قوانين الاحتفاظ سجلًا تجاريًا.</li></ul><p class="text-gray-600">للاستفسار عن استخدام بياناتك، راسلنا على <a href="mailto:momenhilal6942@gmail.com" class="font-bold text-amazon-blueLink hover:underline">momenhilal6942@gmail.com</a>.</p></div>`
                },
                faq: {
                    title: 'الأسئلة الشائعة',
                    html: `<div class="space-y-3"><details class="rounded-lg border border-gray-200 bg-gray-50 p-4 open:bg-white"><summary class="cursor-pointer font-black text-amazon-navy">كيف يمكنني تتبع طلبي؟</summary><p class="mt-3 text-gray-600">افتح حسابك أو لوحة العميل، ثم راجع الطلبات وحالتها. يمكنك أيضًا التواصل معنا عبر واتساب وذكر رقم الطلب.</p></details><details class="rounded-lg border border-gray-200 bg-gray-50 p-4 open:bg-white"><summary class="cursor-pointer font-black text-amazon-navy">ما طرق الدفع المتاحة؟</summary><p class="mt-3 text-gray-600">يتوفر الدفع عند الاستلام، فودافون كاش، إنستاباي، بطاقات Visa وMastercard، وخيارات التقسيط المتاحة للمنتجات المؤهلة.</p></details><details class="rounded-lg border border-gray-200 bg-gray-50 p-4 open:bg-white"><summary class="cursor-pointer font-black text-amazon-navy">هل يمكن تغيير عنوان الطلب؟</summary><p class="mt-3 text-gray-600">اتصل بنا عبر واتساب بأسرع وقت قبل تجهيز الطلب. التعديل يعتمد على حالة الطلب والشركة المختارة للشحن.</p></details><details class="rounded-lg border border-gray-200 bg-gray-50 p-4 open:bg-white"><summary class="cursor-pointer font-black text-amazon-navy">متى يتم تأكيد طلب الاسترجاع؟</summary><p class="mt-3 text-gray-600">يتم مراجعة الطلب وحالة المنتج أولًا، ثم إرسال نتيجة القبول وخطوات الاستلام أو الاستبدال عبر واتساب.</p></details></div>`
                },
                support: {
                    title: 'تواصل مع خدمة العملاء',
                    html: `<form id="customerSupportForm" onsubmit="submitCustomerSupport(event)" class="space-y-4"><div><label for="supportName" class="mb-1 block font-bold text-gray-700">الاسم</label><input id="supportName" name="name" required maxlength="80" class="w-full rounded border border-gray-300 px-3 py-2.5 outline-none focus:border-amazon-orange focus:ring-2 focus:ring-amazon-orange/20" placeholder="اكتب اسمك"></div><div><label for="supportPhone" class="mb-1 block font-bold text-gray-700">رقم الواتساب</label><input id="supportPhone" name="phone" required maxlength="30" inputmode="tel" dir="ltr" class="w-full rounded border border-gray-300 px-3 py-2.5 text-right outline-none focus:border-amazon-orange focus:ring-2 focus:ring-amazon-orange/20" placeholder="01xxxxxxxxx"></div><div><label for="supportMessage" class="mb-1 block font-bold text-gray-700">رسالتك</label><textarea id="supportMessage" name="message" required maxlength="600" rows="5" class="w-full resize-y rounded border border-gray-300 px-3 py-2.5 outline-none focus:border-amazon-orange focus:ring-2 focus:ring-amazon-orange/20" placeholder="اكتب سؤالك أو رقم الطلب بالتفصيل"></textarea></div><button type="submit" class="flex w-full items-center justify-center gap-2 rounded-lg bg-[#1E3A8A] px-4 py-3 font-black text-white transition-colors hover:bg-[#1D4ED8]"><i class="fa-brands fa-whatsapp text-xl"></i>إرسال الرسالة عبر واتساب</button></form>`
                }
            };

            const page = customerInfoPages[type] || customerInfoPages.shipping;
            title.textContent = page.title;
            content.innerHTML = page.html;
            modal.classList.remove('hidden');
            document.body.style.overflow = 'hidden';
            window.history.replaceState(null, '', `#${type === 'returns' ? 'return-policy' : type === 'shipping' ? 'shipping-policy' : type === 'privacy' ? 'privacy-policy' : type === 'faq' ? 'faq' : 'support'}`);
            modal.querySelector('button[aria-label="إغلاق"]')?.focus();
        }

        function closeCustomerInfoModal() {
            const modal = document.getElementById('customerInfoModal');
            if (!modal) return;
            modal.classList.add('hidden');
            document.body.style.overflow = '';
            if (window.location.hash.startsWith('#')) {
                window.history.replaceState(null, '', window.location.pathname + window.location.search);
            }
        }

        function submitCustomerSupport(event) {
            event.preventDefault();
            const form = event.currentTarget;
            const name = form.elements.name.value.trim();
            const phone = form.elements.phone.value.trim();
            const message = form.elements.message.value.trim();
            if (!name || !phone || !message) {
                showToast?.('يرجى استكمال جميع البيانات المطلوبة.', 'warning');
                return;
            }
            const text = `طلب دعم من متجر صقر العرب\n\nالاسم: ${name}\nرقم الواتساب: ${phone}\n\nالرسالة:\n${message}`;
            window.open(`https://wa.me/201024683950?text=${encodeURIComponent(text)}`, '_blank', 'noopener,noreferrer');
            showToast?.('تم تجهيز رسالتك وفتح واتساب.', 'success');
        }

        function initPremiumHeader() {
            const announcements = [
                { text: 'كتالوج المنتجات', href: './index.html?view=catalog' },
                { text: 'المزادات الحية', href: './features.html?view=auctions' },
                { text: 'الإعلانات وعروض الشركاء', href: './features.html?view=partners' },
                { text: 'روابط التسوق الخارجية', href: './features.html?view=partners' },
                { text: 'شحن آمن لجميع المحافظات', href: './index.html?view=catalog' }
            ];
            const text = document.getElementById('announcementText');
            let announcementIndex = 0;
            if (text) {
                text.textContent = announcements[0].text;
                text.href = announcements[0].href;
                window.setInterval(() => {
                    text.classList.add('opacity-0', '-translate-y-1');
                    window.setTimeout(() => {
                        announcementIndex = (announcementIndex + 1) % announcements.length;
                        text.textContent = announcements[announcementIndex].text;
                        text.href = announcements[announcementIndex].href;
                        text.classList.remove('opacity-0', '-translate-y-1');
                    }, 250);
                }, 3600);
            }
            window.addEventListener('scroll', () => {
                const header = document.getElementById('storeHeader');
                header?.classList.toggle('shadow-[0_14px_30px_rgba(15,23,42,.28)]', window.scrollY > 20);
            }, { passive: true });
        }

        function handleMobileAuthAction() {
            if (typeof firebaseAuthenticatedUser !== 'undefined' && firebaseAuthenticatedUser) {
                signOutStoreUser();
            } else {
                openAuthModal();
            }
        }

        function syncLoginPromotionVisibility() {
            const banner = document.getElementById('heroLoginPromotion');
            if (!banner) return;
            const authenticated = Boolean(firebaseAuthenticatedUser || activeUser);
            banner.classList.toggle('hidden', authenticated);
            banner.setAttribute('aria-hidden', String(authenticated));
        }

        function syncMobileAuthControls() {
            const authenticated = typeof firebaseAuthenticatedUser !== 'undefined' && Boolean(firebaseAuthenticatedUser);
            const headerButton = document.getElementById('mobileHeaderAuthButton');
            const headerText = document.getElementById('mobileHeaderAuthText');
            const menuButton = document.getElementById('mobileMenuAuthButton');
            const menuText = document.getElementById('mobileMenuAuthText');
            if (headerButton) headerButton.onclick = authenticated ? signOutStoreUser : openAuthModal;
            if (headerText) headerText.textContent = authenticated ? 'خروج' : 'دخول';
            if (menuButton) menuButton.classList.toggle('border-red-300', authenticated);
            if (menuButton) menuButton.classList.toggle('text-red-300', authenticated);
            if (menuText) menuText.textContent = authenticated ? 'تسجيل الخروج' : 'تسجيل الدخول';
        }

        const megaMenuGroups = {
            electronics: {
                title: 'الإلكترونيات',
                items: [['monitors','الشاشات والتلفزيونات','fa-desktop'],['gaming','القيمنق والألعاب','fa-gamepad'],['audio','الصوتيات والساعات','fa-headphones'],['cameras','الكاميرات والتصوير','fa-camera']]
            },
            phones: {
                title: 'الهواتف والتابلت',
                items: [['phones','جميع الهواتف','fa-mobile-screen-button'],['audio','الساعات والسماعات','fa-headphones'],['cables','الشواحن والواي فاي','fa-plug-circle-bolt'],['smarthome','إكسسوارات ذكية','fa-house-laptop']]
            },
            laptops: {
                title: 'اللابتوبات والكمبيوتر',
                items: [['laptops','اللابتوبات','fa-laptop'],['monitors','الشاشات','fa-display'],['gaming','ملحقات القيمنق','fa-gamepad'],['cables','الشواحن والمحولات','fa-plug']]
            },
            smart: {
                title: 'الأجهزة الذكية',
                items: [['smarthome','المنزل الذكي','fa-house-signal'],['audio','الساعات الذكية','fa-clock'],['phones','أجهزة التابلت','fa-tablet-screen-button'],['cables','أجهزة وإكسسوارات','fa-bolt']]
            }
        };

        function renderMegaMenuCategory(groupKey) {
            const group = megaMenuGroups[groupKey] || megaMenuGroups.electronics;
            const content = document.getElementById('megaMenuContent');
            if (!content) return;
            document.querySelectorAll('.mega-main-category').forEach(button => {
                const active = button.dataset.mainCategory === groupKey;
                button.classList.toggle('border-amazon-orange', active);
                button.classList.toggle('bg-white', active);
                button.classList.toggle('text-amazon-orange', active);
            });
            content.innerHTML = `
                <div class="mb-4 flex items-center justify-between gap-3 border-b pb-3">
                    <h3 class="text-lg font-black text-amazon-navy">${group.title}</h3>
                    <button type="button" onclick="selectMegaCategory('all')" class="text-xs font-bold text-amazon-blueLink hover:underline">عرض الكل</button>
                </div>
                <div class="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
                    ${group.items.map((item, index) => `
                        <button type="button" onclick="selectMegaCategory('${item[0]}')" class="group min-w-0 rounded-lg border border-gray-100 p-3 text-center transition hover:border-amazon-orange hover:bg-orange-50/40 hover:shadow-md" data-category="${item[0]}">
                            <span class="relative mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-gray-100 text-2xl text-amazon-navy transition group-hover:bg-amazon-yellow sm:h-20 sm:w-20">
                                <i class="fa-solid ${item[2]}" aria-hidden="true"></i>
                                ${index === 0 ? '<span class="absolute -left-2 top-0 rounded-full bg-[#1E3A8A] px-1.5 py-0.5 text-[8px] font-black text-white">HOT</span>' : ''}
                            </span>
                            <span class="mt-2 block text-xs font-black text-amazon-navy sm:text-sm">${item[1]}</span>
                        </button>
                    `).join('')}
                </div>
            `;
        }

        function openMegaMenu(groupKey = 'electronics') {
            const panel = document.getElementById('megaMenuPanel');
            const backdrop = document.getElementById('megaMenuBackdrop');
            const button = document.getElementById('megaMenuButton');
            if (!panel || !backdrop) return;
            const headerBottom = document.getElementById('storeHeader')?.getBoundingClientRect().bottom || 190;
            document.documentElement.style.setProperty('--saqr-header-bottom', `${Math.round(headerBottom)}px`);
            panel.classList.remove('hidden');
            backdrop.classList.remove('hidden');
            button?.setAttribute('aria-expanded', 'true');
            renderMegaMenuCategory(groupKey);
        }

        function closeMegaMenu() {
            const panel = document.getElementById('megaMenuPanel');
            const backdrop = document.getElementById('megaMenuBackdrop');
            const button = document.getElementById('megaMenuButton');
            panel?.classList.add('hidden');
            backdrop?.classList.add('hidden');
            button?.setAttribute('aria-expanded', 'false');
        }

        function toggleMegaMenu() {
            const panel = document.getElementById('megaMenuPanel');
            panel?.classList.contains('hidden') ? openMegaMenu() : closeMegaMenu();
        }

        function selectMegaCategory(category) {
            closeMegaMenu();
            if (category === 'all') navigateTo('catalog');
            else setCategoryFilter(category);
        }

        function openMobileMenu() {
            const drawer = document.getElementById('mobileMenuDrawer');
            const overlay = document.getElementById('mobileMenuOverlay');
            if (!drawer || !overlay) return;
            overlay.classList.remove('hidden');
            drawer.classList.remove('hidden');
            requestAnimationFrame(() => drawer.classList.remove('translate-x-full'));
            document.body.style.overflow = 'hidden';
        }

        function closeMobileMenu() {
            const drawer = document.getElementById('mobileMenuDrawer');
            const overlay = document.getElementById('mobileMenuOverlay');
            if (!drawer || !overlay) return;
            drawer.classList.add('translate-x-full');
            overlay.classList.add('hidden');
            window.setTimeout(() => drawer.classList.add('hidden'), 300);
            document.body.style.overflow = '';
        }

        document.addEventListener('pointerdown', (event) => {
            const panel = document.getElementById('megaMenuPanel');
            const button = document.getElementById('megaMenuButton');
            if (!panel || panel.classList.contains('hidden')) return;
            if (!panel.contains(event.target) && !button?.contains(event.target)) closeMegaMenu();
        });

        document.addEventListener('keydown', (event) => {
            if (event.key !== 'Escape') return;
            if (!document.getElementById('authModal')?.classList.contains('hidden')) closeAuthModal();
            if (!document.getElementById('megaMenuPanel')?.classList.contains('hidden')) closeMegaMenu();
            if (!document.getElementById('mobileMenuDrawer')?.classList.contains('hidden')) closeMobileMenu();
            if (!document.getElementById('customerInfoModal')?.classList.contains('hidden')) {
                closeCustomerInfoModal();
            } else if (!document.getElementById('compareModal')?.classList.contains('hidden')) {
                closeCompareModal();
            }
        });

        // استعادة كل وحدات التخزين أولاً، ثم بناء الواجهات من الحالة المستعادة.
        document.addEventListener('DOMContentLoaded', () => {
            loadStoreDataFromStorage();
            recentlyViewedProductIds = readRecentlyViewedProductIds();
            document.getElementById('clearRecentlyViewedButton')?.addEventListener('click', clearRecentlyViewedProducts);
            window.addEventListener('storage', handleStoreStorageChange);
            const appPage = document.body.dataset.appPage || 'store';
            const requestedPage = new URLSearchParams(window.location.search).get('view');
            const requestedAd = new URLSearchParams(window.location.search).get('ad');
            const initialPage = appPage === 'account'
                ? (['wishlist', 'trash'].includes(requestedPage) ? requestedPage : 'crm')
                : appPage === 'admin'
                    ? 'admin'
                    : appPage === 'features'
                        ? (['vip', 'albums', 'auctions', 'partners', 'recommendations'].includes(requestedPage)
                            ? requestedPage
                            : requestedAd ? 'partners' : 'auctions')
                        : (requestedPage === 'catalog' ? 'catalog' : 'home');
            navigateTo(initialPage);
            initPremiumHeader();
            syncMobileAuthControls();
            syncLoginPromotionVisibility();
            initHeaderLocation();
            document.querySelectorAll('.category-nav-item[data-category]').forEach(button => {
                button.addEventListener('click', () => setCategoryFilter(button.dataset.category));
            });
            document.querySelectorAll('.mega-main-category').forEach(button => {
                button.addEventListener('mouseenter', () => renderMegaMenuCategory(button.dataset.mainCategory));
                button.addEventListener('click', () => renderMegaMenuCategory(button.dataset.mainCategory));
            });
            syncCompareBadges();    
            let comparisonResizeTimer;
            window.addEventListener('resize', () => {
                clearTimeout(comparisonResizeTimer);
                comparisonResizeTimer = setTimeout(() => {
                    if (!document.getElementById('compareModal')?.classList.contains('hidden')) openCompareModal();
                }, 150);
            });
            ['custName', 'custPhone', 'custAddress'].forEach(fieldId => {
                document.getElementById(fieldId)?.addEventListener('input', persistCheckoutProfileField);
            });
            document.getElementById('custPhone')?.addEventListener('input', handleCheckoutVipPhoneInput);
            document.getElementById('vipReceiptFile')?.addEventListener('change', handleVipReceiptChange);
            renderAdminDashboard();
            const totalProductsCountText = document.getElementById('totalProductsCountText');
            const catalogCountText = document.getElementById('catalogCountText');
            if (totalProductsCountText) totalProductsCountText.innerText = productsData.length;
            if (catalogCountText) catalogCountText.innerText = productsData.length;
            const footerYear = document.getElementById('footerYear');
            if (footerYear) footerYear.textContent = new Date().getFullYear();
            if (appPage === 'store') {
                renderHomeFeatured();
                renderHomeScreenPromo();
                renderHorizontalDeals();
                filterProducts();
            }
            renderActiveUserUI();
            renderOrdersHistory();
            renderLoyaltyUI();
            renderWishlistPage();
            if (appPage === 'store' || appPage === 'features') renderRecommendations();
            renderPriceNotifications();
            updateTrashUI();
            updateCartUI();
            updatePaymentFields();
            updateCurrencySelector();
            updateFlashSaleDisplay();
            updateCheckoutTotals();
            if (appPage === 'store') {
                loadSupportChatSettings();
                startDealTimer();
                startSocialProofNotifications();
                advanceDeliveryTracking();
                deliverySimulationTimer = setInterval(advanceDeliveryTracking, 15000);
                if (!spinWheelSeen && !spinState.used) setTimeout(openSpinWheel, 1200);
            }
            if (appPage === 'admin' && !firebaseAuthenticatedUser) openAuthModal();
            if (new URLSearchParams(window.location.search).get('auth') === '1') openAuthModal();
        });

        // عرض تنبيه عائم ملون حسب نوعه مع إغلاق يدوي أو تلقائي.
        function showToast(msg, type = 'success') {
            try {
                const container = document.getElementById('toastContainer');
                if (!container) return;
                const toastTypes = {
                    success: { style: 'bg-green-700 border-green-500', icon: 'fa-circle-check', label: 'نجاح' },
                    error: { style: 'bg-red-700 border-red-500', icon: 'fa-circle-exclamation', label: 'خطأ' },
                    info: { style: 'bg-amazon-navy border-amazon-orange', icon: 'fa-circle-info', label: 'معلومة' },
                    warning: { style: 'bg-emerald-600 border-emerald-400', icon: 'fa-triangle-exclamation', label: 'تنبيه' }
                };
                const normalizedType = type === 'navy' ? 'error' : (toastTypes[type] ? type : 'success');
                const config = toastTypes[normalizedType];
                const toast = document.createElement('div');
                toast.className = `animate-toast flex items-start gap-3 rounded-lg border-r-4 ${config.style} p-3 text-xs font-bold text-white shadow-xl`;
                toast.setAttribute('role', normalizedType === 'error' ? 'alert' : 'status');
                const icon = document.createElement('i');
                icon.className = `fa-solid ${config.icon} mt-0.5 text-amazon-yellow`;
                icon.setAttribute('aria-hidden', 'true');
                const message = document.createElement('span');
                message.className = 'min-w-0 flex-1 leading-5';
                message.textContent = String(msg);
                const closeButton = document.createElement('button');
                closeButton.type = 'button';
                closeButton.className = 'rounded p-1 text-white/80 hover:bg-white/10 hover:text-white';
                closeButton.setAttribute('aria-label', `إغلاق تنبيه ${config.label}`);
                closeButton.innerHTML = '<i class="fa-solid fa-xmark" aria-hidden="true"></i>';
                closeButton.addEventListener('click', () => dismissToast(toast));
                toast.append(icon, message, closeButton);
                container.appendChild(toast);
                toast.dismissTimer = setTimeout(() => dismissToast(toast), 4500);
            } catch (error) {
                console.warn('تعذر عرض التنبيه العائم:', error);
            }
        }

        // إزالة التنبيه بعد انتهاء حركته وإلغاء مؤقت الإغلاق عند الإزالة اليدوية.
        function dismissToast(toast) {
            if (!toast || toast.dataset.dismissed === 'true') return;
            toast.dataset.dismissed = 'true';
            clearTimeout(toast.dismissTimer);
            toast.classList.remove('animate-toast');
            toast.classList.add('toast-leaving');
            setTimeout(() => toast.remove(), 200);
        }

        // تحميل أكواد عجلة الحظ المحفوظة والتحقق من نوع كل مكافأة.
        function loadPromoCoupons() {
            try {
                const rawCoupons = localStorage.getItem(promoCouponStorageKey);
                if (!rawCoupons) return;
                const parsedCoupons = JSON.parse(rawCoupons);
                if (!parsedCoupons || typeof parsedCoupons !== 'object' || Array.isArray(parsedCoupons)) {
                    throw new Error('Invalid promotional coupons');
                }
                Object.entries(parsedCoupons).forEach(([code, coupon]) => {
                    if (/^SAQR-(5|15|SHIP)-[A-Z0-9]{5}$/.test(code) && coupon &&
                        ((coupon.type === 'percentage' && [5, 15].includes(coupon.value)) ||
                            (coupon.type === 'freeShipping' && coupon.value === 0))) {
                        activePromoCoupons[code] = coupon;
                    }
                });
            } catch (error) {
                showToast('تعذر تحميل أكواد العروض المحفوظة.', 'error');
            }
        }

        // تحميل كوبونات الاختبار الشخصية مع التحقق من صيغتها وقيمة الخصم قبل تفعيلها.
        function loadQuizCoupons() {
            try {
                const rawCoupons = localStorage.getItem(quizCouponStorageKey);
                if (!rawCoupons) return;
                const coupons = JSON.parse(rawCoupons);
                if (!coupons || typeof coupons !== 'object' || Array.isArray(coupons)) {
                    throw new Error('Invalid quiz coupons');
                }
                Object.entries(coupons).forEach(([code, coupon]) => {
                    if (/^QUIZ-[A-Z0-9]{6}$/.test(code) && coupon?.type === 'percentage' && coupon.value === 10) {
                        activePromoCoupons[code] = { type: 'percentage', value: 10 };
                    }
                });
            } catch (error) {
                showToast('تعذر تحميل كوبونات اختبار المنتجات المحفوظة.', 'error');
            }
        }

        // استعادة تفضيل العملة وأسعار التحويل التجريبية المحفوظة محلياً.
        function loadCurrencySettings() {
            try {
                const rawSettings = localStorage.getItem(currencyStorageKey);
                const settings = JSON.parse(rawSettings || '{}');
                if (settings.rates && typeof settings.rates === 'object') {
                    Object.keys(exchangeRates).forEach(code => {
                        const rate = Number(settings.rates[code]);
                        if (Number.isFinite(rate) && rate >= 0.000001 && rate <= 1000) exchangeRates[code] = rate;
                    });
                }
                selectedCurrency = Object.prototype.hasOwnProperty.call(exchangeRates, settings.currency)
                    ? settings.currency
                    : 'EGP';
                if (!rawSettings) {
                    localStorage.setItem(currencyStorageKey, JSON.stringify({
                        currency: selectedCurrency,
                        rates: exchangeRates,
                        ratesAreDemoValues: true
                    }));
                }
            } catch (error) {
                selectedCurrency = 'EGP';
                showToast('تعذر قراءة تفضيل العملة؛ تم استخدام الجنيه المصري.', 'error');
            }
        }

        // تنسيق أي مبلغ مخزن بالجنيه المصري وفق العملة المختارة ومعدل التحويل المحلي.
        function formatMoneyParts(amountEgp) {
            const safeAmount = Number.isFinite(Number(amountEgp)) ? Number(amountEgp) : 0;
            const convertedAmount = safeAmount * exchangeRates[selectedCurrency];
            const formattedAmount = new Intl.NumberFormat('ar-EG', {
                maximumFractionDigits: selectedCurrency === 'EGP' ? 0 : 2
            }).format(convertedAmount);
            return { amount: formattedAmount, symbol: currencySymbols[selectedCurrency] };
        }

        function formatMoney(amountEgp) {
            const { amount, symbol } = formatMoneyParts(amountEgp);
            return `\u2066${amount}\u00a0${symbol}\u2069`;
        }

        function renderMoney(amountEgp, className = '') {
            const { amount, symbol } = formatMoneyParts(amountEgp);
            return `<bdi dir="ltr" class="inline-flex items-baseline gap-1 whitespace-nowrap ${className}"><span>${escapeHtml(amount)}</span><span>${escapeHtml(symbol)}</span></bdi>`;
        }

        function getProductDiscountPercentage(product) {
            const currentPrice = Number(product?.price);
            const previousPrice = Number(product?.oldPrice);
            if (!Number.isFinite(currentPrice) || currentPrice <= 0 ||
                !Number.isFinite(previousPrice) || previousPrice <= currentPrice) return 0;
            return Math.floor(((previousPrice - currentPrice) / previousPrice) * 100);
        }

        function renderProductPromotionBadge(product, className = '') {
            const discount = getProductDiscountPercentage(product);
            if (discount > 0) {
                return `<span class="product-discount-badge ${className}">خصم ${discount.toLocaleString('ar-EG')}٪</span>`;
            }
            return product.isDeal
                ? `<span class="product-offer-badge ${className}">عرض خاص</span>`
                : '';
        }

        // استعادة حملة التخفيض من التخزين المحلي أو بدء مؤقت جديد لأول زيارة فقط.
        function loadFlashSaleState() {
            try {
                const rawState = localStorage.getItem(flashSaleStorageKey);
                if (!rawState) {
                    const startedAt = Date.now();
                    flashSaleState = { startedAt, endsAt: startedAt + flashSaleDurationMs, expired: false };
                    localStorage.setItem(flashSaleStorageKey, JSON.stringify(flashSaleState));
                    return;
                }
                const savedState = JSON.parse(rawState);
                if (!savedState || !Number.isFinite(savedState.startedAt) ||
                    !Number.isFinite(savedState.endsAt) || savedState.endsAt <= savedState.startedAt) {
                    throw new Error('Invalid flash sale state');
                }
                flashSaleState = {
                    startedAt: savedState.startedAt,
                    endsAt: savedState.endsAt,
                    expired: savedState.expired === true || savedState.endsAt <= Date.now()
                };
                if (flashSaleState.expired && savedState.expired !== true) {
                    localStorage.setItem(flashSaleStorageKey, JSON.stringify(flashSaleState));
                }
            } catch (error) {
                showToast('تعذر قراءة مؤقت العرض؛ بدأنا حملة جديدة محفوظة محلياً.', 'error');
                const startedAt = Date.now();
                flashSaleState = { startedAt, endsAt: startedAt + flashSaleDurationMs, expired: false };
                try {
                    localStorage.setItem(flashSaleStorageKey, JSON.stringify(flashSaleState));
                } catch (storageError) {
                    showToast('تعذر حفظ مدة العرض؛ سيعمل المؤقت لهذه الجلسة فقط.', 'error');
                }
            }
        }


        // ملاحظة: الحملات المحلية لا تغير سعر المنتج؛ السعر المصدر الوحيد هو product.price.
        function isFlashSaleActive() {
            return !flashSaleState.expired && flashSaleState.endsAt > Date.now();
        }

        // إرجاع السعر الحالي للمنتج مع خصم الحملة للمنتجات المميزة فقط.
        function getEffectiveProductPrice(productOrId) {
            const product = typeof productOrId === 'number'
                ? productsData.find(entry => entry.id === productOrId)
                : productOrId;
            if (!product) return 0;
            return Number(product.price) || 0;
        }

        // عزل السعر عن اتجاه الصفحة وإخفاء السعر السابق ما لم يوجد خصم حقيقي.
        function renderProductPrice(product, className = 'text-base') {
            const discount = getProductDiscountPercentage(product);
            return `<div class="${className} flex flex-wrap items-baseline gap-x-2 gap-y-1 font-black text-amazon-navy">
                <strong>${renderMoney(product.price)}</strong>
                ${discount > 0 ? `<del class="text-xs font-normal text-gray-600">${renderMoney(product.oldPrice)}</del>` : ''}
            </div>`;
        }

        function getProductAvailability(product) {
            const stock = Number(product?.stock);
            if (!Number.isFinite(stock) || stock <= 0) {
                return { label: 'نفد المخزون', className: 'product-stock-out' };
            }
            if (stock <= 5) {
                return { label: `متوفر — ${stock.toLocaleString('ar-EG')} فقط`, className: 'product-stock-low' };
            }
            return { label: 'متوفر', className: 'product-stock-ready' };
        }

        function renderProductIdentity(product) {
            const availability = getProductAvailability(product);
            return `<div class="product-identity" dir="rtl">
                <span class="product-sku">رمز المنتج: <bdi dir="ltr">${escapeHtml(String(product.sku || product.id))}</bdi></span>
                <span class="product-stock-status ${availability.className}">
                    <span aria-hidden="true"></span>${availability.label}
                </span>
            </div>`;
        }

        function renderProductSourceDetails(product) {
            const links = [
                ['مصدر الصورة والموديل', product.imageSourceUrl],
                ['مصدر السعر', product.priceSourceUrl]
            ].filter(([, url]) => isSafeProductImageUrl(url));
            const checkedAt = /^\d{4}-\d{2}-\d{2}$/.test(String(product.priceVerifiedAt || ''))
                ? new Date(`${product.priceVerifiedAt}T00:00:00`).toLocaleDateString('ar-EG')
                : '';
            if (!links.length && !checkedAt) return '';
            return `<div class="flex flex-wrap items-center gap-x-3 gap-y-1 text-[10px] text-gray-500">
                ${links.map(([label, url]) => `<a href="${escapeHtml(url)}" target="_blank" rel="noopener noreferrer" class="font-bold text-amazon-blueLink hover:underline">${label}</a>`).join('')}
                ${checkedAt ? `<span>تاريخ التحقق من السعر: ${escapeHtml(checkedAt)}</span>` : ''}
            </div>`;
        }

        // تحديث عداد العرض وحالة الحملة، وإعادة الأسعار لكل واجهات المتجر عند انتهائها.
        function updateFlashSaleDisplay() {
            const timer = document.getElementById('dealTimer');
            const status = document.getElementById('flashSaleStatus');
            const remainingMs = Math.max(0, flashSaleState.endsAt - Date.now());
            if (timer) {
                const seconds = Math.floor(remainingMs / 1000);
                const hours = Math.floor(seconds / 3600);
                const minutes = Math.floor((seconds % 3600) / 60);
                const remainder = seconds % 60;
                timer.textContent = [hours, minutes, remainder].map(value => String(value).padStart(2, '0')).join(':');
            }
            if (status) {
                status.textContent = isFlashSaleActive()
                    ? `خصم ${flashSaleDiscountPercent}٪ على المنتجات المميزة`
                    : 'انتهى العرض الخاطف';
                status.className = isFlashSaleActive()
                    ? 'rounded-full bg-red-50 px-2.5 py-1 text-[10px] font-black text-red-700'
                    : 'rounded-full bg-gray-100 px-2.5 py-1 text-[10px] font-black text-gray-600';
            }
            const timerLabel = document.getElementById('dealTimer')?.parentElement;
            if (timerLabel && !isFlashSaleActive()) {
                timerLabel.innerHTML = '<i class="fa-regular fa-clock ml-1"></i> انتهى العرض الخاطف';
            }
        }

        // إنهاء العرض مرة واحدة وتحديث البطاقات والسلة والدفع والأسعار المفتوحة.
        function expireFlashSale() {
            if (flashSaleState.expired) return;
            flashSaleState.expired = true;
            try {
                localStorage.setItem(flashSaleStorageKey, JSON.stringify(flashSaleState));
            } catch (error) {
                showToast('انتهى العرض، لكن تعذر حفظ حالة انتهاء المؤقت.', 'error');
            }
            renderHomeFeatured();
            renderHorizontalDeals();
            renderWishlistPage();
            renderRecommendations();
            filterProducts();
            updateCartUI();
            updateCheckoutTotals();
            if (currentProductModalId !== null) openProductModal(currentProductModalId);
            if (!document.getElementById('compareModal').classList.contains('hidden')) openCompareModal();
            updateFlashSaleDisplay();
            showToast('انتهى العرض الخاطف وعادت الأسعار الأساسية.', 'info');
        }

        // تحديث العملة المفضلة وإعادة رسم واجهات المتجر دون تغيير القيم الأساسية بالجنيه.
        function setStoreCurrency(currency) {
            if (!Object.prototype.hasOwnProperty.call(exchangeRates, currency)) {
                showToast('العملة المحددة غير مدعومة.', 'error');
                updateCurrencySelector();
                return;
            }
            try {
                localStorage.setItem(currencyStorageKey, JSON.stringify({
                    currency,
                    rates: exchangeRates,
                    ratesAreDemoValues: true
                }));
                selectedCurrency = currency;
                updateCurrencySelector();
                renderHomeFeatured();
                renderHorizontalDeals();
                renderWishlistPage();
                renderRecommendations();
                filterProducts();
                updateCartUI();
                renderOrdersHistory();
                renderAdminDashboard();
                updateCheckoutTotals();
                if (currentProductModalId !== null) openProductModal(currentProductModalId);
                if (currentInvoiceOrder && !document.getElementById('invoiceModal').classList.contains('hidden')) {
                    showDigitalInvoice(currentInvoiceOrder);
                }
                if (!document.getElementById('compareModal').classList.contains('hidden')) {
                    document.querySelectorAll('#compareModalContent [data-price-egp]').forEach(element => {
                        element.textContent = formatMoney(Number(element.dataset.priceEgp));
                    });
                    const advice = document.querySelector('#aiRecommendationBox [data-price-egp]');
                    if (advice) advice.textContent = formatMoney(Number(advice.dataset.priceEgp));
                }
                showToast(`تم تغيير العملة إلى ${currencyNames[currency]}. أسعار التحويل تجريبية وثابتة.`);
            } catch (error) {
                showToast('تعذر حفظ العملة المختارة أو تحديث الأسعار.', 'error');
            }
        }

        // إظهار العملة الحالية في محدد الرأس.
        function updateCurrencySelector() {
            const selector = document.getElementById('currencySelect');
            if (selector) selector.value = selectedCurrency;
            const priceRange = document.getElementById('priceRange');
            if (priceRange) updatePriceLabel(priceRange.value);
        }

        // استعادة ما إذا كان زائر هذا المتصفح قد استخدم عجلة الحظ مسبقاً.
        function loadSpinState() {
            try {
                spinWheelSeen = localStorage.getItem(spinWheelSeenStorageKey) === 'true';
                const savedState = JSON.parse(localStorage.getItem(spinStateStorageKey) || 'null');
                if (savedState && savedState.used === true && typeof savedState.code === 'string') {
                    spinState = { used: true, code: savedState.code };
                }
                pendingSpinCoupon = localStorage.getItem(pendingSpinCouponStorageKey) || '';
            } catch (error) {
                spinState = { used: false, code: '' };
                pendingSpinCoupon = '';
                showToast('تعذر استعادة حالة عجلة الخصومات.', 'error');
            }
        }

        // فتح النافذة الترويجية مع منع إعادة تدوير العجلة بعد استهلاك المحاولة.
        function openSpinWheel() {
            const modal = document.getElementById('spinWheelModal');
            if (!modal) return;
            spinWheelSeen = true;
            try {
                localStorage.setItem(spinWheelSeenStorageKey, 'true');
            } catch (error) {
                console.warn('Spin wheel seen state could not be saved:', error);
            }
            modal.classList.remove('hidden');
            const button = document.getElementById('spinWheelButton');
            const applyButton = document.getElementById('spinWheelApplyButton');
            if (spinState.used) {
                button.disabled = true;
                button.textContent = 'استخدمت محاولتك';
                document.getElementById('spinWheelResult').textContent =
                    spinState.code ? `كودك المحفوظ: ${spinState.code}` : 'تم استخدام محاولة العجلة على هذا المتصفح.';
                applyButton.classList.toggle('hidden', !spinState.code);
            }
        }

        // إغلاق نافذة العجلة دون حذف الكوبون الذي تم الفوز به.
        function closeSpinWheel() {
            document.getElementById('spinWheelModal')?.classList.add('hidden');
            spinWheelSeen = true;
            try {
                localStorage.setItem(spinWheelSeenStorageKey, 'true');
            } catch (error) {
                console.warn('Spin wheel dismissal could not be saved:', error);
            }
        }

        // تدوير العجلة مرة واحدة وحفظ المكافأة وكودها في التخزين المحلي.
        function spinDiscountWheel() {
            if (spinState.used) {
                showToast('تم استخدام محاولة عجلة الحظ على هذا المتصفح.', 'info');
                return;
            }
            const button = document.getElementById('spinWheelButton');
            button.disabled = true;
            const result = [
                { type: 'percentage', value: 5, label: 'خصم 5٪', codeType: '5' },
                { type: 'percentage', value: 15, label: 'خصم 15٪', codeType: '15' },
                { type: 'freeShipping', value: 0, label: 'شحن مجاني', codeType: 'SHIP' }
            ][Math.floor(Math.random() * 3)];
            const code = `SAQR-${result.codeType}-${Math.random().toString(36).slice(2, 7).toUpperCase()}`;
            try {
                activePromoCoupons[code] = { type: result.type, value: result.value };
                const savedCoupons = Object.fromEntries(Object.entries(activePromoCoupons)
                    .filter(([couponCode]) => /^SAQR-(5|15|SHIP)-[A-Z0-9]{5}$/.test(couponCode)));
                localStorage.setItem(promoCouponStorageKey, JSON.stringify(savedCoupons));
                localStorage.setItem(spinStateStorageKey, JSON.stringify({ used: true, code }));
                spinState = { used: true, code };

                const disk = document.getElementById('spinWheelDisk');
                disk.style.setProperty('--wheel-rotation', `${1800 + 300 - (result.codeType === '5' ? 0 : result.codeType === '15' ? 120 : 240)}deg`);
                disk.classList.add('is-spinning');
                setTimeout(() => {
                    document.getElementById('spinWheelResult').textContent = `مبروك! ربحت ${result.label}. كودك: ${code}`;
                    document.getElementById('spinWheelApplyButton').classList.remove('hidden');
                    button.textContent = 'تم تدوير العجلة';
                    showToast(`مبروك! ربحت ${result.label}.`);
                }, 4300);
            } catch (error) {
                delete activePromoCoupons[code];
                button.disabled = false;
                showToast('تعذر حفظ نتيجة العجلة. تحقق من مساحة التخزين وحاول مجدداً.', 'error');
            }
        }

        // تطبيق جائزة العجلة على الحساب النشط أو حفظها لحين تسجيل الدخول.
        function applySpinWheelCoupon() {
            if (!spinState.code || !activePromoCoupons[spinState.code]) {
                showToast('لا يوجد كوبون صالح للتطبيق.', 'error');
                return;
            }
            try {
                if (!activeUser) {
                    localStorage.setItem(pendingSpinCouponStorageKey, spinState.code);
                    pendingSpinCoupon = spinState.code;
                    showToast('تم حفظ الكوبون؛ سجّل الدخول لربطه بسلتك.', 'info');
                    closeSpinWheel();
                    navigateTo('crm');
                    return;
                }
                if (!saveStoreData({ profile: { appliedCouponCode: spinState.code } })) return;
                appliedCouponCode = spinState.code;
                pendingSpinCoupon = '';
                localStorage.removeItem(pendingSpinCouponStorageKey);
                document.getElementById('couponCodeInput').value = spinState.code;
                document.getElementById('applyCouponButton').textContent = 'إزالة';
                document.getElementById('couponStatus').textContent = `تم ربط الجائزة ${spinState.code} بحسابك.`;
                updateCartUI();
                updateCheckoutTotals();
                closeSpinWheel();
                showToast('تم تطبيق جائزة العجلة على حسابك.');
            } catch (error) {
                showToast('تعذر ربط الكوبون بالحساب. حاول مرة أخرى.', 'error');
            }
        }

        // الانتقال إلى الصفحة المطلوبة وتحديث قائمة المفضلة عند فتحها.
        function navigateTo(pageId) {
            const appPage = document.body.dataset.appPage || 'store';
            const pageOwner = {
                home: 'store',
                catalog: 'store',
                cart: 'store',
                crm: 'account',
                wishlist: 'account',
                trash: 'account',
                admin: 'admin',
                vip: 'features',
                albums: 'features',
                auctions: 'features',
                partners: 'features',
                recommendations: 'features'
            };
            const destination = pageOwner[pageId];
            if (destination && destination !== appPage) {
                const query = pageId === 'home' ? '' : `?view=${encodeURIComponent(pageId)}`;
                window.location.href = `./${destination === 'store' ? 'index' : destination}.html${query}`;
                return;
            }
            if (pageId === 'admin' && !isStoreAdmin()) {
                showToast('تتطلب لوحة الإدارة حساباً معتمداً بصلاحية Admin.', 'error');
                if (!firebaseAuthenticatedUser) openAuthModal();
                return;
            }
            document.querySelectorAll('.page-tab').forEach(tab => tab.classList.remove('active'));
            const page = document.getElementById(`page-${pageId}`);
            if (!page) {
                showToast('تعذر فتح الصفحة المطلوبة.', 'error');
                return;
            }
            stopProductSpeech();
            document.body.classList.toggle('admin-mode', pageId === 'admin');
            page.classList.add('active');
            if (pageId === 'home') {
                document.getElementById('page-home-content')?.classList.add('active');
            }
            if (pageId === 'wishlist') renderWishlistPage();
            if (pageId === 'admin') {
                renderAdminDashboard();
                window.loadAdminAds?.();
                window.loadAdminAlbums?.();
                window.loadAdminReferrals?.();
                loadAdminSubscriptions();
            }
            window.scrollTo({ top: 0, behavior: 'smooth' });
        }

        // التحقق من أن جلسة Firebase الحالية مخولة باستخدام وظائف الإدارة.
        function isStoreAdmin() {
            if (!firebaseAuthenticatedUser) {
                return false;
            }
            const email = String(firebaseAuthenticatedUser.email || '').trim().toLowerCase();
            const isPrimaryAdmin = email === PRIMARY_STORE_ADMIN_EMAIL;
            if (isPrimaryAdmin) return true;
            return Boolean(
                firebaseAuthenticatedUser.role === 'admin'
            );
        }

        // مزامنة جلسة Firebase مع ملف العميل الوارد من Firestore.
        function applyFirebaseStoreAuthState(authUser) {
            firebaseAuthenticatedUser = authUser || null;
            syncMobileAuthControls();
            syncLoginPromotionVisibility();
            const adminButton = document.getElementById('adminNavButton');
            const adminDropdownLink = document.querySelector('.admin-dropdown-link');
            const crmStatus = document.getElementById('crmFirebaseSessionStatus');
            const signOutButton = document.getElementById('crmSignOutButton');
            const adminAccessRequired = document.getElementById('adminAccessRequired');
            const adminAccessMessage = document.getElementById('adminAccessMessage');
            const profileForm = document.getElementById('crmProfileForm');
            const profileInputs = profileForm?.querySelectorAll('input') || [];
            const profileSubmit = document.getElementById('crmProfileSubmit');
            if (adminButton) adminButton.classList.toggle('hidden', !isStoreAdmin());
            if (adminDropdownLink) adminDropdownLink.classList.toggle('hidden', !isStoreAdmin());
            if (adminAccessRequired) adminAccessRequired.classList.toggle('hidden', isStoreAdmin());
            if (adminAccessMessage) {
                adminAccessMessage.textContent = firebaseAuthenticatedUser
                    ? 'هذا الحساب لا يملك صلاحية إدارة المتجر.'
                    : 'سجّل الدخول بحساب إداري معتمد للمتابعة.';
            }
            if (isStoreAdmin() && adminButton) {
                adminButton.classList.remove('hidden');
                adminButton.style.display = '';
            }
            if (crmStatus) {
                crmStatus.textContent = firebaseAuthenticatedUser
                    ? `الجلسة نشطة باسم ${firebaseAuthenticatedUser.displayName || firebaseAuthenticatedUser.email || 'زائر'}${firebaseAuthenticatedUser.profileLoaded ? ' — الملف متصل بـ Firestore.' : ' — جارٍ تحميل الملف السحابي...'}`
                    : 'لا توجد جلسة نشطة. سجّل الدخول أو أنشئ حساباً للمتابعة.';
            }
            if (signOutButton) signOutButton.classList.toggle('hidden', !firebaseAuthenticatedUser);
            profileInputs.forEach(input => { input.disabled = !firebaseAuthenticatedUser; });
            if (profileSubmit) profileSubmit.disabled = !firebaseAuthenticatedUser;
            const editName = document.getElementById('crmEditName');
            const editPhone = document.getElementById('crmEditPhone');
            const editAddress = document.getElementById('crmEditAddress');
            const profileMessage = document.getElementById('crmProfileMessage');
            if (editName) editName.value = authUser?.displayName || '';
            if (editPhone) editPhone.value = authUser?.phoneNumber || '';
            if (editAddress) editAddress.value = authUser?.address || '';
            if (profileMessage) profileMessage.textContent = authUser
                ? (authUser.profileLoaded ? 'بيانات الملف تُحمّل من حسابك السحابي.' : 'جارٍ مزامنة ملفك مع Firestore...')
                : 'يلزم تسجيل الدخول لتعديل الملف السحابي.';

            if (!firebaseAuthenticatedUser) {
                if (activeUser) {
                    resetActiveUserState();
                    renderActiveUserUI();
                    renderLoyaltyUI();
                    renderOrdersHistory();
                    updateTrashUI();
                    updateCartUI();
                }
                const ordersList = document.getElementById('ordersHistoryList');
                if (ordersList) ordersList.innerHTML = '<p class="rounded border border-dashed p-5 text-center text-xs text-gray-500">سجّل الدخول لعرض الطلبات المحفوظة في حسابك السحابي.</p>';
                if (document.getElementById('page-admin')?.classList.contains('active')) {
                    if (document.body.dataset.appPage === 'admin') {
                        document.getElementById('page-admin').classList.remove('active');
                    } else {
                        navigateTo('home');
                    }
                }
                return;
            }

            if (activeUser?.firebaseUid && activeUser.firebaseUid !== firebaseAuthenticatedUser.uid) {
                resetActiveUserState();
            }
            const profileId = `firebase-${firebaseAuthenticatedUser.uid}`;
            const savedProfile = usersById[profileId];
            const hasRemoteCart = Array.isArray(firebaseAuthenticatedUser.cart);
            const hasRemoteTrash = Array.isArray(firebaseAuthenticatedUser.trash);
            const name = firebaseAuthenticatedUser.displayName ||
                firebaseAuthenticatedUser.email?.split('@')[0] || 'عميل متجر صقر العرب';
            const profile = {
                id: profileId,
                name,
                photoURL: firebaseAuthenticatedUser.photoURL || savedProfile?.photoURL || '',
                phone: firebaseAuthenticatedUser.profileLoaded
                    ? firebaseAuthenticatedUser.phoneNumber
                    : (firebaseAuthenticatedUser.phoneNumber || savedProfile?.phone || ''),
                email: firebaseAuthenticatedUser.email || savedProfile?.email || '',
                address: firebaseAuthenticatedUser.profileLoaded
                    ? firebaseAuthenticatedUser.address
                    : (savedProfile?.address || ''),
                cart: hasRemoteCart
                    ? validateStoredCart(firebaseAuthenticatedUser.cart)
                    : savedProfile?.cart || [],
                trash: hasRemoteTrash
                    ? validateStoredCart(firebaseAuthenticatedUser.trash)
                    : savedProfile?.trash || [],
                loyaltyPoints: savedProfile?.loyaltyPoints || 0,
                appliedLoyaltyPoints: savedProfile?.appliedLoyaltyPoints === true,
                wishlist: savedProfile?.wishlist || [],
                priceAlerts: savedProfile?.priceAlerts || [],
                notifications: savedProfile?.notifications || [],
                orders: [],
                appliedCouponCode: savedProfile?.appliedCouponCode || '',
                firebaseUid: firebaseAuthenticatedUser.uid
            };
            usersById = { ...usersById, [profileId]: profile };
            activateUserState(profileId);
            try {
                localStorage.setItem(loyaltyStorageKey, JSON.stringify({ activeUserId: profileId, users: usersById }));
            } catch (error) {
                showToast('تم تسجيل الدخول، لكن تعذر حفظ بعض تفضيلات التسوق على هذا الجهاز.', 'warning');
            }
            renderActiveUserUI();
            syncLoginPromotionVisibility();
            renderLoyaltyUI();
            ordersHistory = [];
            persistedOrders = [];
            renderOrdersHistory();
            updateTrashUI();
            updateCartUI();
            if (firebaseAuthenticatedUser.profileLoaded && (!hasRemoteCart || !hasRemoteTrash)) {
                syncFirebaseStoreItems(profileId, cart, trash);
            }
            if (isStoreAdmin()) renderAdminDashboard();
            if (document.body.dataset.appPage === 'admin' && isStoreAdmin()) navigateTo('admin');
        }

        // حفظ بيانات ملف العميل مباشرةً في مستند Firebase المرتبط بحسابه.
        async function saveFirebaseProfile(event) {
            event.preventDefault();
            const message = document.getElementById('crmProfileMessage');
            const submit = document.getElementById('crmProfileSubmit');
            if (!firebaseAuthenticatedUser) {
                message.textContent = 'سجّل الدخول أولاً لحفظ الملف السحابي.';
                return;
            }
            submit.disabled = true;
            message.textContent = 'جارٍ حفظ الملف في Firestore...';
            try {
                const updates = {
                    displayName: document.getElementById('crmEditName').value.trim(),
                    phoneNumber: document.getElementById('crmEditPhone').value.trim(),
                    address: document.getElementById('crmEditAddress').value.trim()
                };
                const avatarInput = document.getElementById('crmEditAvatar');
                const avatarFile = avatarInput?.files?.[0];
                if (avatarFile) {
                    updates.photoURL = await compressVipReceipt(avatarFile);
                }
                await window.updateFirestoreUserProfile(updates);
                if (updates.photoURL) {
                    firebaseAuthenticatedUser = { ...firebaseAuthenticatedUser, photoURL: updates.photoURL };
                    if (activeUser) {
                        activeUser = { ...activeUser, photoURL: updates.photoURL };
                        usersById[activeUserId] = activeUser;
                        saveStoreData();
                        renderActiveUserUI();
                    }
                }
                message.textContent = 'تم حفظ ملف العميل في Firestore.';
            } catch (error) {
                console.error('Firebase customer profile update failed:', error);
                message.textContent = error.message || 'تعذر حفظ الملف السحابي. حاول مرة أخرى.';
            } finally {
                submit.disabled = !firebaseAuthenticatedUser;
            }
        }
        window.saveFirebaseProfile = saveFirebaseProfile;

        // استقبال تغييرات حالة المصادقة المرسلة من Firebase SDK.
        window.addEventListener('alnadam:firebase-auth-state', event => {
            applyFirebaseStoreAuthState(event.detail || null);
        });

        // تحديث سجل الطلبات المعروض من الاشتراك الحي في Firestore.
        window.addEventListener('alnadam:firestore-user-orders', event => {
            if (!firebaseAuthenticatedUser || event.detail?.uid !== firebaseAuthenticatedUser.uid) return;
            if (event.detail.error) {
                const container = document.getElementById('ordersHistoryList');
                if (container) container.innerHTML = '<p class="rounded border border-red-200 bg-red-50 p-5 text-center text-xs text-red-700">تعذر تحميل سجل الطلبات من Firestore.</p>';
                return;
            }
            persistedOrders = event.detail.orders;
            ordersHistory = [...persistedOrders];
            if (activeUser?.firebaseUid === firebaseAuthenticatedUser.uid) {
                activeUser = { ...activeUser, orders: [...persistedOrders] };
                usersById[activeUserId] = activeUser;
            }
            renderOrdersHistory();
        });

        // إنشاء زر قلب يوضح حالة المنتج في مفضلة الحساب النشط.
        function renderWishlistButton(productId, className = '') {
            const isSaved = wishlistProductIds.includes(productId);
            return `<button type="button" onclick="event.stopPropagation(); toggleWishlist(${productId})" aria-label="${isSaved ? 'إزالة من المفضلة' : 'إضافة إلى المفضلة'}" aria-pressed="${isSaved}" class="inline-flex items-center justify-center rounded-full bg-white/95 text-emerald-600 shadow hover:scale-105 transition ${className}">
                <i class="fa-${isSaved ? 'solid' : 'regular'} fa-heart"></i>
            </button>`;
        }

        // تحديث عداد المفضلة في شريط التنقل بحسب المستخدم الحالي.
        function renderWishlistBadge() {
            const badge = document.getElementById('wishlistBadge');
            if (badge) badge.textContent = activeUser ? wishlistProductIds.length.toLocaleString('ar-EG') : '0';
        }

        // إضافة منتج للمفضلة أو إزالته مع حفظ القائمة داخل ملف الحساب النشط.
        function toggleWishlist(productId) {
            try {
                if (!activeUser || !activeUserId) {
                    showToast('سجّل الدخول أولاً لحفظ المنتجات في قائمتك الخاصة.', 'info');
                    navigateTo('crm');
                    return;
                }
                if (!productsData.some(product => product.id === productId)) {
                    showToast('تعذر العثور على المنتج المطلوب.', 'error');
                    return;
                }

                const isSaved = wishlistProductIds.includes(productId);
                const nextWishlist = isSaved
                    ? wishlistProductIds.filter(id => id !== productId)
                    : [...wishlistProductIds, productId];
                if (!saveStoreData({ wishlistItems: nextWishlist })) return;
                wishlistProductIds = nextWishlist;
                renderWishlistBadge();
                renderWishlistPage();
                renderHomeFeatured();
                renderHorizontalDeals();
                renderPaginatedGrid();
                if (currentProductModalId !== null) {
                    renderProductReviews(currentProductModalId);
                    const modalWishlist = document.getElementById('productWishlistToggle');
                    if (modalWishlist) modalWishlist.innerHTML = renderWishlistButton(currentProductModalId, 'h-9 w-9');
                }
                showToast(isSaved ? 'تمت إزالة المنتج من المفضلة.' : 'تمت إضافة المنتج إلى المفضلة.');
            } catch (error) {
                showToast('تعذر تحديث قائمة المفضلة. حاول مرة أخرى.', 'error');
            }
        }

        // عرض المنتجات المحفوظة للحساب الحالي مع اختصار الإضافة إلى السلة.
        function renderWishlistPage() {
            try {
                const grid = document.getElementById('wishlistItemsGrid');
                const count = document.getElementById('wishlistCount');
                if (!grid || !count) return;
                renderWishlistBadge();
                if (!activeUser) {
                    count.textContent = '0 منتجات';
                    grid.innerHTML = `
                        <div class="col-span-full rounded-lg border border-dashed p-8 text-center">
                            <i class="fa-solid fa-user-lock text-3xl text-gray-500"></i>
                            <p class="mt-2 font-bold text-gray-600">سجّل الدخول لعرض قائمتك الخاصة.</p>
                            <button type="button" onclick="navigateTo('crm')" class="mt-3 rounded bg-amazon-navy px-4 py-2 text-xs font-bold text-white">الذهاب إلى حسابي</button>
                        </div>`;
                    return;
                }

                const products = wishlistProductIds
                    .map(id => productsData.find(product => product.id === id))
                    .filter(Boolean);
                count.textContent = `${products.length.toLocaleString('ar-EG')} منتجات`;
                if (products.length === 0) {
                    grid.innerHTML = '<p class="col-span-full py-10 text-center text-sm text-gray-500">قائمة المفضلة فارغة. أضف إليها منتجات من الكتالوج.</p>';
                    return;
                }
                grid.innerHTML = products.map(product => `
                    <article class="rounded-lg border bg-white p-4 shadow-sm">
                        <div class="relative">
                            <button type="button" onclick="openProductModal(${product.id})" class="block w-full" aria-label="عرض ${escapeHtml(product.name)}">
                                <img src="${escapeHtml(product.img)}" alt="${escapeHtml(product.name)}" class="mx-auto h-36 max-w-full object-contain">
                            </button>
                            <div class="absolute left-1 top-1">${renderWishlistButton(product.id, 'h-9 w-9')}</div>
                        </div>
                        <button type="button" onclick="openProductModal(${product.id})" class="mt-2 text-right text-sm font-bold text-amazon-navy hover:text-amazon-blueLink">${escapeHtml(product.name)}</button>
                        <p class="mt-1 text-xs text-gray-500">${escapeHtml(product.specs)}</p>
                        ${renderProductPrice(product, 'mt-2 text-sm')}
                        <div class="mt-2">${renderPriceAlertButton(product.id, true)}</div>
                        <button type="button" onclick="addToCart(${product.id})" ${product.stock <= 0 ? 'disabled' : ''} class="mt-3 w-full rounded bg-amazon-yellow px-3 py-2 text-xs font-bold text-amazon-navy hover:bg-amazon-orange disabled:cursor-not-allowed disabled:opacity-50">
                            <i class="fa-solid fa-cart-plus ml-1"></i> ${product.stock > 0 ? 'أضف إلى السلة' : 'نفدت الكمية'}
                        </button>
                    </article>
                `).join('');
            } catch (error) {
                showToast('تعذر عرض قائمة المفضلة.', 'error');
            }
        }

        function readRecentlyViewedProductIds() {
            try {
                const stored = localStorage.getItem(recentlyViewedStorageKey);
                if (!stored) return [];
                const parsed = JSON.parse(stored);
                if (!Array.isArray(parsed)) throw new TypeError('Recently viewed product history is not an array');
                return [...new Set(parsed
                    .map(Number)
                    .filter(id => Number.isSafeInteger(id) && productsData.some(product => product.id === id)))]
                    .slice(0, 8);
            } catch (error) {
                console.error('Recently viewed product history could not be read:', error);
                return [];
            }
        }

        function renderRecentlyViewedProducts() {
            const section = document.getElementById('recentlyViewedSection');
            const grid = document.getElementById('recentlyViewedGrid');
            if (!section || !grid) return;

            const products = recentlyViewedProductIds
                .map(id => productsData.find(product => product.id === id))
                .filter(Boolean);
            section.classList.toggle('hidden', products.length === 0);
            if (products.length === 0) {
                grid.innerHTML = '';
                return;
            }

            grid.innerHTML = products.map(product => `
                <article class="recently-viewed-card">
                    <div class="recently-viewed-card-media">
                        <button type="button" onclick="openProductModal(${product.id})" aria-label="عرض ${escapeHtml(product.name)}">
                            <img src="${escapeHtml(product.img)}" alt="${escapeHtml(product.name)}" loading="lazy">
                        </button>
                        ${renderWishlistButton(product.id, 'h-9 w-9')}
                    </div>
                    <div class="recently-viewed-card-body">
                        <span class="recently-viewed-brand">${escapeHtml(product.brand || 'صقر العرب')}</span>
                        <button type="button" onclick="openProductModal(${product.id})" class="recently-viewed-title">${escapeHtml(product.name)}</button>
                        <div class="recently-viewed-price">${renderProductPrice(product, 'text-sm')}</div>
                        <button type="button" onclick="addToCart(${product.id})" ${product.stock <= 0 ? 'disabled' : ''} class="recently-viewed-cart-button">
                            <i class="fa-solid fa-cart-plus" aria-hidden="true"></i>
                            ${product.stock > 0 ? 'أضف إلى السلة' : 'نفدت الكمية'}
                        </button>
                    </div>
                </article>
            `).join('');
        }

        function rememberRecentlyViewedProduct(productId) {
            recentlyViewedProductIds = [
                productId,
                ...recentlyViewedProductIds.filter(id => id !== productId)
            ].slice(0, 8);
            renderRecentlyViewedProducts();
            try {
                localStorage.setItem(recentlyViewedStorageKey, JSON.stringify(recentlyViewedProductIds));
            } catch (error) {
                console.error('Recently viewed product history could not be saved:', error);
                showToast('تعذر حفظ المنتجات التي شاهدتها على هذا الجهاز.', 'error');
            }
        }

        function clearRecentlyViewedProducts() {
            try {
                localStorage.removeItem(recentlyViewedStorageKey);
            } catch (error) {
                console.error('Recently viewed product history could not be cleared:', error);
                showToast('تعذر مسح سجل المنتجات التي شاهدتها.', 'error');
                return;
            }
            recentlyViewedProductIds = [];
            renderRecentlyViewedProducts();
            showToast('تم مسح سجل المنتجات التي شاهدتها.');
        }

        // عرض المنتجات المميزة مع زر حفظ سريع في المفضلة.
        function renderHomeFeatured() {
            const container = document.getElementById('homeFeaturedGrid');
            if (!container) return;
            renderRecentlyViewedProducts();
            renderHomeScreenPromo();
            const featured = productsData.slice(0, 4);
            container.innerHTML = featured.map(product => {
                const summary = getProductRatingSummary(product);
                const discount = getProductDiscountPercentage(product);
                const soldCount = productSalesById[product.id];
                const soldLabel = Number.isSafeInteger(soldCount)
                    ? `تم بيع ${soldCount}+`
                    : productSalesFetchedAt[product.id]
                        ? 'تعذر تحميل المبيعات'
                        : 'جارٍ تحميل المبيعات...';
                return `
                <article class="premium-product-card flex min-w-0 flex-col justify-between">
                    <div>
                        <div class="relative h-[220px] overflow-hidden bg-gradient-to-b from-gray-50 to-white p-1 sm:h-[240px]">
                            <button type="button" onclick="openProductModal(${product.id})" class="flex h-full w-full items-center justify-center" aria-label="عرض سريع لـ ${escapeHtml(product.name)}">
                                <img src="${escapeHtml(product.img)}" alt="${escapeHtml(product.name)}" class="premium-card-image max-h-full max-w-full object-contain">
                            </button>
                            ${renderProductPromotionBadge(product, 'absolute right-3 top-3')}
                            <div class="absolute left-3 top-3">${renderWishlistButton(product.id, 'h-10 w-10')}</div>
                            <div class="premium-card-actions absolute inset-x-3 bottom-3 flex gap-2">
                                <button type="button" onclick="openProductModal(${product.id})" class="min-h-11 flex-1 rounded-lg bg-amazon-navy px-2 text-xs font-black text-white shadow-lg transition hover:bg-amazon-lightNavy"><i class="fa-solid fa-eye ml-1 text-amazon-yellow"></i>عرض سريع</button>
                                <button type="button" onclick="addToCompare(${product.id}, this)" class="flex min-h-11 items-center justify-center gap-1.5 rounded-lg bg-white px-3 text-[11px] font-black text-amazon-navy shadow-lg transition hover:bg-emerald-50" aria-label="إضافة ${escapeHtml(product.name)} إلى المقارنة">
                                    <i class="fa-solid fa-code-compare text-amazon-orange"></i>إضافة للمقارنة
                                </button>
                            </div>
                        </div>
                        <div class="space-y-3 p-4 sm:p-5">
                            <h3 onclick="openProductModal(${product.id})" class="line-clamp-2 min-h-10 cursor-pointer text-sm font-black leading-5 text-amazon-navy transition hover:text-amazon-blueLink">${escapeHtml(product.name)}</h3>
                            ${renderProductIdentity(product)}
                            <p class="line-clamp-1 text-xs text-gray-500">${escapeHtml(product.specs)}</p>
                            <div class="premium-card-rating flex items-center gap-2 text-emerald-500">
                                <i class="fa-solid fa-star"></i>
                                <strong class="text-sm text-gray-800">${summary.rating}</strong>
                                <span class="text-[11px] text-gray-600">(${summary.count})</span>
                            </div>
                            <div class="premium-card-price">${renderProductPrice(product, 'text-xl sm:text-2xl')}</div>
                            <div class="flex items-center justify-between gap-2 border-t border-gray-100 pt-3">
                                <span data-product-sales-count="${product.id}" class="text-[11px] font-bold text-gray-500">${soldLabel}</span>
                                <div class="h-1.5 max-w-28 flex-1 overflow-hidden rounded-full bg-gray-100"><span data-product-sales-progress="${product.id}" class="block h-full rounded-full bg-[#1E3A8A]" style="width:${Number.isSafeInteger(soldCount) ? Math.min(92, soldCount ? 35 + soldCount % 58 : 0) : 0}%"></span></div>
                            </div>
                            <div>${renderPriceAlertButton(product.id, true)}</div>
                        </div>
                    </div>
                    <div class="p-4 pt-0 sm:p-5 sm:pt-0">
                        <button type="button" onclick="addToCart(${product.id})" ${product.stock <= 0 ? 'disabled' : ''} class="flex min-h-12 w-full items-center justify-center gap-2 rounded-lg bg-amazon-yellow px-4 text-sm font-black text-amazon-navy shadow-md transition hover:-translate-y-0.5 hover:bg-amazon-orange disabled:cursor-not-allowed disabled:opacity-50">
                            <i class="fa-solid fa-cart-plus"></i>${product.stock > 0 ? 'أضف إلى السلة' : 'نفدت الكمية'}
                        </button>
                    </div>
                </article>
            `}).join('');
            featured.forEach(product => loadProductSalesCount(product.id));
        }

        // عرض الصفقات الأفقية وإتاحة حفظ كل صفقة في قائمة المفضلة.
        function renderHomeScreenPromo() {
            const card = document.getElementById('homeScreenPromoCard');
            const content = document.getElementById('homeScreenPromoContent');
            if (!card || !content) return;
            const screenNamePattern = /(شاش|monitor|display|شاشة|led|lcd|oled|ips|screen|تلفزيون|tv)/i;
            const screenExcludePattern = /(san.?disk|usb|فلاش|ميكرو|sd card|storage|ssd|ram|هارد|ذاكرة)/i;
            const screens = productsData.filter(product => {
                if (product.category !== 'monitors' || isSyntheticCatalogPlaceholder(product)) return false;
                const searchable = `${product.name || ''} ${product.specs || ''} ${product.categoryName || ''}`;
                return screenNamePattern.test(searchable) && !screenExcludePattern.test(searchable);
            });
            if (!screens.length) {
                card.classList.add('hidden');
                content.replaceChildren();
                return;
            }

            const product = screens[0];
            card.classList.remove('hidden');
            content.innerHTML = `
                <div class="screen-promo-layout">
                    <div class="screen-promo-copy">
                        <span class="screen-promo-kicker"><i class="fa-solid fa-desktop" aria-hidden="true"></i> الشاشات</span>
                        <h3>${escapeHtml(product.name)}</h3>
                        <p class="screen-promo-price">${renderMoney(getEffectiveProductPrice(product.id))}</p>
                        <div class="screen-promo-actions">
                            <button type="button" onclick="addToCart(${product.id})" ${product.stock <= 0 ? 'disabled' : ''} class="screen-promo-cart">${product.stock > 0 ? 'أضف للسلة' : 'نفدت الكمية'}</button>
                            <button type="button" onclick="setCategoryFilter('monitors'); navigateTo('catalog')" class="screen-promo-view">كل الشاشات (${screens.length})</button>
                        </div>
                    </div>
                    <button type="button" onclick="openProductModal(${product.id})" class="screen-promo-media" aria-label="عرض ${escapeHtml(product.name)}">
                        <img src="${escapeHtml(product.img)}" alt="${escapeHtml(product.name)}" loading="lazy" onerror="this.onerror=null;this.src='/falcon-logo.svg';">
                    </button>
                </div>`;
        }

        function getDealCard(p) {
            const discountPercent = getProductDiscountPercentage(p);
            const currentPrice = Number(p.price) || 0;
            return `
                <article class="deal-product-card relative min-w-[55vw] max-w-[55vw] snap-start overflow-hidden rounded-lg border border-gray-200 bg-white p-3 transition hover:-translate-y-0.5 hover:border-red-200 hover:shadow-lg sm:min-w-[260px] sm:max-w-[260px] lg:min-w-[280px] lg:max-w-[280px]">
                    <div class="absolute left-2 top-2 z-10">${renderWishlistButton(p.id, 'h-9 w-9')}</div>
                    <button type="button" onclick="openProductModal(${p.id})" class="block w-full text-right" aria-label="عرض ${escapeHtml(p.name)}">
                        <div class="relative mb-2 flex h-[220px] items-center justify-center overflow-hidden rounded-md bg-gray-50 p-0 sm:h-[240px]">
                            <img src="${escapeHtml(p.img)}" alt="${escapeHtml(p.name)}" class="deal-card-image h-full w-full object-contain scale-[1.15] transition-transform duration-400">
                            ${renderProductPromotionBadge(p, 'absolute right-2 top-2 z-10')}
                        </div>
                        <h4 class="mt-2 truncate text-sm font-black text-amazon-navy">${escapeHtml(p.name)}</h4>
                        ${renderProductIdentity(p)}
                    </button>
                    <div class="mt-2 flex flex-wrap items-end gap-x-2 gap-y-1" dir="rtl">
                        <strong class="text-lg font-black text-[#1E3A8A]">${renderMoney(currentPrice)}</strong>
                        ${discountPercent > 0 ? `<del class="text-xs text-gray-600">${renderMoney(p.oldPrice)}</del>` : ''}
                    </div>
                    <div class="mt-3 flex items-center justify-between gap-2">
                        <span class="text-[10px] font-bold text-emerald-600"><i class="fa-solid fa-star ml-1"></i>${escapeHtml(String(getProductRatingSummary(p).rating))}</span>
                        <button type="button" onclick="addToCart(${p.id})" ${p.stock <= 0 ? 'disabled' : ''} class="min-h-10 rounded bg-amazon-yellow px-3 text-[11px] font-black text-amazon-navy hover:bg-amazon-orange disabled:cursor-not-allowed disabled:opacity-50"><i class="fa-solid fa-cart-plus ml-1"></i>السلة</button>
                    </div>
                    <button type="button" onclick="addToCompare(${p.id}, this)" class="mt-2 flex min-h-10 w-full items-center justify-center gap-1.5 rounded border border-amazon-orange bg-white px-3 text-[11px] font-black text-amazon-navy transition hover:bg-emerald-50" aria-label="إضافة ${escapeHtml(p.name)} إلى المقارنة">
                        <i class="fa-solid fa-code-compare text-amazon-orange"></i> إضافة إلى المقارنة
                    </button>
                </article>
            `;
        }

        function renderHorizontalDeals() {
            const laptopLane = document.getElementById('laptopDealsLane');
            const mobileLane = document.getElementById('mobileDealsLane');
            const legacyLane = document.getElementById('horizontalDealsLane');
            const laptopDeals = productsData.filter(product => ['laptops', 'monitors', 'gaming'].includes(product.category)).slice(0, 12);
            const mobileDeals = productsData.filter(product => ['phones', 'audio', 'cameras', 'cables', 'smarthome'].includes(product.category)).slice(0, 12);
            if (laptopLane) laptopLane.innerHTML = laptopDeals.map(product => getDealCard(product)).join('');
            if (mobileLane) mobileLane.innerHTML = mobileDeals.map(product => getDealCard(product)).join('');
            if (legacyLane) legacyLane.innerHTML = '';
        }

        function scrollDealLane(laneId, direction) {
            const lane = document.getElementById(laneId);
            if (!lane) return;
            const card = lane.querySelector('.deal-product-card');
            const distance = card ? card.getBoundingClientRect().width + 16 : 240;
            lane.scrollBy({ left: direction * distance * -1, behavior: 'smooth' });
        }

        window.auditLogs = [];
        let isClearingAuditLogs = false;

        function renderAuditLogsTable() {
            const body = document.getElementById('auditLogsTableBody');
            const searchInput = document.getElementById('auditLogSearch');
            const actionFilter = document.getElementById('auditLogActionFilter');
            if (!body || !actionFilter) return;

            const logs = Array.isArray(window.auditLogs) ? window.auditLogs : [];
            const count = document.getElementById('auditLogCount');
            const clearButton = document.getElementById('clearAllAuditLogsButton');
            if (count) count.textContent = `${logs.length.toLocaleString('ar-EG')} سجل`;
            if (clearButton) clearButton.disabled = isClearingAuditLogs || logs.length === 0;
            const actionTypes = [...new Set(logs.map(log => String(log.actionType || '')).filter(Boolean))].sort();
            const currentFilter = actionFilter.value || 'all';
            actionFilter.innerHTML = '<option value="all">كل أنواع الإجراءات</option>' + actionTypes.map(type =>
                `<option value="${escapeHtml(type)}" ${currentFilter === type ? 'selected' : ''}>${escapeHtml(type)}</option>`
            ).join('');

            const search = String(searchInput?.value || '').trim().toLocaleLowerCase('ar-EG');
            const filtered = logs.filter(log => {
                const matchesSearch = !search || `${log.adminEmail || ''} ${log.adminName || ''} ${log.details || ''} ${log.actionType || ''}`
                    .toLocaleLowerCase('ar-EG').includes(search);
                const matchesAction = currentFilter === 'all' || String(log.actionType || '') === currentFilter;
                return matchesSearch && matchesAction;
            });

            body.innerHTML = filtered.length ? filtered.map(log => {
                const date = log.timestamp?.toDate?.();
                const source = log.ipAddress || log.userAgent || 'غير متاح';
                return `<tr class="transition-colors hover:bg-white/[0.035]">
                    <td class="whitespace-nowrap p-3 text-slate-400">${escapeHtml(date ? date.toLocaleString('ar-EG') : 'جارٍ التسجيل')}</td>
                    <td class="p-3"><strong class="block text-white">${escapeHtml(log.adminName || 'مدير')}</strong><span class="mt-0.5 block text-[11px] text-slate-400" dir="ltr">${escapeHtml(log.adminEmail || '—')}</span></td>
                    <td class="whitespace-nowrap p-3"><span class="rounded-full border border-emerald-500/30 bg-emerald-500/10 px-2.5 py-1 font-black text-emerald-400">${escapeHtml(log.actionType || 'UNKNOWN')}</span></td>
                    <td class="min-w-64 p-3 leading-6 text-slate-200">${escapeHtml(log.details || '—')}</td>
                    <td class="max-w-48 p-3 text-[10px] leading-5 text-slate-500" title="${escapeHtml(source)}">${escapeHtml(source.length > 46 ? `${source.slice(0, 46)}…` : source)}</td>
                    <td class="whitespace-nowrap p-3">
                        <button type="button" data-audit-log-id="${escapeHtml(String(log.documentId || ''))}"
                            class="inline-flex items-center gap-1.5 rounded-md bg-red-600 px-3 py-2 text-[11px] font-black text-white transition hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-red-400 disabled:cursor-wait disabled:opacity-60"
                            aria-label="حذف سجل النشاط">
                            <i class="fa-solid fa-trash" aria-hidden="true"></i>حذف السجل
                        </button>
                    </td>
                </tr>`;
            }).join('') : '<tr><td colspan="6" class="p-5 text-center text-slate-500">لا توجد سجلات مطابقة للفلاتر.</td></tr>';
        }

        window.renderAuditLogsTable = renderAuditLogsTable;

        // حذف سجل واحد بعد تأكيد المدير، مع إبقاء سجل العملية نفسها في قاعدة البيانات.
        async function deleteAuditLog(documentId, button) {
            const safeDocumentId = String(documentId || '').trim();
            if (!safeDocumentId) {
                showToast('معرّف سجل النشاط غير صالح.', 'error');
                return;
            }
            if (!window.confirm('هل أنت متأكد من حذف هذا السجل؟')) return;
            if (button) button.disabled = true;
            try {
                if (typeof window.deleteFirestoreAuditLog !== 'function') {
                    throw new Error('خدمة حذف سجل النشاط غير جاهزة.');
                }
                await window.deleteFirestoreAuditLog(safeDocumentId);
                showToast('تم حذف السجل المحدد. سيُحدّث الجدول تلقائياً.');
            } catch (error) {
                console.error('Audit log deletion failed:', error);
                showToast(error.message || 'تعذر حذف سجل النشاط من Firestore.', 'error');
            } finally {
                if (button?.isConnected) button.disabled = false;
            }
        }

        async function clearAllAuditLogs(button) {
            if (!isStoreAdmin()) {
                showToast('هذه العملية متاحة للمسؤولين فقط.', 'error');
                return;
            }
            if (!Array.isArray(window.auditLogs) || window.auditLogs.length === 0) {
                showToast('لا توجد سجلات لحذفها.');
                return;
            }
            if (!window.confirm('هل أنت متأكد من رغبتك في حذف جميع السجلات نهائياً؟')) return;
            if (isClearingAuditLogs) return;

            isClearingAuditLogs = true;
            if (button) button.disabled = true;
            try {
                if (typeof window.deleteAllFirestoreAuditLogs !== 'function') {
                    throw new Error('خدمة حذف سجلات الأنشطة غير جاهزة.');
                }
                const deletedCount = await window.deleteAllFirestoreAuditLogs();
                window.auditLogs = [];
                renderAuditLogsTable();
                showToast(`تم حذف ${deletedCount.toLocaleString('ar-EG')} سجل.`, 'success');
            } catch (error) {
                console.error('Audit log bulk deletion failed:', error);
                showToast(error.message || 'تعذر حذف سجلات الأنشطة من Firestore.', 'error');
            } finally {
                isClearingAuditLogs = false;
                renderAuditLogsTable();
            }
        }

        window.clearAllAuditLogs = clearAllAuditLogs;

        document.getElementById('auditLogsTableBody')?.addEventListener('click', event => {
            const button = event.target.closest('[data-audit-log-id]');
            if (!button) return;
            deleteAuditLog(button.dataset.auditLogId, button);
        });

        // اقتراح منتجات مكملة أو من الفئة نفسها انطلاقاً من السلة وآخر قسم تمت مشاهدته.
        function renderRecommendations() {
            const grid = document.getElementById('recommendationsGrid');
            const context = document.getElementById('recommendationContext');
            if (!grid || !context) {
                refreshAIRecommendations();
                return;
            }
            const cartCategories = [...new Set(cart.map(item => item.category).filter(Boolean))];
            const seedCategories = cartCategories.length ? cartCategories : (lastViewedCategory ? [lastViewedCategory] : []);
            const complementaryCategories = {
                laptops: ['monitors', 'gaming', 'audio', 'cables'],
                phones: ['audio', 'cables', 'smarthome'],
                monitors: ['gaming', 'cables', 'laptops'],
                audio: ['phones', 'gaming', 'laptops'],
                gaming: ['monitors', 'audio', 'cables'],
                cameras: ['cables', 'monitors', 'audio'],
                smarthome: ['cables', 'audio', 'phones'],
                cables: ['phones', 'laptops', 'gaming', 'cameras']
            };
            const complementary = new Set(seedCategories.flatMap(category => complementaryCategories[category] || []));
            const cartProductIds = new Set(cart.map(item => item.id));
            const recommendations = productsData.filter(product => product.stock > 0 && !cartProductIds.has(product.id))
                .map(product => {
                    const categoryMatch = seedCategories.includes(product.category);
                    const complementMatch = complementary.has(product.category);
                    const rating = getProductRatingSummary(product).numericRating;
                    return { product, score: (categoryMatch ? 3 : 0) + (complementMatch ? 2 : 0) + rating / 5 };
                })
                .sort((first, second) => second.score - first.score || getEffectiveProductPrice(first.product) - getEffectiveProductPrice(second.product))
                .slice(0, 4)
                .map(entry => entry.product);

            context.textContent = cartCategories.length
                ? 'اخترنا هذه المنتجات لتكمل فئات المنتجات الموجودة في سلتك.'
                : lastViewedCategory
                    ? 'اقتراحات من الفئة التي تصفحتها مؤخراً وفئات مكملة لها.'
                    : 'اقتراحات رائجة من مختلف أقسام المتجر.';
            if (!recommendations.length) {
                grid.innerHTML = '<p class="col-span-full text-xs text-gray-500">لا توجد اقتراحات متاحة حالياً.</p>';
                return;
            }
            grid.innerHTML = recommendations.map(product => `
                <article class="rounded-lg border bg-gray-50 p-3">
                    <button type="button" onclick="openProductModal(${product.id})" class="block w-full text-right">
                        <img src="${escapeHtml(product.img)}" alt="${escapeHtml(product.name)}" class="mx-auto h-24 max-w-full object-contain">
                        <span class="mt-2 block line-clamp-2 text-xs font-bold text-amazon-navy">${escapeHtml(product.name)}</span>
                    </button>
                    ${renderProductPrice(product, 'mt-1 text-xs')}
                    <div class="mt-2 flex flex-wrap items-center justify-between gap-2">
                        ${renderPriceAlertButton(product.id, true)}
                        <button type="button" onclick="addToCart(${product.id})" class="rounded bg-amazon-yellow px-2 py-1 text-[10px] font-bold text-amazon-navy">أضف للسلة</button>
                    </div>
                </article>
            `).join('');
            refreshAIRecommendations();
        }

        // تصفية المنتجات وتطبيق الترتيب وفق متوسط تقييم العملاء عند توفره.
        function startVoiceSearch() {
            const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
            const input = document.getElementById('searchInput');
            const button = document.getElementById('voiceSearchButton');
            if (!SpeechRecognition) {
                showToast('البحث الصوتي غير مدعوم في هذا المتصفح. استخدم Chrome أو Edge.', 'error');
                return;
            }
            if (!input || !button) return;

            const recognition = new SpeechRecognition();
            recognition.lang = 'ar-EG';
            recognition.interimResults = false;
            recognition.maxAlternatives = 1;

            button.classList.add('animate-pulse', 'bg-red-600', 'text-white', 'border-red-600');
            button.classList.remove('bg-white', 'text-red-600', 'border-red-100');
            document.getElementById('voiceSearchIcon')?.classList.add('animate-pulse');
            showToast('تحدث الآن للبحث باللغة العربية...', 'info');

            recognition.onresult = event => {
                const transcript = event.results[0][0].transcript.trim();
                input.value = transcript;
                filterProducts();
                navigateTo('catalog');
                showToast(`تم البحث عن: ${transcript}`);
            };
            recognition.onerror = event => {
                const message = event.error === 'not-allowed'
                    ? 'يرجى السماح للموقع باستخدام الميكروفون ثم المحاولة مرة أخرى.'
                    : event.error === 'no-speech'
                        ? 'لم يتم سماع أي كلام. حاول مرة أخرى قريباً من الميكروفون.'
                        : 'تعذر التعرف على الصوت. حاول مرة أخرى.';
                showToast(message, 'error');
            };
            recognition.onend = () => {
                button.classList.remove('animate-pulse', 'bg-red-600', 'text-white', 'border-red-600');
                button.classList.add('bg-white', 'text-red-600', 'border-red-100');
                document.getElementById('voiceSearchIcon')?.classList.remove('animate-pulse');
            };

            try {
                recognition.start();
            } catch (error) {
                recognition.abort?.();
                recognition.onend?.();
                showToast('الميكروفون يعمل الآن بالفعل. انتظر لحظة ثم أعد المحاولة.', 'error');
            }
        }
        window.startVoiceSearch = startVoiceSearch;

        const egyptGovernorateBounds = [
            { name: 'القاهرة', lat: [29.72, 30.38], lng: [31.12, 31.78] },
            { name: 'الجيزة', lat: [28.85, 30.15], lng: [30.35, 31.55] },
            { name: 'الإسكندرية', lat: [30.78, 31.32], lng: [29.60, 30.18] },
            { name: 'مطروح', lat: [28.55, 31.65], lng: [24.70, 29.95] },
            { name: 'البحر الأحمر', lat: [22.00, 29.20], lng: [32.25, 35.45] },
            { name: 'الإسماعيلية', lat: [30.30, 30.85], lng: [32.05, 32.72] },
            { name: 'بورسعيد', lat: [31.15, 31.35], lng: [32.20, 32.38] },
            { name: 'دمياط', lat: [31.20, 31.55], lng: [31.45, 32.08] },
            { name: 'الدقهلية', lat: [30.75, 31.38], lng: [31.20, 32.05] },
            { name: 'كفر الشيخ', lat: [31.05, 31.58], lng: [30.55, 31.30] },
            { name: 'الغربية', lat: [30.65, 31.05], lng: [30.65, 31.20] },
            { name: 'المنوفية', lat: [30.25, 30.72], lng: [30.75, 31.25] },
            { name: 'القليوبية', lat: [30.15, 30.68], lng: [31.05, 31.55] },
            { name: 'الشرقية', lat: [30.35, 31.08], lng: [31.15, 32.08] },
            { name: 'بني سويف', lat: [28.65, 29.35], lng: [30.65, 31.55] },
            { name: 'الفيوم', lat: [29.05, 29.60], lng: [30.35, 31.05] },
            { name: 'المنيا', lat: [27.55, 28.85], lng: [30.20, 31.40] },
            { name: 'أسيوط', lat: [26.95, 27.85], lng: [30.55, 31.55] },
            { name: 'قنا', lat: [25.75, 26.80], lng: [31.65, 33.15] },
            { name: 'سوهاج', lat: [26.15, 27.05], lng: [31.25, 32.15] },
            { name: 'الأقصر', lat: [25.55, 26.05], lng: [32.45, 33.10] },
            { name: 'أسوان', lat: [22.50, 25.50], lng: [31.65, 34.15] },
            { name: 'الوادي الجديد', lat: [22.00, 28.20], lng: [28.00, 32.25] },
            { name: 'شمال سيناء', lat: [30.65, 31.55], lng: [32.55, 34.90] },
            { name: 'جنوب سيناء', lat: [27.45, 30.00], lng: [32.95, 34.90] },
            { name: 'السويس', lat: [29.75, 30.20], lng: [32.35, 32.65] }
        ];

        function getApproximateEgyptLocation(position) {
            if (!position || !Number.isFinite(position.latitude) || !Number.isFinite(position.longitude)) return null;
            const match = egyptGovernorateBounds.find(area =>
                position.latitude >= area.lat[0] && position.latitude <= area.lat[1] &&
                position.longitude >= area.lng[0] && position.longitude <= area.lng[1]
            );
            if (!match) return null;
            return `مصر، ${match.name}`;
        }

        function formatHeaderLocation(position) {
            if (!position || !Number.isFinite(position.latitude) || !Number.isFinite(position.longitude)) return '';
            const areaName = getApproximateEgyptLocation(position);
            return areaName || 'مصر';
        }

        function updateHeaderLocationLabel(position) {
            const text = formatHeaderLocation(position);
            if (!text) return;
            document.querySelectorAll('#headerLocationText').forEach(label => {
                label.textContent = text;
            });
            document.querySelectorAll('#headerLocationButton').forEach(button => {
                button.classList.add('is-location-active');
                button.title = `${text} — تحديد تقريبي بدقة ${position.accuracy ? Math.round(position.accuracy) : 0} متر`;
            });
        }

        function initHeaderLocation() {
            try {
                const saved = JSON.parse(localStorage.getItem('saqarHeaderLocation') || 'null');
                if (saved) updateHeaderLocationLabel(saved);
            } catch (_) {}
        }

        function requestHeaderLocation() {
            if (!navigator.geolocation) {
                showToast('تحديد الموقع غير مدعوم في هذا المتصفح.', 'error');
                return;
            }

            document.querySelectorAll('#headerLocationText').forEach(label => {
                label.textContent = 'جار تحديد الموقع...';
            });

            navigator.geolocation.getCurrentPosition(
                position => {
                    const location = {
                        latitude: position.coords.latitude,
                        longitude: position.coords.longitude,
                        accuracy: position.coords.accuracy
                    };
                    localStorage.setItem('saqarHeaderLocation', JSON.stringify(location));
                    updateHeaderLocationLabel(location);
                    showToast('تم تحديد موقعك الجغرافي مع الحفاظ عليه في هذا الجهاز فقط.');
                },
                error => {
                    document.querySelectorAll('#headerLocationText').forEach(label => {
                        label.textContent = 'تحديد الموقع';
                    });
                    const message = error.code === error.PERMISSION_DENIED
                        ? 'يرجى السماح للموقع بالوصول إلى الموقع الجغرافي من إعدادات المتصفح.'
                        : error.code === error.POSITION_UNAVAILABLE
                            ? 'تعذر تحديد الموقع الجغرافي حالياً.'
                            : 'انتهت مهلة تحديد الموقع. حاول مرة أخرى.';
                    showToast(message, 'error');
                },
                {
                    enableHighAccuracy: false,
                    timeout: 12000,
                    maximumAge: 300000
                }
            );
        }
        window.requestHeaderLocation = requestHeaderLocation;

        function filterProducts() {
            if (!document.getElementById('productsGrid')) return;
            const searchVal = document.getElementById('searchInput').value.trim().toLocaleLowerCase();
            const searchCatSelect = document.getElementById('searchCategorySelect').value;
            const maxPrice = parseFloat(document.getElementById('priceRange').value);
            const sortBy = document.getElementById('sortBySelect').value;
            const catToMatch = (searchCatSelect !== 'all') ? searchCatSelect : activeCategory;
            const categoryRadio = document.querySelector(`input[name="catFilter"][value="${catToMatch}"]`);
            if (categoryRadio) categoryRadio.checked = true;
            if (catToMatch !== 'all') lastViewedCategory = catToMatch;

            filteredProductsList = productsData.filter(p => {
                const matchesCat = (catToMatch === 'all' || p.category === catToMatch);
                const matchesSearch = `${p.name} ${p.specs} ${p.brand}`.toLocaleLowerCase().includes(searchVal);
                const matchesPrice = getEffectiveProductPrice(p) <= maxPrice;
                return matchesCat && matchesSearch && matchesPrice;
            });

            if (sortBy === 'price-low') filteredProductsList.sort((a, b) => getEffectiveProductPrice(a) - getEffectiveProductPrice(b));
            else if (sortBy === 'price-high') filteredProductsList.sort((a, b) => getEffectiveProductPrice(b) - getEffectiveProductPrice(a));
            else if (sortBy === 'rating') {
                filteredProductsList.sort((a, b) =>
                    getProductRatingSummary(b).numericRating - getProductRatingSummary(a).numericRating
                );
            }

            currentPage = 1;
            const catalogCountText = document.getElementById('catalogCountText');
            if (catalogCountText) {
                catalogCountText.textContent = filteredProductsList.length.toLocaleString('ar-EG');
            }
            renderPaginatedGrid();
        }

        function getCatalogCategoryLabel(category) {
            const categoryLabels = {
                laptops: 'لابتوبات وكمبيوتر',
                phones: 'هواتف وتابلت',
                monitors: 'شاشات وتلفزيونات',
                audio: 'سماعات وساعات',
                gaming: 'ألعاب وملحقات قيمنق',
                cameras: 'كاميرات ومعدات تصوير',
                smarthome: 'أجهزة المنزل الذكي',
                cables: 'شواحن ووصلات ومحولات'
            };
            return firestoreCategories.find(item => item.id === category)?.name ||
                categoryLabels[category] ||
                'إلكترونيات';
        }

        function searchStoreBrand(brand) {
            const input = document.getElementById('searchInput');
            const category = document.getElementById('searchCategorySelect');
            if (!input || !category) return;
            input.value = String(brand || '').trim();
            category.value = 'all';
            activeCategory = 'all';
            filterProducts();
            navigateTo('catalog');
        }
        window.searchStoreBrand = searchStoreBrand;

        // عرض صفحة الكتالوج مع ملخصات التقييم الديناميكية لكل منتج.
        function renderPaginatedGrid() {
            const grid = document.getElementById('productsGrid');
            const totalPages = Math.ceil(filteredProductsList.length / itemsPerPage) || 1;

            if (currentPage < 1) currentPage = 1;
            if (currentPage > totalPages) currentPage = totalPages;

            const startIdx = (currentPage - 1) * itemsPerPage;
            const pageItems = filteredProductsList.slice(startIdx, startIdx + itemsPerPage);

            const paginationInfoText = document.getElementById('paginationInfoText');
            const previousPageButton = document.getElementById('btnPrevPage');
            const nextPageButton = document.getElementById('btnNextPage');
            if (paginationInfoText) {
                paginationInfoText.innerText = `صفحة ${currentPage} من ${totalPages} (إجمالي ${filteredProductsList.length} منتج)`;
            }
            if (previousPageButton) previousPageButton.disabled = (currentPage === 1);
            if (nextPageButton) nextPageButton.disabled = (currentPage === totalPages);

            if (pageItems.length === 0) {
                grid.innerHTML = `
                    <div class="col-span-full rounded-2xl border border-slate-700 bg-slate-900 p-10 text-center">
                        <i class="fa-solid fa-box-open mb-3 text-4xl text-slate-600"></i>
                        <p class="font-bold text-slate-200">لا توجد منتجات مطابقة للبحث حالياً.</p>
                    </div>`;
                return;
            }

            grid.innerHTML = pageItems.map(product => `
                <article class="phone-card catalog-product-card">
                    <div class="catalog-product-media">
                        <button type="button" onclick="openProductModal(${product.id})" class="catalog-product-image-button" aria-label="عرض ${escapeHtml(product.name)}">
                            <img src="${escapeHtml(product.img)}" alt="${escapeHtml(product.name)}" loading="lazy" class="catalog-product-image">
                        </button>
                        <span class="catalog-product-category">${escapeHtml(getCatalogCategoryLabel(product.category))}</span>
                        <div class="catalog-product-wishlist">${renderWishlistButton(product.id, 'h-10 w-10 border border-white bg-white text-emerald-500 shadow-sm')}</div>
                    </div>
                    <div class="catalog-product-body">
                        <button type="button" onclick="openProductModal(${product.id})" class="catalog-product-title">${escapeHtml(product.name)}</button>
                        ${renderProductIdentity(product)}
                        <p class="catalog-product-specs">${escapeHtml(product.specs)}</p>
                        <div class="catalog-product-price-row">
                            <strong class="catalog-product-price">${getEffectiveProductPrice(product).toLocaleString('ar-EG', { maximumFractionDigits: 2 })} ج.م.</strong>
                        </div>
                        <div class="catalog-product-actions">
                            <button type="button" onclick="addToCart(${product.id})" ${product.stock <= 0 ? 'disabled' : ''} class="catalog-add-to-cart" aria-label="إضافة ${escapeHtml(product.name)} إلى السلة">
                                <i class="fa-solid fa-cart-plus" aria-hidden="true"></i> إضافة إلى السلة
                            </button>
                            <button type="button" onclick="addToCompare(${product.id}, this)" class="catalog-secondary-action" aria-label="إضافة ${escapeHtml(product.name)} إلى المقارنة">
                                <i class="fa-solid fa-code-compare" aria-hidden="true"></i> مقارنة
                            </button>
                            <button type="button" onclick="openProductModal(${product.id})" class="catalog-secondary-action">
                                <i class="fa-regular fa-eye" aria-hidden="true"></i> التفاصيل
                            </button>
                        </div>
                    </div>
                </article>
            `).join('');
        }

        function buyPhoneViaWhatsApp(productId) {
            const product = productsData.find(item => item.id === productId);
            if (!product) {
                showToast?.('تعذر العثور على المنتج.', 'error');
                return;
            }
            const price = formatMoney(getEffectiveProductPrice(product));
            const message = `مرحباً متجر صقر العرب، أرغب في شراء هاتف من متجركم:\n\nالمنتج: ${product.name}\nالسعر: ${price}\nالمواصفات: ${product.specs}\n\nيرجى تأكيد توفر المنتج وطريقة الدفع والشحن.`;
            window.open(`https://wa.me/201096429739?text=${encodeURIComponent(message)}`, '_blank', 'noopener,noreferrer');
        }

        function changePage(delta) {
            currentPage += delta;
            renderPaginatedGrid();
            window.scrollTo({ top: 300, behavior: 'smooth' });
        }

        function setCategoryFilter(cat) {
            if (!productCategories.includes(cat) && cat !== 'all') return;
            activeCategory = cat;
            if (cat !== 'all') lastViewedCategory = cat;
            const categorySelect = document.getElementById('searchCategorySelect');
            if (categorySelect) categorySelect.value = 'all';
            const categoryRadio = document.querySelector(`input[name="catFilter"][value="${cat}"]`);
            if (categoryRadio) categoryRadio.checked = true;
            document.querySelectorAll('.category-nav-item[data-category]').forEach(button => {
                const isActive = button.dataset.category === cat;
                button.classList.toggle('border-amazon-yellow', isActive);
                button.classList.toggle('text-amazon-yellow', isActive);
                button.setAttribute('aria-current', isActive ? 'true' : 'false');
            });
            navigateTo('catalog');
            const categoryUrl = new URL(window.location.href);
            categoryUrl.searchParams.set('category', cat);
            window.history.replaceState({ pageId: 'catalog', category: cat }, '', categoryUrl);
            filterProducts();
            renderRecommendations();
            const productsGrid = document.getElementById('productsGrid');
            productsGrid?.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }

        function updatePriceLabel(val) {
            document.getElementById('priceValue').innerText = formatMoney(parseInt(val, 10));
        }

        // جلب عدد الوحدات في الطلبات المكتملة من واجهة الخادم التي لا تكشف بيانات الطلبات.
        async function loadProductSalesCount(productId, forceRefresh = false) {
            const numericProductId = Number(productId);
            if (!Number.isSafeInteger(numericProductId) || numericProductId <= 0) return null;
            const cacheAge = Date.now() - (productSalesFetchedAt[numericProductId] || 0);
            if (!forceRefresh && cacheAge < 30000) return productSalesById[numericProductId] ?? null;
            if (productSalesRequests[numericProductId]) return productSalesRequests[numericProductId];

            const request = (async () => {
                try {
                    const response = await fetch(`/api/products/${numericProductId}/sales`, {
                        headers: { Accept: 'application/json' },
                        cache: 'no-store'
                    });
                    const result = await response.json().catch(() => null);
                    if (!response.ok) {
                        throw new Error(getApiErrorMessage(result, `HTTP ${response.status}`));
                    }
                    const soldCount = Number(result?.soldCount);
                    if (!Number.isSafeInteger(soldCount) || soldCount < 0) {
                        throw new Error('استجابة عدد المبيعات غير صالحة.');
                    }
                    productSalesById[numericProductId] = soldCount;
                    productSalesFetchedAt[numericProductId] = Date.now();
                    document.querySelectorAll('[data-product-sales-count]').forEach(element => {
                        if (element.dataset.productSalesCount === String(numericProductId)) {
                            element.textContent = `تم بيع ${soldCount}+`;
                        }
                    });
                    document.querySelectorAll('[data-product-sales-progress]').forEach(element => {
                        if (element.dataset.productSalesProgress === String(numericProductId)) {
                            element.style.width = `${Math.min(92, soldCount ? 35 + soldCount % 58 : 0)}%`;
                        }
                    });
                    return soldCount;
                } catch (error) {
                    console.error(`Product sales count fetch failed for ${numericProductId}:`, error);
                    productSalesFetchedAt[numericProductId] = Date.now();
                    document.querySelectorAll('[data-product-sales-count]').forEach(element => {
                        if (element.dataset.productSalesCount === String(numericProductId)) {
                            element.textContent = 'تعذر تحميل المبيعات';
                        }
                    });
                    return null;
                } finally {
                    delete productSalesRequests[numericProductId];
                }
            })();
            productSalesRequests[numericProductId] = request;
            return request;
        }

        function getProductSpeechLocale() {
            return String(document.documentElement.lang || 'ar').toLowerCase().startsWith('ar')
                ? 'ar-SA'
                : 'en-US';
        }

        function findProductSpeechVoice(synthesis, locale) {
            try {
                const voices = synthesis.getVoices();
                const language = locale.split('-')[0].toLowerCase();
                return voices.find(voice => voice.lang?.toLowerCase() === locale.toLowerCase()) ||
                    voices.find(voice => voice.lang?.toLowerCase() === language) ||
                    voices.find(voice => voice.lang?.toLowerCase().startsWith(`${language}-`)) ||
                    null;
            } catch (error) {
                console.error('Installed speech voices could not be read:', error);
                return null;
            }
        }

        function waitForProductSpeechVoice(synthesis, locale) {
            const voice = findProductSpeechVoice(synthesis, locale);
            if (voice) return Promise.resolve(voice);

            return new Promise(resolve => {
                let timeoutId;
                let settled = false;
                const finish = () => {
                    if (settled) return;
                    settled = true;
                    window.clearTimeout(timeoutId);
                    synthesis.removeEventListener?.('voiceschanged', handleVoicesChanged);
                    resolve(findProductSpeechVoice(synthesis, locale));
                };
                const handleVoicesChanged = () => {
                    if (findProductSpeechVoice(synthesis, locale)) finish();
                };
                timeoutId = window.setTimeout(finish, 1500);
                synthesis.addEventListener?.('voiceschanged', handleVoicesChanged);
            });
        }

        function setProductSpeechButtonState(button, isSpeaking) {
            if (!button) return;
            const isArabic = getProductSpeechLocale() === 'ar-SA';
            const label = isSpeaking
                ? (isArabic ? 'إيقاف القراءة' : 'Stop reading')
                : (isArabic ? 'استمع للتفاصيل' : 'Listen to details');
            button.setAttribute('aria-pressed', String(isSpeaking));
            button.setAttribute('aria-label', label);
            button.classList.toggle('bg-amazon-navy', isSpeaking);
            button.classList.toggle('text-white', isSpeaking);
            button.classList.toggle('hover:bg-amazon-lightNavy', isSpeaking);
            button.classList.toggle('bg-white', !isSpeaking);
            button.classList.toggle('text-amazon-navy', !isSpeaking);
            button.classList.toggle('hover:bg-emerald-50', !isSpeaking);
            button.innerHTML = `<i class="fa-solid ${isSpeaking ? 'fa-stop' : 'fa-volume-high'}" aria-hidden="true"></i>${label}`;
        }

        function finishProductSpeech(requestId, message = '') {
            if (!activeProductSpeech || activeProductSpeech.requestId !== requestId) return;
            setProductSpeechButtonState(activeProductSpeech.button, false);
            activeProductSpeech = null;
            const status = document.getElementById('productSpeechStatus');
            if (status) status.textContent = message;
        }

        function stopProductSpeech() {
            const activeSpeech = activeProductSpeech;
            activeProductSpeech = null;
            productSpeechRequestId++;
            if (activeSpeech) setProductSpeechButtonState(activeSpeech.button, false);
            const status = document.getElementById('productSpeechStatus');
            if (status) status.textContent = '';
            if (window.speechSynthesis && typeof window.speechSynthesis.cancel === 'function') {
                try {
                    window.speechSynthesis.cancel();
                } catch (error) {
                    console.error('Product speech could not be stopped:', error);
                }
            }
        }

        function getProductSpeechText(product, locale) {
            const isArabic = locale === 'ar-SA';
            const categoryLabels = {
                laptops: 'Laptops and computers',
                phones: 'Phones and tablets',
                monitors: 'Monitors and TVs',
                audio: 'Audio and wearables',
                gaming: 'Gaming and accessories',
                cameras: 'Cameras and photography',
                smarthome: 'Smart home devices',
                cables: 'Chargers and cables'
            };
            const category = isArabic
                ? getCatalogCategoryLabel(product.category)
                : (categoryLabels[product.category] || String(product.category || 'Product'));
            const price = Number(product.price);
            const currency = Object.prototype.hasOwnProperty.call(exchangeRates, selectedCurrency)
                ? selectedCurrency
                : 'EGP';
            const exchangeRate = Number(exchangeRates[currency]) || 1;
            const currencyNames = {
                EGP: isArabic ? 'جنيه مصري' : 'Egyptian pounds',
                SAR: isArabic ? 'ريال سعودي' : 'Saudi riyals',
                USD: isArabic ? 'دولار أمريكي' : 'US dollars'
            };
            const formattedPrice = Number.isFinite(price)
                ? `${(price * exchangeRate).toLocaleString(locale, {
                    maximumFractionDigits: currency === 'EGP' ? 0 : 2
                })} ${currencyNames[currency] || currency}`
                : (isArabic ? 'السعر غير متاح' : 'Price unavailable');
            const description = String(product.description || product.specs || '').trim();
            return isArabic
                ? `اسم المنتج: ${product.name}. الفئة: ${category}. السعر: ${formattedPrice}. المواصفات والتفاصيل: ${description}`
                : `Product name: ${product.name}. Category: ${category}. Price: ${formattedPrice}. Specifications and details: ${description}`;
        }

        async function toggleProductSpeech(button) {
            if (activeProductSpeech?.button === button) {
                stopProductSpeech();
                return;
            }
            const status = document.getElementById('productSpeechStatus');
            const locale = getProductSpeechLocale();
            const isArabic = locale === 'ar-SA';
            const synthesis = window.speechSynthesis;
            if (!synthesis || typeof synthesis.speak !== 'function' ||
                typeof synthesis.getVoices !== 'function' ||
                typeof window.SpeechSynthesisUtterance !== 'function') {
                if (status) status.textContent = isArabic
                    ? 'ميزة القراءة الصوتية غير مدعومة في هذا المتصفح.'
                    : 'Read aloud is not supported in this browser.';
                return;
            }

            const product = productsData.find(item => String(item.id) === button.dataset.readProductDetails);
            if (!product) {
                if (status) status.textContent = isArabic
                    ? 'تعذر العثور على تفاصيل المنتج لقراءتها.'
                    : 'Product details could not be found.';
                return;
            }

            stopProductSpeech();
            const requestId = productSpeechRequestId;
            activeProductSpeech = { button, requestId, utterance: null };
            setProductSpeechButtonState(button, true);
            if (status) status.textContent = isArabic ? 'جارٍ إعداد القراءة الصوتية...' : 'Preparing read aloud...';

            let voice;
            try {
                voice = await waitForProductSpeechVoice(synthesis, locale);
            } catch (error) {
                console.error('Product speech voice initialization failed:', error);
            }
            if (!activeProductSpeech || activeProductSpeech.requestId !== requestId) return;
            if (!voice) {
                finishProductSpeech(requestId, isArabic
                    ? 'لم يتم العثور على صوت عربي مثبت. أضف صوتاً عربياً إلى إعدادات الجهاز ثم حاول مجدداً.'
                    : 'No English voice is installed. Add an English voice in device settings and try again.');
                return;
            }

            try {
                const utterance = new window.SpeechSynthesisUtterance(getProductSpeechText(product, locale));
                utterance.lang = locale;
                utterance.voice = voice;
                utterance.onstart = () => {
                    if (activeProductSpeech?.requestId === requestId && status) {
                        status.textContent = isArabic ? 'تتم قراءة تفاصيل المنتج.' : 'Reading product details.';
                    }
                };
                utterance.onend = () => finishProductSpeech(requestId);
                utterance.onerror = event => {
                    finishProductSpeech(requestId, isArabic
                        ? (event.error === 'voice-unavailable'
                            ? 'الصوت المحدد غير متاح على هذا الجهاز.'
                            : 'تعذرت قراءة تفاصيل المنتج.')
                        : (event.error === 'voice-unavailable'
                            ? 'The selected voice is unavailable on this device.'
                            : 'Product details could not be read.'));
                };
                activeProductSpeech.utterance = utterance;
                synthesis.cancel();
                synthesis.speak(utterance);
            } catch (error) {
                console.error('Product speech could not be started:', error);
                finishProductSpeech(requestId, isArabic
                    ? 'تعذرت بدء القراءة الصوتية على هذا الجهاز.'
                    : 'Read aloud could not be started on this device.');
            }
        }

        // فتح تفاصيل المنتج وربطها بنموذج المراجعات والتقييمات المحفوظة.
        function openProductModal(id) {
            const product = productsData.find(p => p.id === id);
            if (!product) {
                showToast('تعذر العثور على المنتج المطلوب.', 'navy');
                return;
            }
            const productUrl = new URL(window.location.href);
            if (productUrl.searchParams.get('product') !== String(product.id)) {
                productUrl.searchParams.set('product', String(product.id));
                window.history.pushState({ productId: product.id }, '', productUrl);
            }
            rememberRecentlyViewedProduct(product.id);
            stopProductSpeech();
            currentProductModalId = id;
            if (productSalesRefreshTimer) clearInterval(productSalesRefreshTimer);
            lastViewedCategory = product.category;
            renderRecommendations();
            const content = document.getElementById('modalProductContent');
            const speechButtonLabel = getProductSpeechLocale() === 'ar-SA'
                ? 'استمع للتفاصيل'
                : 'Listen to details';

            content.innerHTML = `
                <div class="flex items-center justify-center bg-gray-50 p-6 rounded border">
                    <img src="${escapeHtml(product.img)}" alt="${escapeHtml(product.name)}" class="max-h-64 object-contain">
                </div>
                <div class="space-y-3">
                    <div class="flex items-start justify-between gap-2">
                        <span class="text-xs text-amazon-blueLink font-bold">الماركة: ${escapeHtml(product.brand)}</span>
                        <div id="productWishlistToggle">${renderWishlistButton(product.id, 'h-9 w-9')}</div>
                    </div>
                    <h2 class="text-lg font-black text-amazon-navy">${escapeHtml(product.name)}</h2>
                    <div class="flex items-center gap-1 text-emerald-500">
                        <i class="fa-solid fa-star"></i>
                        <span id="productReviewSummary" class="font-bold text-gray-700"></span>
                    </div>
                    <p data-product-sales-count="${product.id}" class="text-xs font-bold text-gray-500">${Number.isSafeInteger(productSalesById[product.id]) ? 'تم بيع ' + productSalesById[product.id] + '+' : productSalesFetchedAt[product.id] ? 'تعذر تحميل المبيعات' : 'جارٍ تحميل المبيعات...'}</p>
                    <p class="text-gray-600 text-xs">${escapeHtml(product.specs)}</p>
                    <button type="button" data-read-product-details="${escapeHtml(product.id)}" aria-pressed="false" aria-label="${speechButtonLabel}" class="flex min-h-11 w-full items-center justify-center gap-2 rounded border border-amazon-navy bg-white px-4 py-2.5 text-xs font-black text-amazon-navy transition hover:bg-emerald-50 focus:outline-none focus:ring-2 focus:ring-amazon-orange">
                        <i class="fa-solid fa-volume-high" aria-hidden="true"></i>${speechButtonLabel}
                    </button>
                    <p id="productSpeechStatus" class="min-h-5 text-xs text-gray-600" role="status" aria-live="polite"></p>
                    <div>${renderPriceAlertButton(product.id)}</div>
                    ${renderProductPrice(product, 'text-xl')}
                    ${renderProductSourceDetails(product)}
                    <button onclick="addToCart(${product.id}); closeProductModal();" ${product.stock <= 0 ? 'disabled' : ''} class="w-full bg-amazon-orange hover:bg-amazon-orangeHover text-amazon-navy font-black py-2.5 rounded shadow text-xs disabled:cursor-not-allowed disabled:opacity-50">
                        ${product.stock > 0 ? 'إضافة إلى سلة الشراء فوراً' : 'نفدت الكمية'}
                    </button>
                    <button type="button" onclick="addToCompare(${product.id}, this)" class="flex min-h-11 w-full items-center justify-center gap-2 rounded border border-amazon-orange bg-white py-2.5 text-xs font-black text-amazon-navy transition hover:bg-emerald-50" aria-label="إضافة ${escapeHtml(product.name)} إلى المقارنة">
                        <i class="fa-solid fa-code-compare text-amazon-orange"></i> إضافة إلى المقارنة
                    </button>
                </div>
                <section id="productReviewsSection" class="md:col-span-2 border-t pt-5 mt-2">
                    <!-- تُعرض التقييمات ونموذج المراجعة هنا -->
                </section>
            `;
            document.getElementById('productModal').classList.remove('hidden');
            loadProductSalesCount(id, true);
            productSalesRefreshTimer = setInterval(() => {
                if (currentProductModalId === id) loadProductSalesCount(id, true);
            }, 30000);
            renderProductReviews(id);
            if (typeof window.subscribeProductRatings === 'function') {
                if (typeof productRatingsUnsubscribe === 'function') productRatingsUnsubscribe();
                productRatingsUnsubscribe = window.subscribeProductRatings(id, reviews => {
                    productReviewsById = { ...productReviewsById, [id]: reviews };
                    if (currentProductModalId === id) {
                        renderProductReviews(id);
                        filterProducts();
                        renderHomeFeatured();
                        renderHorizontalDeals();
                    }
                });
            }
        }

        // إغلاق تفاصيل المنتج وإزالة معرّف المنتج المعروض حالياً.
        function closeProductModal() {
            stopProductSpeech();
            document.getElementById('productModal').classList.add('hidden');
            const productUrl = new URL(window.location.href);
            if (productUrl.searchParams.has('product')) {
                productUrl.searchParams.delete('product');
                window.history.replaceState({}, '', productUrl);
            }
            currentProductModalId = null;
            if (productSalesRefreshTimer) clearInterval(productSalesRefreshTimer);
            productSalesRefreshTimer = null;
            if (typeof productRatingsUnsubscribe === 'function') productRatingsUnsubscribe();
            productRatingsUnsubscribe = null;
        }

        document.getElementById('productModal').addEventListener('click', event => {
            const button = event.target.closest('[data-read-product-details]');
            if (button) void toggleProductSpeech(button);
        });
        document.addEventListener('visibilitychange', () => {
            if (document.hidden) stopProductSpeech();
        });
        window.addEventListener('beforeunload', stopProductSpeech);

        // تحميل التقييمات المشتركة والتحقق من بياناتها قبل عرضها.
        function loadProductReviews() {
            try {
                // Firestore owns reviews; local storage is intentionally not used.
                return true;
            } catch (error) {
                productReviewsById = {};
                return false;
            }
        }

        // مزامنة التقييمات وبيانات الحساب عند تغيير التخزين في تبويب آخر.
        function handleStoreStorageChange(event) {
            try {
                if (event.key === recentlyViewedStorageKey) {
                    recentlyViewedProductIds = readRecentlyViewedProductIds();
                    renderRecentlyViewedProducts();
                    return;
                }
                if (event.key === flashSaleStorageKey) {
                    loadFlashSaleState();
                    if (flashSaleState.expired && flashSaleTimer) {
                        clearInterval(flashSaleTimer);
                        flashSaleTimer = null;
                    }
                    updateFlashSaleDisplay();
                    renderHomeFeatured();
                    renderHorizontalDeals();
                    renderWishlistPage();
                    renderRecommendations();
                    filterProducts();
                    updateCartUI();
                    updateCheckoutTotals();
                    if (currentProductModalId !== null) openProductModal(currentProductModalId);
                    if (!document.getElementById('compareModal').classList.contains('hidden')) openCompareModal();
                    return;
                }
                if (event.key === catalogStorageKey) {
                    if (!loadCatalogData()) return;
                    updatePriceRangeBounds();
                    loadStoreData();
                    loadProductReviews();
                    renderActiveUserUI();
                    renderOrdersHistory();
                    renderLoyaltyUI();
                    renderHomeFeatured();
                    renderHorizontalDeals();
                    filterProducts();
                    renderWishlistPage();
                    updateTrashUI();
                    updateCartUI();
                    renderAdminDashboard();
                    const totalProductsCountText = document.getElementById('totalProductsCountText');
                    if (totalProductsCountText) {
                        totalProductsCountText.textContent = productsData.length.toLocaleString('ar-EG');
                    }
                    return;
                }
                if (event.key === currencyStorageKey) {
                    loadCurrencySettings();
                    updateCurrencySelector();
                    renderHomeFeatured();
                    renderHorizontalDeals();
                    renderWishlistPage();
                    renderRecommendations();
                    filterProducts();
                    updateCartUI();
                    renderOrdersHistory();
                    renderAdminDashboard();
                    updateCheckoutTotals();
                    return;
                }
                if (event.key === promoCouponStorageKey) {
                    loadPromoCoupons();
                    loadStoreData();
                    renderActiveUserUI();
                    updateCartUI();
                    updateCheckoutTotals();
                    return;
                }
                if (event.key === loyaltyStorageKey) {
                    loadStoreData();
                    renderActiveUserUI();
                    renderOrdersHistory();
                    renderLoyaltyUI();
                    updateTrashUI();
                    updateCartUI();
                    renderWishlistPage();
                    renderPriceNotifications();
                    renderSupportChatHistory();
                    renderRecommendations();
                    renderAdminDashboard();
                }
            } catch (error) {
                showToast('تعذرت مزامنة بيانات الحساب من تبويب آخر.', 'error');
            }
        }

        // حساب متوسط التقييم من مراجعات المشترين الموثّقة المحمّلة من Firestore.
        function getProductRatingSummary(product) {
            const reviews = productReviewsById[product.id] || [];
            if (reviews.length === 0) {
                return { rating: '0.0', numericRating: 0, count: 0 };
            }
            const average = reviews.reduce((sum, review) => sum + review.rating, 0) / reviews.length;
            return { rating: average.toFixed(1), numericRating: average, count: reviews.length };
        }

        // عرض نموذج التقييم وقائمة مراجعات العملاء أسفل تفاصيل المنتج.
        function renderProductReviews(productId) {
            try {
                const section = document.getElementById('productReviewsSection');
                const product = productsData.find(item => item.id === productId);
                if (!section || !product) return;

                const reviews = [...(productReviewsById[productId] || [])]
                    .sort((first, second) => new Date(second.createdAt) - new Date(first.createdAt));
                const summary = getProductRatingSummary(product);
                const existingReview = activeUser
                    ? reviews.find(review => review.userId === firebaseAuthenticatedUser?.uid)
                    : null;
                const canModerateReviews = isStoreAdmin();
                const reviewList = reviews.length
                    ? reviews.map(review => `
                        <article class="border rounded-lg p-3 bg-gray-50">
                            <div class="flex flex-wrap items-center justify-between gap-2">
                                <strong class="text-amazon-navy">${escapeHtml(review.customerName)}</strong>
                                <div class="flex items-center gap-2">
                                    <time class="text-[10px] text-gray-500">${escapeHtml(new Date(review.createdAt).toLocaleDateString('ar-EG'))}</time>
                                    ${review.verifiedPurchase ? '<span class="rounded-full bg-emerald-100 px-2 py-1 text-[10px] font-bold text-emerald-800">شراء موثّق</span>' : ''}
                                    ${canModerateReviews ? `
                                        <button type="button"
                                            onclick="deleteProductReview('${escapeHtml(review.id)}')"
                                            class="flex h-9 w-9 items-center justify-center rounded-full text-red-600 transition hover:bg-red-100 hover:text-red-700 focus:outline-none focus:ring-2 focus:ring-red-500"
                                            aria-label="حذف التقييم" title="حذف التقييم">
                                            <i class="fa-solid fa-trash" aria-hidden="true"></i>
                                        </button>
                                    ` : ''}
                                </div>
                            </div>
                            <div class="text-emerald-500 my-1" aria-label="التقييم ${review.rating} من 5">
                                ${Array.from({ length: 5 }, (_, index) => `<i class="fa-${index < review.rating ? 'solid' : 'regular'} fa-star"></i>`).join(' ')}
                            </div>
                            <p class="text-gray-700 whitespace-pre-wrap break-words">${escapeHtml(review.comment)}</p>
                        </article>
                    `).join('')
                    : '<p class="text-sm text-gray-500">لا توجد مراجعات لهذا المنتج بعد. كن أول من يقيّمه.</p>';

                section.innerHTML = `
                    <div class="grid grid-cols-1 lg:grid-cols-2 gap-5">
                        <div>
                            <h3 class="font-black text-amazon-navy text-base mb-1">تقييمات ومراجعات العملاء</h3>
                            <p class="text-xs text-gray-600 mb-3">متوسط التقييم: <strong id="productReviewAverage">${summary.rating}</strong> من 5 — ${summary.count} تقييم</p>
                            <div class="space-y-2 max-h-72 overflow-y-auto">${reviewList}</div>
                        </div>
                        <form id="productReviewForm" onsubmit="submitProductReview(event, ${productId})" class="space-y-3 rounded-lg border border-white/10 bg-[#101820] p-4 text-white shadow-xl">
                            <h4 class="font-black text-amazon-yellow">${existingReview ? 'تعديل تقييمك' : 'أضف تقييمك'}</h4>
                            ${activeUser ? `
                                <fieldset class="space-y-2">
                                    <legend class="text-xs font-bold text-gray-200">اختر تقييمك</legend>
                                    <input id="productReviewRating" name="rating" type="hidden" value="${existingReview?.rating || 0}">
                                    <div id="productReviewStars" class="flex flex-row-reverse justify-end gap-1" role="radiogroup" aria-label="اختيار التقييم من 1 إلى 5 نجوم">
                                        ${[1, 2, 3, 4, 5].map(rating => `<button type="button" class="review-star flex h-11 w-11 items-center justify-center rounded-lg text-xl text-gray-500 transition hover:scale-110" data-rating="${rating}" role="radio" aria-checked="${existingReview?.rating === rating ? 'true' : 'false'}" aria-label="${rating} نجوم"><i class="${existingReview && existingReview.rating >= rating ? 'fa-solid' : 'fa-regular'} fa-star"></i></button>`).join('')}
                                    </div>
                                    <p id="productReviewRatingError" class="min-h-4 text-[11px] text-red-300" aria-live="polite"></p>
                                </fieldset>
                                <p class="text-[11px] text-gray-300">تتاح المراجعات للمشترين بعد اكتمال الطلب، ويظهر اسم الحساب المسجّل تلقائياً.</p>
                                <label class="block text-xs font-bold text-gray-200" for="productReviewComment">مراجعتك</label>
                                <textarea id="productReviewComment" required minlength="3" maxlength="1000" rows="4" class="w-full resize-y rounded-lg border border-white/10 bg-white/5 px-3 py-2.5 text-sm text-white outline-none focus:border-amazon-yellow focus:ring-2 focus:ring-amazon-yellow/20" placeholder="شارك تجربتك مع المنتج">${existingReview ? escapeHtml(existingReview.comment) : ''}</textarea>
                                <p id="productReviewCommentError" class="min-h-4 text-[11px] text-red-300" aria-live="polite"></p>
                                <button type="submit" class="min-h-11 w-full rounded-lg bg-amazon-yellow font-black text-amazon-navy transition hover:bg-amazon-orange active:scale-[.99]">حفظ التقييم</button>
                            ` : '<p class="text-xs text-gray-300">سجّل الدخول أو أنشئ حساباً لإضافة تقييم ومراجعة.</p><button type="button" onclick="openAuthModal(); closeProductModal();" class="min-h-11 w-full rounded-lg border border-amazon-yellow text-amazon-yellow hover:bg-amazon-yellow hover:text-amazon-navy">تسجيل الدخول</button>'}
                        </form>
                    </div>
                `;
                const summaryElement = document.getElementById('productReviewSummary');
                if (summaryElement) summaryElement.textContent = `${summary.rating} (${summary.count} تقييم)`;
                initInteractiveReviewStars(existingReview?.rating || 0);
            } catch (error) {
                showToast('تعذر عرض مراجعات هذا المنتج.', 'navy');
            }
        }

        function initInteractiveReviewStars(initialRating = 0) {
            const input = document.getElementById('productReviewRating');
            const starsContainer = document.getElementById('productReviewStars');
            if (!input || !starsContainer) return;

            const paintStars = rating => {
                starsContainer.querySelectorAll('.review-star').forEach(button => {
                    const buttonRating = Number(button.dataset.rating);
                    const selected = buttonRating <= rating;
                    button.classList.toggle('text-amazon-yellow', selected);
                    button.classList.toggle('text-gray-500', !selected);
                    button.setAttribute('aria-checked', String(buttonRating === rating));
                    button.querySelector('i')?.classList.toggle('fa-solid', selected);
                    button.querySelector('i')?.classList.toggle('fa-regular', !selected);
                });
            };

            starsContainer.querySelectorAll('.review-star').forEach(button => {
                const rating = Number(button.dataset.rating);
                button.addEventListener('mouseenter', () => paintStars(rating));
                button.addEventListener('focus', () => paintStars(rating));
                button.addEventListener('click', () => {
                    input.value = String(rating);
                    paintStars(rating);
                    const ratingError = document.getElementById('productReviewRatingError');
                    if (ratingError) ratingError.textContent = '';
                });
            });
            starsContainer.addEventListener('mouseleave', () => paintStars(Number(input.value) || initialRating));
            paintStars(Number(input.value) || initialRating);
        }

        async function deleteProductReview(reviewId) {
            if (!isStoreAdmin()) {
                showToast('هذه العملية متاحة للمسؤولين فقط.', 'error');
                return;
            }
            const safeReviewId = String(reviewId || '').trim();
            if (!safeReviewId || safeReviewId.includes('/')) {
                showToast('تعذر تحديد التقييم المراد حذفها.', 'error');
                return;
            }
            if (!window.confirm('هل أنت تأكد من رغبتك في حذف هذا التقييم؟')) return;
            if (typeof window.deleteProductRating !== 'function') {
                showToast('خدمة حذف التقييمات غير جاهزة. أعد تحميل الصفحة.', 'error');
                return;
            }
            try {
                await window.deleteProductRating(safeReviewId);
                showToast('تم حذف التقييم بنجاح.', 'success');
            } catch (error) {
                console.error('Product review deletion failed:', error);
                showToast('تعذر حذف التقييم. تحقق من صلاحيات المسؤول وحاول مرة أخرى.', 'error');
            }
        }

        // حفظ تقييم واحد لكل مستخدم ومنتج مع إتاحة تعديله لاحقاً.
        async function submitProductReview(event, productId) {
            event.preventDefault();
            try {
                if (!activeUser || !activeUserId) {
                    showToast('سجّل الدخول قبل إضافة تقييم للمنتج.', 'navy');
                    document.getElementById('productReviewForm')?.scrollIntoView({ behavior: 'smooth', block: 'center' });
                    return;
                }
                const product = productsData.find(item => item.id === productId);
                const rating = Number(document.getElementById('productReviewRating')?.value || 0);
                const comment = document.getElementById('productReviewComment')?.value.trim() || '';
                const ratingError = document.getElementById('productReviewRatingError');
                const commentError = document.getElementById('productReviewCommentError');
                let invalid = false;
                if (!Number.isInteger(rating) || rating < 1 || rating > 5) {
                    if (ratingError) ratingError.textContent = 'اختر تقييمًا من نجمة واحدة إلى 5 نجوم.';
                    invalid = true;
                } else if (ratingError) ratingError.textContent = '';
                if (comment.length < 3 || comment.length > 1000) {
                    if (commentError) commentError.textContent = comment.length < 3 ? 'اكتب مراجعة لا تقل عن 3 أحرف.' : 'المراجعة طويلة جدًا.';
                    invalid = true;
                } else if (commentError) commentError.textContent = '';
                if (!product || invalid) {
                    if (!product) showToast('تعذر العثور على المنتج.', 'navy');
                    return;
                }

                const firebaseUser = firebaseAuthenticatedUser;
                if (!firebaseUser?.uid) {
                    showToast('سجّل الدخول بحساب Firebase لإضافة التقييم ومزامنته.', 'navy');
                    openAuthModal();
                    return;
                }
                if (typeof window.writeProductRating !== 'function') {
                    throw new Error('خدمة التقييمات غير جاهزة بعد. أعد تحميل الصفحة.');
                }
                const existingIndex = (productReviewsById[productId] || [])
                    .findIndex(review => review.userId === firebaseUser.uid);
                await window.writeProductRating({
                    productId: Number(productId),
                    userId: firebaseUser.uid,
                    rating,
                    comment
                });
                filterProducts();
                renderRecommendations();
                renderPaginatedGrid();
                showToast(existingIndex >= 0 ? 'تم تحديث تقييمك للمنتج.' : 'شكراً لمشاركة تقييمك للمنتج.');
            } catch (error) {
                console.error('Product review submission failed:', error);
                showToast(error.message || 'تعذر حفظ تقييمك. حاول مرة أخرى.', 'error');
            }
        }

        // استعادة ملفات المستخدمين والتحقق من بنيتها قبل استعادة جلسة المستخدم النشط.
        function loadStoreData() {
            try {
                usersById = {};
                resetActiveUserState();
                const savedData = localStorage.getItem(loyaltyStorageKey);
                if (!savedData) return true;

                const parsedData = JSON.parse(savedData);
                if (!parsedData || !parsedData.users || typeof parsedData.users !== 'object') {
                    throw new Error('Invalid saved user data');
                }

                usersById = Object.fromEntries(Object.entries(parsedData.users)
                    .filter(([id, user]) => id && user && user.id === id &&
                        typeof user.name === 'string' && typeof user.phone === 'string' &&
                        typeof user.email === 'string')
                    .map(([id, user]) => [id, {
                        ...user,
                        loyaltyPoints: Number.isFinite(user.loyaltyPoints) && user.loyaltyPoints >= 0 ? Math.floor(user.loyaltyPoints) : 0,
                        cart: validateStoredCart(user.cart),
                        trash: validateStoredCart(user.trash),
                        orders: validateStoredOrders(user.orders),
                        appliedLoyaltyPoints: user.appliedLoyaltyPoints === true,
                        wishlist: Array.isArray(user.wishlist)
                            ? [...new Set(user.wishlist.filter(id => Number.isInteger(id) && productsData.some(product => product.id === id)))]
                            : [],
                        priceAlerts: Array.isArray(user.priceAlerts)
                            ? [...new Set(user.priceAlerts.filter(id => Number.isInteger(id) && productsData.some(product => product.id === id)))]
                            : [],
                        notifications: Array.isArray(user.notifications)
                            ? user.notifications.filter(note => note && typeof note.id === 'string' &&
                                typeof note.message === 'string' && typeof note.createdAt === 'string').slice(0, 50)
                            : [],
                        appliedCouponCode: activePromoCoupons[user.appliedCouponCode] ? user.appliedCouponCode : ''
                    }]));

                const requestedActiveId = firebaseAuthenticatedUser
                    ? `firebase-${firebaseAuthenticatedUser.uid}`
                    : '';
                const requestedProfile = usersById[requestedActiveId];
                if (requestedActiveId && requestedProfile &&
                    requestedProfile.firebaseUid === firebaseAuthenticatedUser.uid) {
                    activateUserState(requestedActiveId);
                }
                return true;
            } catch (error) {
                usersById = {};
                resetActiveUserState();
                showToast('تعذر قراءة بيانات الولاء والطلبات المحفوظة من هذا المتصفح.', 'navy');
                return false;
            }
        }

        // استعادة الكتالوج والحسابات والتقييمات والعروض بالترتيب الصحيح قبل عرض المتجر.
        function loadStoreDataFromStorage() {
            try {
                const catalogLoaded = loadCatalogData();
                updatePriceRangeBounds();
                loadPromoCoupons();
                loadQuizCoupons();
                loadCurrencySettings();
                loadFlashSaleState();
                loadSpinState();
                const accountsLoaded = loadStoreData();
                const reviewsLoaded = loadProductReviews();
                if (!catalogLoaded || !accountsLoaded || !reviewsLoaded) {
                    showToast('تم تحميل المتجر مع تجاوز بعض البيانات المحلية غير الصالحة.', 'warning');
                }
                return catalogLoaded && accountsLoaded && reviewsLoaded;
            } catch (error) {
                resetActiveUserState();
                showToast('تعذر استعادة بيانات المتجر المحفوظة. أعد تحميل الصفحة وحاول مجدداً.', 'error');
                return false;
            }
        }

        // حفظ تعديلات الاسم والهاتف والعنوان فور إدخالها داخل ملف العميل النشط.
        function persistCheckoutProfileField(event) {
            try {
                if (!activeUser || !activeUserId || !event?.currentTarget) return;
                const fieldMap = {
                    custName: 'name',
                    custPhone: 'phone',
                    custAddress: 'address'
                };
                const profileField = fieldMap[event.currentTarget.id];
                if (!profileField) return;
                const value = event.currentTarget.value.trim();
                if (activeUser[profileField] === value) return;
                const profileSavedLocally = saveStoreData({ profile: { [profileField]: value } });
                if (!profileSavedLocally && !activeUser.firebaseUid) return;
                if (!profileSavedLocally) {
                    activeUser = { ...activeUser, [profileField]: value };
                    usersById[activeUserId] = activeUser;
                }
                if (activeUser.firebaseUid && typeof window.updateFirestoreUserProfile === 'function') {
                    const firestoreField = profileField === 'name'
                        ? { displayName: value }
                        : profileField === 'phone'
                            ? { phoneNumber: value }
                            : { address: value };
                    window.updateFirestoreUserProfile(firestoreField).catch(error => {
                        console.error('Firebase checkout profile synchronization failed:', error);
                        showToast('تعذر مزامنة بيانات الملف مع Firestore.', 'error');
                    });
                }
                if (profileField === 'name') {
                    const headerName = document.getElementById('accountHeaderName');
                    const profileName = document.getElementById('crmProfileName');
                    if (headerName) headerName.textContent = value ? `مرحباً، ${value}` : 'مرحباً بك';
                    if (profileName) profileName.textContent = value || 'لا يوجد مستخدم نشط';
                }
            } catch (error) {
                showToast('تعذر مزامنة تحديث ملف العميل.', 'error');
            }
        }

        // تحميل نسخة الكتالوج المحفوظة والتحقق من الحقول قبل استبدال بيانات المنتجات الافتراضية.
        function loadCatalogData() {
            try {
                const savedCatalog = localStorage.getItem(catalogStorageKey);
                if (!savedCatalog) return true;

                const parsedCatalog = JSON.parse(savedCatalog);
                if (!Array.isArray(parsedCatalog)) throw new Error('Invalid saved catalog');
                const seenIds = new Set();
                const validatedProducts = parsedCatalog.filter(product => {
                    if (!product || isSyntheticCatalogPlaceholder(product) ||
                        product.isArchived === true ||
                        !Number.isSafeInteger(product.id) || product.id <= 0 ||
                        seenIds.has(product.id) ||
                        typeof product.name !== 'string' || !product.name.trim() ||
                        product.name.length > 140 || !productCategories.includes(product.category) ||
                        typeof product.specs !== 'string' || product.specs.length > 500 ||
                        typeof product.brand !== 'string' ||
                        !Number.isFinite(product.price) || product.price < 0 ||
                        !Number.isFinite(product.oldPrice) || product.oldPrice < 0 ||
                        !Number.isInteger(product.stock) || product.stock < 0 ||
                        !isSafeProductImageUrl(product.img) ||
                        !Number.isFinite(Number(product.rating)) ||
                        !Number.isFinite(Number(product.reviews))) return false;
                    seenIds.add(product.id);
                    return true;
                }).map(product => ({
                        ...product,
                        name: product.name.trim(),
                        specs: product.specs.trim(),
                        price: Number(product.price),
                        oldPrice: Number(product.oldPrice),
                        stock: Number(product.stock),
                        rating: '0.0',
                        reviews: 0,
                        score: Number.isFinite(product.score) ? product.score : 0,
                        isDeal: product.isDeal === true
                    }));
                if (!validatedProducts.length) throw new Error('Saved catalog contains no valid products');
                const uniqueProducts = removeExactDuplicateCatalogProducts(validatedProducts);
                const existingSeedIds = new Set(uniqueProducts
                    .map(product => product.catalogSeedId)
                    .filter(seedId => typeof seedId === 'string'));
                let nextProductId = uniqueProducts.reduce((highest, product) => Math.max(highest, product.id), 0) + 1;
                const newDefaultProducts = defaultCatalogProducts
                    .filter(product => product.catalogSeedId?.startsWith('default-v2-') &&
                        !existingSeedIds.has(product.catalogSeedId))
                    .map(product => ({ ...product, id: nextProductId++ }));
                const mergedProducts = removeExactDuplicateCatalogProducts([...uniqueProducts, ...newDefaultProducts]);
                if (!mergedProducts.length) throw new Error('Saved catalog contains no valid products');
                if (validatedProducts.length !== parsedCatalog.length ||
                    uniqueProducts.length !== validatedProducts.length ||
                    newDefaultProducts.length) {
                    writeCatalogSnapshot(mergedProducts);
                }
                productsData.splice(0, productsData.length, ...mergedProducts);
                filteredProductsList = [...productsData];
                return true;
            } catch (error) {
                showToast('تعذر تحميل تغييرات الكتالوج المحفوظة؛ سيُستخدم الكتالوج الافتراضي.', 'error');
                return false;
            }
        }

        // حفظ نسخة الكتالوج كاملة حتى تبقى الإضافات والتعديلات بعد إعادة فتح الصفحة.
        function persistCatalogProducts(nextProducts) {
            try {
                const uniqueProducts = removeExactDuplicateCatalogProducts(nextProducts);
                const previousProducts = [...productsData];
                if (!writeCatalogSnapshot(uniqueProducts)) return false;
                productsData.splice(0, productsData.length, ...uniqueProducts);
                filteredProductsList = [...productsData];
                recordPriceDropNotifications(previousProducts, uniqueProducts);
                updatePriceRangeBounds();
                cart = cart.map(item => {
                    const product = productsData.find(entry => entry.id === item.id);
                    return product ? { ...product, qty: item.qty } : null;
                }).filter(Boolean);
                trash = trash.map(item => {
                    const product = productsData.find(entry => entry.id === item.id);
                    return product ? { ...product, qty: item.qty } : null;
                }).filter(Boolean);
                if (activeUser) saveStoreData({ cartItems: cart, trashItems: trash });
                renderHomeFeatured();
                renderHorizontalDeals();
                renderWishlistPage();
                filterProducts();
                updateCartUI();
                updateTrashUI();
                renderAdminDashboard();
                const totalProductsCountText = document.getElementById('totalProductsCountText');
                if (totalProductsCountText) {
                    totalProductsCountText.textContent = productsData.length.toLocaleString('ar-EG');
                }
                return true;
            } catch (error) {
                showToast('تعذر حفظ الكتالوج محلياً. تحقق من مساحة التخزين وحاول مرة أخرى.', 'error');
                return false;
            }
        }

            // إنشاء تنبيه لكل عميل مشترك عند خفض سعر منتج وحفظه داخل ملفه الشخصي.
            function recordPriceDropNotifications(previousProducts, nextProducts) {
                try {
                    const drops = nextProducts.flatMap(nextProduct => {
                        const previousProduct = previousProducts.find(product => product.id === nextProduct.id);
                        return previousProduct && nextProduct.price < previousProduct.price
                            ? [{ productId: nextProduct.id, name: nextProduct.name, oldPrice: previousProduct.price, newPrice: nextProduct.price }]
                            : [];
                    });
                    if (!drops.length) return;
                    let activeUserReceivedNotice = false;
                    let hasNewNotifications = false;
                    const nextUsers = Object.fromEntries(Object.entries(usersById).map(([userId, user]) => {
                        const alerts = new Set(user.priceAlerts || []);
                        const newNotifications = drops.filter(drop => alerts.has(drop.productId)).map(drop => ({
                            id: `price-${drop.productId}-${Date.now()}-${userId}`,
                            productId: drop.productId,
                            message: `انخفض سعر ${drop.name} من ${drop.oldPrice} إلى ${drop.newPrice} ج.م.`,
                            oldPrice: drop.oldPrice,
                            newPrice: drop.newPrice,
                            productName: drop.name,
                            createdAt: new Date().toISOString()
                        }));
                        if (newNotifications.length) hasNewNotifications = true;
                        if (userId === activeUserId && newNotifications.length) activeUserReceivedNotice = true;
                        return [userId, {
                            ...user,
                            notifications: [...newNotifications, ...(user.notifications || [])].slice(0, 50)
                        }];
                    }));
                    if (!hasNewNotifications) return;
                    localStorage.setItem(loyaltyStorageKey, JSON.stringify({ activeUserId, users: nextUsers }));
                    usersById = nextUsers;
                    if (activeUserId && usersById[activeUserId]) activeUser = usersById[activeUserId];
                    renderPriceNotifications();
                    if (activeUserReceivedNotice) showToast('أحد المنتجات التي تتابعها أصبح أقل سعراً.');
                } catch (error) {
                    showToast('تم تحديث سعر المنتج، لكن تعذر حفظ تنبيه انخفاض السعر.', 'error');
                }
            }

            // بناء زر متابعة السعر وإلغاء المتابعة بحسب حالة المستخدم النشط.
            function renderPriceAlertButton(productId, compact = false) {
                const isWatching = Boolean(activeUser?.priceAlerts?.includes(productId));
                const text = isWatching ? 'إلغاء تنبيه السعر' : 'نبّهني عند انخفاض السعر';
                return `<button type="button" onclick="event.stopPropagation(); togglePriceAlert(${productId})" aria-pressed="${isWatching}" class="rounded border border-emerald-200 bg-emerald-50 px-2 py-1 text-[10px] font-bold text-emerald-800 hover:bg-emerald-100">
                    <i class="fa-solid fa-bell ml-1" aria-hidden="true"></i>${compact ? (isWatching ? 'متابعة السعر مفعلة' : 'تابع السعر') : text}
                </button>`;
            }

            // إضافة المنتج لقائمة تنبيهات الحساب الحالي أو إزالته منها.
            function togglePriceAlert(productId) {
                if (!activeUser || !productsData.some(product => product.id === productId)) {
                    showToast('سجّل الدخول أولاً لمتابعة أسعار المنتجات.', 'info');
                    navigateTo('crm');
                    return;
                }
                const alerts = new Set(activeUser.priceAlerts || []);
                const isWatching = alerts.has(productId);
                if (isWatching) alerts.delete(productId);
                else alerts.add(productId);
                if (!saveStoreData({ profile: { priceAlerts: [...alerts] } })) return;
                renderHomeFeatured();
                renderHorizontalDeals();
                renderWishlistPage();
                renderPaginatedGrid();
                if (currentProductModalId !== null) openProductModal(currentProductModalId);
                showToast(isWatching ? 'تم إلغاء تنبيه انخفاض السعر.' : 'سننبهك عند خفض سعر المنتج.');
            }

            // عرض تنبيهات انخفاض الأسعار المحفوظة في حساب العميل الحالي.
            function renderPriceNotifications() {
                const list = document.getElementById('priceNotificationsList');
                if (!list) return;
                const notifications = activeUser?.notifications || [];
                if (!activeUser || !notifications.length) {
                    list.innerHTML = `<p class="text-gray-500">${activeUser ? 'لا توجد تنبيهات حتى الآن.' : 'سجّل الدخول لمشاهدة تنبيهات الأسعار.'}</p>`;
                    return;
                }
                list.innerHTML = notifications.map(note => `
                    <article class="rounded border border-green-200 bg-green-50 p-3">
                        <p class="font-bold text-green-900">انخفض سعر ${escapeHtml(note.productName || note.message)}${Number.isFinite(note.oldPrice) ? ` من ${formatMoney(note.oldPrice)} إلى ${formatMoney(note.newPrice)}.` : ''}</p>
                        <time class="mt-1 block text-[10px] text-gray-500">${escapeHtml(new Date(note.createdAt).toLocaleString('ar-EG'))}</time>
                    </article>
                `).join('');
            }

            // مسح سجل تنبيهات العميل النشط مع الاحتفاظ باشتراكاته في الأسعار.
            function clearPriceNotifications() {
                if (!activeUser) return;
                if (!saveStoreData({ profile: { notifications: [] } })) return;
                renderPriceNotifications();
                showToast('تم مسح تنبيهات الأسعار.');
            }

        // حفظ نسخة الكتالوج دون تغيير الذاكرة؛ يُستخدم ذلك للتحقق قبل إتمام الطلبات.
        function writeCatalogSnapshot(products) {
            try {
                localStorage.setItem(catalogStorageKey, JSON.stringify(products));
                return true;
            } catch (error) {
                showToast('تعذر حفظ المخزون في هذا المتصفح. لم يتم اعتماد التغيير.', 'error');
                return false;
            }
        }

        // قبول روابط الصور الآمنة التي تستخدم HTTP أو HTTPS فقط.
        function isSafeProductImageUrl(value) {
            if (typeof value !== 'string' || !value.trim()) return false;
            try {
                return ['http:', 'https:'].includes(new URL(value).protocol);
            } catch (error) {
                return false;
            }
        }

        // تحديث مؤشرات المتجر وقوائم المنتجات والطلبات من بيانات المتصفح الحالية.
        function renderAdminDashboard() {
            if (!isStoreAdmin() || !document.getElementById('page-admin')) return;
            renderAdminMetrics();
            renderAdminCatalog();
            renderAdminOrders();
            renderAdminCategories();
            renderAdminUsers();
            renderAdminCharts();
        }

        let adminRevenueChartInstance = null;
        let adminCategoryChartInstance = null;

        function renderAdminCharts() {
            if (!window.Chart ||
                !document.getElementById('adminRevenueChart') ||
                !document.getElementById('adminCategoryChart')) return;
            const theme = getComputedStyle(document.documentElement);
            const primaryColor = theme.getPropertyValue('--accent-primary').trim();
            const primaryHoverColor = theme.getPropertyValue('--accent-primary-hover').trim();
            const primaryTextColor = theme.getPropertyValue('--text-primary').trim();
            const secondaryTextColor = theme.getPropertyValue('--text-secondary').trim();
            const cardBackground = theme.getPropertyValue('--bg-card').trim();
            const allOrders = Array.isArray(firestoreOrders) ? firestoreOrders : [];
            const monthly = new Map();
            allOrders.forEach(order => {
                if (isOrderCancelled(order)) return;
                const dateValue = typeof order.createdAt?.toDate === 'function'
                    ? order.createdAt.toDate()
                    : new Date(order.createdAt || order.timestamp || order.date);
                const key = Number.isNaN(dateValue.getTime()) ? 'غير معروف' :
                    `${dateValue.getFullYear()}-${String(dateValue.getMonth() + 1).padStart(2, '0')}`;
                monthly.set(key, (monthly.get(key) || 0) + Math.max(0, parseOrderPrice(order) - parseOrderRefund(order)));
            });
            const monthKeys = [...monthly.keys()].sort().slice(-12);
            const revenueLabels = monthKeys.map(key => key === 'غير معروف' ? key :
                new Intl.DateTimeFormat('ar-EG', { month: 'short', year: 'numeric' }).format(new Date(`${key}-01T00:00:00`)));

            if (adminRevenueChartInstance) adminRevenueChartInstance.destroy();
            adminRevenueChartInstance = new Chart(document.getElementById('adminRevenueChart'), {
                type: 'line',
                data: {
                    labels: revenueLabels,
                    datasets: [{
                        label: 'الإيرادات (ج.م)',
                        data: monthKeys.map(key => monthly.get(key) || 0),
                        borderColor: primaryColor,
                        backgroundColor: 'rgba(30, 58, 138, 0.14)',
                        pointBackgroundColor: primaryColor,
                        pointBorderColor: cardBackground,
                        pointRadius: 3,
                        pointHoverRadius: 6,
                        fill: true,
                        tension: .35
                    }]
                },
                options: {
                    responsive: true,
                    maintainAspectRatio: false,
                    interaction: { intersect: false, mode: 'index' },
                    scales: {
                        x: {
                            grid: { display: false },
                            ticks: { color: secondaryTextColor, font: { family: 'Cairo', size: 11 } }
                        },
                        y: {
                            beginAtZero: true,
                            grid: { color: 'rgba(148,163,184,.16)' },
                            ticks: {
                                color: secondaryTextColor,
                                font: { family: 'Cairo', size: 11 },
                                callback: value => Number(value).toLocaleString('ar-EG')
                            }
                        }
                    },
                    plugins: {
                        legend: { display: false },
                        tooltip: {
                            rtl: true,
                            backgroundColor: cardBackground,
                            borderColor: '#e2e8f0',
                            borderWidth: 1,
                            titleColor: primaryTextColor,
                            bodyColor: secondaryTextColor,
                            titleFont: { family: 'Cairo' },
                            bodyFont: { family: 'Cairo' },
                            callbacks: {
                                label: context => `${Number(context.parsed.y).toLocaleString('ar-EG')} ج.م.`
                            }
                        }
                    }
                }
            });

            const categoryCounts = {};
            productsData.forEach(product => {
                const category = product.category || 'uncategorized';
                categoryCounts[category] = (categoryCounts[category] || 0) + 1;
            });
            const categoryEntries = Object.entries(categoryCounts);
            const fallbackCategoryLabels = {
                laptops: 'لابتوبات',
                phones: 'هواتف',
                monitors: 'شاشات',
                audio: 'صوتيات',
                gaming: 'ألعاب',
                cameras: 'كاميرات',
                smarthome: 'منزل ذكي',
                cables: 'ملحقات',
                uncategorized: 'غير مصنف'
            };
            const getCategoryLabel = categoryId =>
                firestoreCategories.find(category => category.id === categoryId)?.name
                || fallbackCategoryLabels[categoryId]
                || categoryId;
            if (adminCategoryChartInstance) adminCategoryChartInstance.destroy();
            adminCategoryChartInstance = new Chart(document.getElementById('adminCategoryChart'), {
                type: 'doughnut',
                data: {
                    labels: categoryEntries.map(([category]) => getCategoryLabel(category)),
                    datasets: [{
                        data: categoryEntries.map(([, count]) => count),
                        backgroundColor: [
                            primaryColor,
                            primaryHoverColor,
                            '#3b82f6',
                            '#60a5fa',
                            '#93c5fd',
                            '#166534',
                            '#f59e0b',
                            '#dc2626'
                        ]
                    }]
                },
                options: {
                    responsive: true,
                    maintainAspectRatio: false,
                    cutout: '68%',
                    plugins: {
                        legend: {
                            rtl: true,
                            position: 'bottom',
                            labels: {
                                usePointStyle: true,
                                pointStyle: 'circle',
                                padding: 18,
                                color: secondaryTextColor,
                                font: { family: 'Cairo', size: 11 }
                            }
                        },
                        tooltip: {
                            rtl: true,
                            backgroundColor: cardBackground,
                            borderColor: 'rgba(148,163,184,.2)',
                            borderWidth: 1,
                            titleColor: primaryTextColor,
                            bodyColor: secondaryTextColor,
                            titleFont: { family: 'Cairo' },
                            bodyFont: { family: 'Cairo' }
                        }
                    }
                }
            });
        }

        // احتساب المبيعات والعملاء والطلبات دون جمع الطلبات الملغاة ضمن المبيعات.
        function renderAdminMetrics() {
            if (!isStoreAdmin() || !document.getElementById('page-admin')) return;
            const realtimeOrders = Array.isArray(firestoreOrders) ? firestoreOrders : [];
            const validOrders = realtimeOrders.filter(order => {
                const amount = parseOrderPrice(order);
                return Number.isFinite(amount);
            });
            const salesTotal = validOrders.reduce((sum, order) => {
                if (isOrderCancelled(order)) return sum;
                return sum + Math.max(0, parseOrderPrice(order) - parseOrderRefund(order));
            }, 0);
            document.getElementById('adminTotalSales').textContent = formatMoney(salesTotal);
            const completedOrderIds = new Set(
                validOrders
                    .filter(isOrderCompleted)
                    .map(order => String(order.orderId || order.id || '').trim())
                    .filter(Boolean)
            );
            document.getElementById('adminCompletedOrders').textContent =
                (completedOrderIds.size || validOrders.filter(isOrderCompleted).length).toLocaleString('ar-EG');
            const uniqueOrderIds = new Set(
                validOrders
                    .map(order => String(order.orderId || order.id || '').trim())
                    .filter(Boolean)
            );
            document.getElementById('adminTotalOrders').textContent =
                (uniqueOrderIds.size || validOrders.length).toLocaleString('ar-EG');
            document.getElementById('adminRegisteredUsers').textContent =
                firestoreUsers.length.toLocaleString('ar-EG');

            const inventoryCounts = { available: 0, low: 0, out: 0 };
            productsData.forEach(product => {
                inventoryCounts[getAdminProductStockStatus(product.stock)] += 1;
            });
            document.getElementById('adminInventoryTotal').textContent =
                productsData.length.toLocaleString('ar-EG');
            document.getElementById('adminHealthyStockCount').textContent =
                inventoryCounts.available.toLocaleString('ar-EG');
            document.getElementById('adminLowStockCount').textContent =
                inventoryCounts.low.toLocaleString('ar-EG');
            document.getElementById('adminOutOfStockCount').textContent =
                inventoryCounts.out.toLocaleString('ar-EG');

            const totalProducts = productsData.length;
            [
                ['adminHealthyStockBar', inventoryCounts.available],
                ['adminLowStockBar', inventoryCounts.low],
                ['adminOutOfStockBar', inventoryCounts.out]
            ].forEach(([barId, count]) => {
                const bar = document.getElementById(barId);
                if (bar) bar.style.width = `${totalProducts ? (count / totalProducts) * 100 : 0}%`;
            });
        }

        // توحيد فحص حالات الإكمال والإلغاء لدقة المؤشرات المالية.
        function isOrderCompleted(order) {
            const statusText = [
                order.status,
                order.statusLabel,
                order.deliveryStage
            ].filter(value => value !== null && value !== undefined && String(value).trim())
                .map(value => String(value).trim())
                .join(' ')
                .toLocaleLowerCase('ar-EG');
            return statusText.includes('مكتمل')
                || statusText.includes('تم التوصيل')
                || statusText.includes('تم التسليم')
                || statusText.includes('delivered')
                || statusText.includes('completed');
        }

        function getAdminProductStockStatus(stockValue) {
            const stock = Number(stockValue);
            if (!Number.isFinite(stock) || stock <= 0) return 'out';
            return stock <= 5 ? 'low' : 'available';
        }

        // استثناء الطلبات الملغاة من إجمالي المبيعات المسجلة.
        function isOrderCancelled(order) {
            const statusText = [
                order.status,
                order.statusLabel,
                order.deliveryStage
            ].filter(value => value !== null && value !== undefined && String(value).trim())
                .map(value => String(value).trim())
                .join(' ')
                .toLocaleLowerCase('ar-EG');
            return statusText.includes('ملغي')
                || statusText.includes('ملغى')
                || statusText.includes('cancelled')
                || statusText.includes('canceled');
        }

        function parseOrderPrice(order) {
            const rawPrice = order?.totalPrice ?? order?.total ?? order?.unitPrice ?? 0;
            if (typeof rawPrice === 'string') {
                const normalized = rawPrice
                    .replace(/[^\d,.-]/g, '')
                    .replace(/,/g, '');
                return Number.parseFloat(normalized);
            }
            const numericPrice = Number(rawPrice);
            return Number.isFinite(numericPrice) ? numericPrice : NaN;
        }

        function parseOrderRefund(order) {
            const numericRefund = Number(order?.refundAmount || 0);
            return Number.isFinite(numericRefund) ? Math.max(0, numericRefund) : 0;
        }

        function filterAdminCatalogByStock(stockStatus) {
            if (!isStoreAdmin()) {
                showToast('تتطلب هذه العملية حساب مدير معتمداً.', 'error');
                return;
            }
            if (!['available', 'low', 'out'].includes(stockStatus)) {
                showToast('تعذر تحديد حالة المخزون المطلوبة.', 'error');
                return;
            }
            const filter = document.getElementById('adminProductStatusFilter');
            if (!filter) {
                showToast('تعذر العثور على أداة تصفية المخزون.', 'error');
                return;
            }
            filter.value = stockStatus;
            renderAdminCatalog();
            document.getElementById('adminCatalogSection')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }

        // عرض كتالوج الإدارة مع فتح نموذج التعديل الحالي لكل منتج.
        function renderAdminCatalog() {
            if (!isStoreAdmin()) return;
            const rows = document.getElementById('adminCatalogRows');
            if (!rows) return;
            const search = (document.getElementById('adminProductSearch')?.value || '').trim().toLocaleLowerCase();
            const stockFilter = document.getElementById('adminProductStatusFilter')?.value || 'all';
            const categoryLabels = {
                laptops: 'لابتوبات',
                phones: 'هواتف',
                monitors: 'شاشات',
                audio: 'صوتيات',
                gaming: 'ألعاب',
                cameras: 'كاميرات',
                smarthome: 'منزل ذكي',
                cables: 'ملحقات'
            };
            const products = productsData.filter(product => {
                const matchesSearch = `${product.name} ${product.brand || ''} ${product.category}`.toLocaleLowerCase().includes(search);
                const matchesStock = stockFilter === 'all' || getAdminProductStockStatus(product.stock) === stockFilter;
                return matchesSearch && matchesStock;
            });
            rows.innerHTML = products.map(product => {
                const stockStatus = getAdminProductStockStatus(product.stock);
                const stockStatusClasses = {
                    available: { badge: 'bg-emerald-50 text-emerald-700', dot: 'bg-emerald-500', label: 'متوفر' },
                    low: { badge: 'bg-emerald-50 text-emerald-700', dot: 'bg-emerald-500', label: 'مخزون منخفض' },
                    out: { badge: 'bg-rose-50 text-rose-700', dot: 'bg-rose-500', label: 'نفدت الكمية' }
                }[stockStatus];
                return `
                <tr class="border-b border-slate-100 transition-colors hover:bg-slate-50/80">
                    <td class="p-3">
                        <div class="flex min-w-64 items-center gap-3">
                            <img src="${escapeHtml(product.img)}" alt="${escapeHtml(product.name)}" loading="lazy" class="h-11 w-11 shrink-0 rounded-lg border border-slate-200 object-cover">
                            <div class="min-w-0">
                                <span class="block whitespace-normal break-words font-bold leading-5 text-slate-900">${escapeHtml(product.name)}</span>
                                <span class="mt-0.5 block text-[10px] text-slate-500" dir="ltr">SKU: ${escapeHtml(String(product.sku || product.id))}</span>
                            </div>
                        </div>
                    </td>
                    <td class="whitespace-nowrap p-3">
                        <span class="inline-flex rounded-full border border-slate-200 bg-slate-50 px-2.5 py-1 text-[10px] font-bold text-slate-600">${escapeHtml(firestoreCategories.find(category => category.id === product.category)?.name || categoryLabels[product.category] || product.category)}</span>
                    </td>
                    <td class="whitespace-nowrap p-3 font-bold text-slate-800">${Number(product.price).toLocaleString('ar-EG', { maximumFractionDigits: 2 })} ج.م.</td>
                    <td class="whitespace-nowrap p-3 font-semibold text-slate-700">${Number(product.stock).toLocaleString('ar-EG')}</td>
                    <td class="whitespace-nowrap p-3">
                        <span class="inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[10px] font-bold ${stockStatusClasses.badge}">
                            <span class="h-1.5 w-1.5 rounded-full ${stockStatusClasses.dot}"></span>
                            ${stockStatusClasses.label}
                        </span>
                    </td>
                    <td class="p-3">
                        <div class="flex items-center justify-center gap-2 whitespace-nowrap">
                            <button type="button" onclick="openEditAdminProduct(${product.id})" class="inline-flex min-h-9 items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 text-[11px] font-bold text-slate-700 transition hover:border-emerald-300 hover:bg-emerald-50 hover:text-emerald-800" aria-label="تعديل ${escapeHtml(product.name)}">
                                <i class="fa-solid fa-pen text-[10px]" aria-hidden="true"></i>تعديل
                            </button>
                            <button type="button" onclick="deleteAdminProduct(${product.id})" class="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-500 transition hover:border-rose-200 hover:bg-rose-50 hover:text-rose-600" aria-label="حذف ${escapeHtml(product.name)}" title="حذف المنتج">
                                <i class="fa-regular fa-trash-can" aria-hidden="true"></i>
                            </button>
                        </div>
                    </td>
                </tr>
            `;
            }).join('') || '<tr><td colspan="6" class="p-8 text-center text-xs font-semibold text-slate-500">لا توجد منتجات مطابقة.</td></tr>';
            document.getElementById('adminCatalogCount').textContent =
                `عرض ${products.length.toLocaleString('ar-EG')} من أصل ${productsData.length.toLocaleString('ar-EG')} منتج`;
        }

        // التحقق من السعر والمخزون ثم حفظ تعديل المنتج المحدد.
        async function saveAdminProduct(productId) {
            if (!isStoreAdmin()) {
                showToast('غير مصرح لك بتعديل المنتجات.', 'error');
                return;
            }
            const product = productsData.find(entry => entry.id === productId);
            const price = Number(document.getElementById(`adminPrice-${productId}`)?.value);
            const stockInput = document.getElementById(`adminStock-${productId}`)?.value;
            const stock = Number(stockInput);
            const image = document.getElementById(`adminImage-${productId}`)?.value.trim();
            const imageSource = document.getElementById(`adminImageSource-${productId}`)?.value.trim();
            const imageChanged = Boolean(product && image !== product.img);
            if (!product || !Number.isFinite(price) || price <= 0 || price > 100000000 ||
                !Number.isInteger(stock) || stock < 0 || stock > 1000000 || !isSafeProductImageUrl(image) ||
                (imageChanged && !isSafeProductImageUrl(imageSource))) {
                showToast('أدخل سعراً صالحاً ومخزوناً صحيحاً، وعند تغيير الصورة أضف صفحة موثوقة للموديل.', 'error');
                return;
            }
            try {
                await window.updateFirestoreProduct(productId, {
                    price,
                    oldPrice: price < product.price ? product.price : product.oldPrice,
                    stock,
                    img: image,
                    ...(imageChanged ? { imageSourceUrl: imageSource } : {})
                });
                showToast('تم حفظ المنتج في Firestore وتحديث المتجر.');
            } catch (error) {
                console.error('Firestore product update failed:', error);
                showToast(error.message || 'تعذر تحديث المنتج في Firestore. تحقق من الصلاحيات والاتصال.', 'error');
            }
        }

        // إضافة منتج جديد بعد التحقق من تطابق صورة الموديل ومصادر السعر والصورة.
        async function addAdminProduct(event) {
            event.preventDefault();
            if (!isStoreAdmin()) {
                showToast('غير مصرح لك بإضافة المنتجات.', 'error');
                return;
            }
            const name = document.getElementById('adminProductName').value.trim();
            const category = document.getElementById('adminProductCategory').value;
            const brand = document.getElementById('adminProductBrand').value.trim();
            const specs = document.getElementById('adminProductSpecs').value.trim();
            const price = Number(document.getElementById('adminProductPrice').value);
            const discount = Number(document.getElementById('adminProductDiscount').value || 0);
            const stock = Number(document.getElementById('adminProductStock').value);
            const imageValue = document.getElementById('adminProductImage').value.trim();
            const imageSourceUrl = document.getElementById('adminProductImageSource').value.trim();
            const priceSourceUrl = document.getElementById('adminProductPriceSource').value.trim();
            if (!name || name.length > 140 || !productCategories.includes(category) ||
                !specs || specs.length > 500 || !Number.isFinite(price) || price <= 0 || price > 100000000 ||
                !Number.isInteger(discount) || discount < 0 || discount > 95 ||
                !Number.isInteger(stock) || stock < 0 || stock > 1000000 ||
                !isSafeProductImageUrl(imageValue) || !isSafeProductImageUrl(imageSourceUrl) ||
                !isSafeProductImageUrl(priceSourceUrl)) {
                showToast('راجع اسم المنتج ومواصفاته وسعره ومخزونه، وأضف رابط الصورة وصفحتي مصدر الصورة والسعر.', 'error');
                return;
            }

            const discountedPrice = Math.round(price * (1 - discount / 100) * 100) / 100;
            const newProduct = {
                name, category, brand, price: discountedPrice, oldPrice: price, discount, rating: '0.0', reviews: 0,
                stock, img: imageValue, imageSourceUrl, priceSourceUrl,
                priceVerifiedAt: new Date().toISOString().slice(0, 10),
                specs, score: 0, isDeal: discount > 0
            };
            try {
                await window.addFirestoreProduct(newProduct);
                event.target.reset();
                showToast('تمت إضافة المنتج إلى Firestore.');
            } catch (error) {
                console.error('Firestore product creation failed:', error);
                showToast(error.message || 'تعذرت إضافة المنتج إلى Firestore.', 'error');
            }
        }

        // حذف منتج من Firestore بعد تأكيد المدير ومزامنة الكتالوج مباشرة.
        async function deleteAdminProduct(productId) {
            if (!isStoreAdmin()) {
                showToast('غير مصرح لك بحذف المنتجات.', 'error');
                return;
            }
            const product = productsData.find(entry => entry.id === productId);
            if (!product || !window.confirm(`هل تريد حذف المنتج "${product.name}" نهائياً من الكتالوج؟`)) return;
            try {
                await window.deleteFirestoreProduct(productId);
                showToast('تم حذف المنتج من Firestore.');
            } catch (error) {
                console.error('Firestore product deletion failed:', error);
                showToast(error.message || 'تعذر حذف المنتج من Firestore.', 'error');
            }
        }

        // عرض الأقسام المتزامنة وإتاحة حذف الأقسام غير المرتبطة بمنتجات.
        function renderAdminCategories() {
            if (!isStoreAdmin()) return;
            const rows = document.getElementById('adminCategoryRows');
            if (!rows) return;
            rows.innerHTML = firestoreCategories.map(category => {
                const inUse = productsData.some(product => product.category === category.id);
                return `<tr class="border-b border-gray-800 transition-colors last:border-0 hover:bg-white/[0.04]">
                    <td class="p-3 font-bold">${escapeHtml(category.name)}</td>
                    <td class="p-3 font-mono text-[11px] text-slate-400" dir="ltr">${escapeHtml(category.id)}</td>
                    <td class="p-3"><button type="button" onclick="deleteFirestoreCategory('${escapeHtml(category.id)}')" ${inUse ? 'disabled title="يوجد منتج مرتبط بهذا القسم"' : ''} class="rounded-lg border border-rose-400/25 bg-rose-500/10 px-3 py-1.5 font-bold text-rose-300 transition hover:bg-rose-500/20 disabled:cursor-not-allowed disabled:opacity-40">حذف</button></td>
                </tr>`;
            }).join('') || '<tr><td colspan="3" class="p-6 text-center text-slate-400">لا توجد أقسام مسجلة حتى الآن.</td></tr>';
        }

        // إضافة قسم إلى Firestore وإدراجه في نماذج المنتجات بعد نجاح الحفظ.
        async function addFirestoreCategory(event) {
            event.preventDefault();
            if (!isStoreAdmin()) {
                showToast('تتطلب هذه العملية حساب مدير معتمد.', 'error');
                return;
            }
            
            const nameInput = document.getElementById('adminCategoryName');
            if (!nameInput) {
                showToast('حقل اسم القسم غير موجود.', 'error');
                return;
            }
            const name = nameInput.value.trim();

            if (!name || name.length > 60) {
                showToast('أدخل اسماً للقسم لا يتجاوز 60 حرفاً.', 'error');
                return;
            }
            try {
                if (typeof window.createFirestoreCategory === 'function') {
                    await window.createFirestoreCategory(name);
                } else {
                    throw new Error('تعذر تهيئة وظيفة إدارة الأقسام. أعد تحميل الصفحة.');
                }
                event.target.reset();
                showToast('تمت إضافة القسم إلى Firestore بنجاح.');
            } catch (error) {
                console.error('Firestore category creation failed:', error);
                showToast(error.message || 'تعذرت إضافة القسم إلى Firestore.', 'error');
            }
        }

        // حذف قسم غير مستخدم من Firestore.
        async function deleteFirestoreCategory(categoryId) {
            if (!isStoreAdmin()) {
                showToast('تتطلب هذه العملية حساب مدير معتمد.', 'error');
                return;
            }
            if (productsData.some(product => product.category === categoryId)) {
                showToast('لا يمكن حذف قسم مرتبط بمنتج.', 'error');
                return;
            }
            if (!window.confirm('هل تريد حذف هذا القسم من Firestore؟')) return;
            try {
                if (typeof window.removeFirestoreCategory === 'function') {
                    await window.removeFirestoreCategory(categoryId);
                } else {
                    throw new Error('تعذر تهيئة وظيفة حذف الأقسام. أعد تحميل الصفحة.');
                }
                showToast('تم حذف القسم من Firestore بنجاح.');
            } catch (error) {
                console.error('Firestore category deletion failed:', error);
                showToast(error.message || 'تعذر حذف القسم من Firestore.', 'error');
            }
        }
        // تغيير دور مستخدم في Firestore
      // عرض حسابات العملاء وأدوارهم الحالية
        function renderAdminUsers() {
            const rows = document.getElementById('adminUserRows');
            if (!rows) return;
            rows.innerHTML = firestoreUsers.map(user => {
                const isCurrentUser = user.uid === firebaseAuthenticatedUser?.uid;
                const isProtectedAdmin = user.email?.toLowerCase() === 'momenhilal6942@gmail.com';
                const isAdminUser = user.role === 'admin';
                return `<tr class="border-b border-gray-800 transition-colors last:border-0 hover:bg-white/[0.04]">
                    <td class="p-3 font-bold text-slate-100">${escapeHtml(user.displayName || 'بدون اسم')}<span class="block break-all pt-1 font-mono text-[10px] font-normal text-slate-400" dir="ltr">${escapeHtml(user.uid)}</span></td>
                    <td class="p-3 text-left" dir="ltr">${escapeHtml(user.email || '—')}</td>
                    <td class="p-3"><select aria-label="دور ${escapeHtml(user.displayName || user.email || user.uid)}" onchange="setFirestoreUserRole('${escapeHtml(user.uid)}',this.value)" class="rounded-lg border border-gray-700 bg-[#060608] px-2.5 py-2 text-xs font-bold text-slate-200 outline-none transition focus:border-emerald-400 focus:ring-4 focus:ring-emerald-400/10" ${isProtectedAdmin ? 'disabled title="حساب الإدارة الأساسي محمي"' : ''}>
                        <option value="customer" ${user.role !== 'admin' ? 'selected' : ''}>عميل</option>
                        <option value="admin" ${user.role === 'admin' ? 'selected' : ''}>مدير</option>
                    </select></td>
                    <td class="p-3"><button type="button" onclick="deleteUserPermanently('${escapeHtml(user.uid)}')" ${isCurrentUser || isProtectedAdmin ? 'disabled' : ''} class="rounded-lg border border-rose-400/25 bg-rose-500/10 px-3 py-2 font-bold text-rose-300 transition hover:bg-rose-500/20 disabled:cursor-not-allowed disabled:opacity-40">حذف سجل المتجر</button></td>
                </tr>`;
            }).join('') || '<tr><td colspan="4" class="p-4 text-center text-slate-400">لا توجد حسابات في Firestore حتى الآن.</td></tr>';
        }

       // تغيير دور مستخدم في Firestore
         async function setFirestoreUserRole(uid, role) {
            if (!isStoreAdmin()) {
                showToast('تتطلب هذه العملية حساب مدير معتمد.', 'error');
                return;
            }
            if (!['admin', 'customer'].includes(role)) {
                showToast('تغيير الدور غير مسموح.', 'error');
                renderAdminUsers();
                return;
            }
            try {
                if (typeof window.updateFirestoreUserRole === 'function') {
                    await window.updateFirestoreUserRole(uid, role);
                } else {
                    throw new Error('تعذر تهيئة وظيفة تغيير صلاحيات المستخدمين. أعد تحميل الصفحة.');
                }
                showToast('تم تحديث دور المستخدم في Firestore بنجاح.');
            } catch (error) {
                console.error('Firestore user role update failed:', error);
                showToast(error.message || 'تعذر تحديث دور المستخدم.', 'error');
                renderAdminUsers();
            }
        }

        // حذف المستخدم نهائياً من Firebase Authentication ومن Firestore.
        async function deleteUserPermanently(uid) {
            if (!isStoreAdmin()) {
                showToast('تتطلب هذه العملية حساب مدير معتمد.', 'error');
                return;
            }
            if (uid === firebaseAuthenticatedUser?.uid) {
                showToast('لا يمكن إزالة حسابك الحالي.', 'error');
                return;
            }
            const target = firestoreUsers.find(user => user.uid === uid);
            if (!target || target.email?.toLowerCase() === 'momenhilal6942@gmail.com') {
                showToast('لا يمكن إزالة حساب الإدارة الأساسي.', 'error');
                return;
            }
            if (!window.confirm('هل أنت متأكد من رغبتك في حذف المستخدم نهائياً؟')) return;
            try {
                if (typeof window.getStoreIdToken !== 'function') throw new Error('تعذر تهيئة جلسة Firebase.');
                const idToken = await window.getStoreIdToken();
                if (!idToken) throw new Error('يرجى تسجيل الدخول مرة أخرى.');
                const response = await fetch(`/api/admin/users/${encodeURIComponent(uid)}`, {
                    method: 'DELETE',
                    headers: { Authorization: `Bearer ${idToken}` }
                });
                const result = await response.json().catch(() => ({}));
                if (!response.ok) throw new Error(result.error || 'تعذر حذف المستخدم.');
                firestoreUsers = firestoreUsers.filter(user => user.uid !== uid);
                renderAdminUsers();
                showToast('تم حذف المستخدم نهائياً.');
            } catch (error) {
                console.error('Complete user deletion failed:', error);
                showToast(error.message || 'تعذر حذف المستخدم نهائياً.', 'error');
            }
        }

        // مزامنة الكتالوج الحي مع واجهة المتجر وتحديث المنتجات المرتبطة في السلة.
        function applyFirestoreProducts(products) {
            if (!Array.isArray(products)) return;
            const previousProducts = [...productsData];
            const uniqueProducts = removeExactDuplicateCatalogProducts(products)
                .filter(product => !isSyntheticCatalogPlaceholder(product));
            productsData.splice(0, productsData.length, ...uniqueProducts);
            filteredProductsList = [...productsData];
            recordPriceDropNotifications(previousProducts, productsData);
            updatePriceRangeBounds();
            cart = cart.map(item => {
                const product = productsData.find(entry => entry.id === item.id);
                return product ? { ...product, qty: item.qty } : null;
            }).filter(Boolean);
            trash = trash.map(item => {
                const product = productsData.find(entry => entry.id === item.id);
                return product ? { ...product, qty: item.qty } : null;
            }).filter(Boolean);
            if (activeUser) saveStoreData({ cartItems: cart, trashItems: trash });
            renderHomeFeatured();
            renderHorizontalDeals();
            renderWishlistPage();
            filterProducts();
            updateCartUI();
            updateTrashUI();
            renderAdminDashboard();
            const totalProductsCountText = document.getElementById('totalProductsCountText');
            const catalogCountText = document.getElementById('catalogCountText');
            if (totalProductsCountText) {
                totalProductsCountText.textContent = productsData.length.toLocaleString('ar-EG');
            }
            if (catalogCountText) {
                catalogCountText.textContent = productsData.length.toLocaleString('ar-EG');
            }
        }

        // مزامنة الأقسام الحية وتحديث خيارات القسم في لوحة المنتجات.
        function applyFirestoreCategories(categories) {
            if (!Array.isArray(categories) || !categories.length) return;
            firestoreCategories = categories;
            const nextCategoryIds = categories.map(category => category.id);
            productCategories.splice(0, productCategories.length, ...nextCategoryIds);
            const select = document.getElementById('adminProductCategory');
            if (select) {
                const previousValue = select.value;
                select.innerHTML = categories.map(category =>
                    `<option value="${escapeHtml(category.id)}">${escapeHtml(category.name)}</option>`
                ).join('');
                if (nextCategoryIds.includes(previousValue)) select.value = previousValue;
            }
            const modalCategory = document.getElementById('modalProductCategory');
            if (modalCategory) {
                const previousValue = modalCategory.value;
                modalCategory.innerHTML = categories.map(category =>
                    `<option value="${escapeHtml(category.id)}">${escapeHtml(category.name)}</option>`
                ).join('');
                if (nextCategoryIds.includes(previousValue)) modalCategory.value = previousValue;
            }
            renderAdminCategories();
        }

        // تحديث قائمة حسابات Firestore الحية ومؤشرات المستخدمين في لوحة الإدارة.
        function applyFirestoreUsers(users) {
            firestoreUsers = Array.isArray(users) ? users : [];
            firestoreUsers.forEach(firestoreUser => {
                const userId = firestoreUser.uid;
                if (!userId) return;
                usersById[userId] = {
                    ...usersById[userId],
                    ...firestoreUser,
                    id: userId,
                    name: firestoreUser.displayName || firestoreUser.name || usersById[userId]?.name || '',
                    orders: Array.isArray(firestoreUser.orders) ? firestoreUser.orders : (usersById[userId]?.orders || [])
                };
            });
            renderAdminUsers();
            renderAdminMetrics();
            renderAdminOrders();
            renderAdminCharts();
        }

        window.addEventListener('alnadam:firestore-products', event => applyFirestoreProducts(event.detail));
        window.addEventListener('alnadam:firestore-categories', event => applyFirestoreCategories(event.detail));
        window.addEventListener('alnadam:firestore-users', event => applyFirestoreUsers(event.detail));
        window.addEventListener('alnadam:firestore-orders', event => {
            firestoreOrders = Array.isArray(event.detail) ? event.detail : [];
            renderAdminOrders();
            renderAdminMetrics();
            renderAdminCharts();
        });
        window.getStoreCatalogForFirestore = () => productsData
            .filter(product => product.isArchived !== true && !window.isSyntheticCatalogPlaceholder?.(product))
            .map(product => ({ ...product }));

        function openAdminProductModal() {
            if (!isStoreAdmin()) return showToast('تتطلب هذه العملية حساب مدير معتمد.', 'error');
            editingAdminProductId = null;
            const modal = document.getElementById('adminProductModal');
            const categorySelect = document.getElementById('modalProductCategory');
            if (categorySelect && !categorySelect.options.length) {
                categorySelect.innerHTML = firestoreCategories.map(category =>
                    `<option value="${escapeHtml(category.id)}">${escapeHtml(category.name)}</option>`
                ).join('');
            }
            document.getElementById('adminProductModalForm')?.reset();
            document.getElementById('modalProductDiscount').value = '0';
            document.getElementById('adminProductModalTitle').textContent = 'إضافة منتج جديد';
            document.getElementById('adminProductModalSubmit').textContent = 'حفظ في Firestore';
            modal?.classList.remove('hidden');
            modal?.classList.add('flex');
            document.getElementById('modalProductTitle')?.focus();
        }

        function closeAdminProductModal() {
            document.getElementById('adminProductModal')?.classList.add('hidden');
            document.getElementById('adminProductModal')?.classList.remove('flex');
            editingAdminProductId = null;
        }

        function openEditAdminProduct(productId) {
            if (!isStoreAdmin()) return showToast('تتطلب هذه العملية حساب مدير معتمد.', 'error');
            const product = productsData.find(item => item.id === productId);
            if (!product) return showToast('تعذر العثور على بيانات المنتج.', 'error');

            editingAdminProductId = productId;
            const modal = document.getElementById('adminProductModal');
            const categorySelect = document.getElementById('modalProductCategory');
            if (categorySelect) {
                categorySelect.innerHTML = firestoreCategories.map(category =>
                    `<option value="${escapeHtml(category.id)}">${escapeHtml(category.name)}</option>`
                ).join('');
                categorySelect.value = product.category;
            }

            const originalPrice = Number(product.oldPrice) > Number(product.price)
                ? Number(product.oldPrice)
                : Number(product.price);
            document.getElementById('modalProductTitle').value = product.name || '';
            document.getElementById('modalProductBrand').value = product.brand || '';
            document.getElementById('modalProductPrice').value = originalPrice;
            document.getElementById('modalProductDiscount').value = Number(product.discount || 0);
            document.getElementById('modalProductStock').value = Number(product.stock || 0);
            document.getElementById('modalProductSpecs').value = product.specs || '';
            document.getElementById('modalProductImage').value = product.img || '';
            document.getElementById('modalProductImageSource').value = product.imageSourceUrl || '';
            document.getElementById('modalProductPriceSource').value = product.priceSourceUrl || '';
            document.getElementById('adminProductModalTitle').textContent = `تعديل المنتج: ${product.name}`;
            document.getElementById('adminProductModalSubmit').textContent = 'حفظ التعديلات';
            modal?.classList.remove('hidden');
            modal?.classList.add('flex');
            document.getElementById('modalProductTitle')?.focus();
        }

        async function addAdminProductFromModal(event) {
            event.preventDefault();
            const title = document.getElementById('modalProductTitle').value.trim();
            const brand = document.getElementById('modalProductBrand').value.trim();
            const price = Number(document.getElementById('modalProductPrice').value);
            const discount = Number(document.getElementById('modalProductDiscount').value || 0);
            const category = document.getElementById('modalProductCategory').value;
            const stock = Number(document.getElementById('modalProductStock').value);
            const specs = document.getElementById('modalProductSpecs').value.trim();
            const image = document.getElementById('modalProductImage').value.trim();
            const imageSourceUrl = document.getElementById('modalProductImageSource').value.trim();
            const priceSourceUrl = document.getElementById('modalProductPriceSource').value.trim();
            if (!title || !Number.isFinite(price) || price <= 0 || !Number.isInteger(discount) || discount < 0 || discount > 95 ||
                !Number.isInteger(stock) || stock < 0 || !productCategories.includes(category) ||
                !specs || specs.length > 500 || !isSafeProductImageUrl(image) ||
                !isSafeProductImageUrl(imageSourceUrl) || !isSafeProductImageUrl(priceSourceUrl)) {
                showToast('راجع الاسم والعلامة التجارية والمواصفات والسعر والمخزون وروابط الصورة ومصادرها.', 'error');
                return;
            }
            const discountedPrice = Math.round(price * (1 - discount / 100) * 100) / 100;
            try {
                if (editingAdminProductId !== null) {
                    await window.updateFirestoreProduct(editingAdminProductId, {
                        name: title,
                        category,
                        brand,
                        price: discountedPrice,
                        oldPrice: price,
                        discount,
                        stock,
                        img: image,
                        imageSourceUrl,
                        priceSourceUrl,
                        priceVerifiedAt: new Date().toISOString().slice(0, 10),
                        specs,
                        isDeal: discount > 0
                    });
                    event.target.reset();
                    closeAdminProductModal();
                    showToast('تم حفظ تعديلات المنتج في Firestore.');
                    return;
                }
                await window.addFirestoreProduct({
                    name: title,
                    category,
                    brand,
                    price: discountedPrice,
                    oldPrice: price,
                    discount,
                    rating: '0.0',
                    reviews: 0,
                    stock,
                    img: image,
                    imageSourceUrl,
                    priceSourceUrl,
                    priceVerifiedAt: new Date().toISOString().slice(0, 10),
                    specs,
                    score: 0,
                    isDeal: discount > 0
                });
                event.target.reset();
                closeAdminProductModal();
                showToast('تمت إضافة المنتج إلى Firestore.');
            } catch (error) {
                showToast(error.message || 'تعذرت إضافة المنتج.', 'error');
            }
        }

        // عرض الطلبات لكل العملاء وتوفير تحديث تجريبي لحالة كل طلب.
        function renderAdminOrders() {
            if (!isStoreAdmin()) return;
            const rows = document.getElementById('adminOrderRows');
            if (!rows) return;
            const allOrders = firestoreOrders.map(order => ({
                    ...order,
                    documentId: order.documentId || order.id,
                    id: order.orderId || order.id,
                    customerName: order.customer?.name || order.customerName || '',
                    total: order.totalPrice || order.total || 0,
                    timestamp: order.createdAt?.toDate
                        ? order.createdAt.toDate().toISOString()
                        : (order.createdAt || order.timestamp || '')
                }));
            allOrders.sort((first, second) =>
                new Date(second.timestamp || second.createdAt || second.date || 0).getTime() -
                new Date(first.timestamp || first.createdAt || first.date || 0).getTime()
            );
            const search = (document.getElementById('adminOrderSearch')?.value || '').trim().toLocaleLowerCase();
            const statusFilter = document.getElementById('adminOrderStatusFilter')?.value || 'all';
            const filteredOrders = allOrders.filter(order => {
                const status = order.status === 'pending' ? 'processing'
                    : order.status === 'completed' ? 'completed'
                    : isOrderCompleted(order) ? 'completed' : isOrderCancelled(order) ? 'cancelled' : 'processing';
                const matchesStatus = statusFilter === 'all' || status === statusFilter;
                const matchesSearch = `${order.id || ''} ${order.customerName || ''} ${order.productName || ''}`.toLocaleLowerCase().includes(search);
                return matchesStatus && matchesSearch;
            });
            if (!filteredOrders.length) {
                rows.innerHTML = '<tr><td colspan="7" class="p-8 text-center text-slate-500">لا توجد طلبات محفوظة حالياً.</td></tr>';
                return;
            }
            rows.innerHTML = filteredOrders.map(order => {
                const status = order.status === 'pending' ? 'processing'
                    : order.status === 'completed' ? 'completed'
                    : order.status === 'cancelled' ? 'cancelled'
                    : isOrderCompleted(order) ? 'completed' :
                    isOrderCancelled(order) ? 'cancelled' : 'processing';
                const statusLabels = {
                    processing: 'قيد المعالجة',
                    completed: 'مكتمل',
                    cancelled: 'ملغي'
                };
                const statusClasses = {
                    processing: 'bg-amber-400/10 text-amber-300 ring-amber-400/25',
                    completed: 'bg-emerald-400/10 text-emerald-300 ring-emerald-400/25',
                    cancelled: 'bg-rose-400/10 text-rose-300 ring-rose-400/25'
                };
                return `<tr class="border-b border-gray-800 transition-colors last:border-0 hover:bg-white/[0.04]">
                    <td class="p-3 font-mono font-bold" dir="ltr">${escapeHtml(order.id)}</td>
                    <td class="p-3 text-slate-200">${escapeHtml(order.customerName)}</td>
                    <td class="p-3 text-slate-200">${escapeHtml(order.productName || '—')}<span class="block pt-1 text-[10px] text-slate-400">الكمية: ${escapeHtml(String(order.quantity ?? 1))}</span></td>
                    <td class="whitespace-nowrap p-3 text-slate-400">${escapeHtml(order.date || (order.timestamp ? String(order.timestamp).slice(0, 10) : ''))}</td>
                    <td class="whitespace-nowrap p-3 font-bold text-emerald-300">${formatMoney(order.total || 0)}${order.refundAmount ? `<span class="block pt-1 text-[10px] font-semibold text-emerald-300">مسترد ${formatMoney(order.refundAmount)}</span>` : ''}</td>
                    <td class="p-3">
                        <span class="inline-flex rounded-full px-2.5 py-1 text-[10px] font-bold ring-1 ring-inset ${statusClasses[status]}">${escapeHtml(order.statusLabel || statusLabels[status])}</span>
                        ${order.returnRequest ? `<span class="mt-1.5 block text-[10px] ${order.returnRequest.status === 'requested' ? 'text-amber-300' : order.returnRequest.status === 'approved' ? 'text-emerald-300' : 'text-red-300'}">طلب الإرجاع: ${escapeHtml(order.returnRequest.status === 'requested' ? 'بانتظار الموافقة' : order.returnRequest.status === 'approved' ? 'تمت الموافقة' : 'مرفوض')}</span>` : ''}
                    </td>
                    <td class="p-3">
                        <select data-document-id="${escapeHtml(order.documentId)}" onchange="updateAdminOrderStatus(this.dataset.documentId,this.value)" class="rounded-lg border border-gray-700 bg-[#060608] px-2.5 py-2 text-xs font-bold text-slate-200 outline-none transition focus:border-emerald-400 focus:ring-4 focus:ring-emerald-400/10">
                            <option value="processing" ${status === 'processing' ? 'selected' : ''}>قيد المعالجة</option>
                            <option value="completed" ${status === 'completed' ? 'selected' : ''}>مكتمل</option>
                            <option value="cancelled" ${status === 'cancelled' ? 'selected' : ''}>ملغي</option>
                        </select>
                        ${order.returnRequest?.status === 'requested' ? `<button type="button" onclick="approveOrderReturn('${escapeHtml(order.userId)}','${escapeHtml(order.id)}')" class="mt-2 block rounded-lg bg-emerald-600 px-3 py-2 text-[10px] font-black text-white transition hover:bg-emerald-700 focus:outline-none focus:ring-2 focus:ring-emerald-400">اعتماد الإرجاع</button>` : ''}
                    </td>
                </tr>`;
            }).join('');
        }

        // تحديث حالة الطلب مباشرةً في مستند Firestore دون تخزينها محلياً.
        async function updateAdminOrderStatus(documentId, status) {
            if (!isStoreAdmin()) {
                showToast('غير مصرح لك بتحديث الطلبات.', 'error');
                return;
            }
            const statusLabels = {
                processing: 'قيد المعالجة',
                completed: 'مكتمل',
                cancelled: 'ملغي'
            };
            if (!documentId || !statusLabels[status]) {
                showToast('تعذر تحديد حالة الطلب.', 'error');
                return;
            }
            try {
                if (typeof window.updateFirestoreOrderStatus !== 'function') {
                    throw new Error('خدمة تحديث الطلبات غير جاهزة.');
                }
                await window.updateFirestoreOrderStatus(documentId, statusLabels[status], status);
                showToast('تم تحديث حالة الطلب بنجاح.');
            } catch (error) {
                console.error('Firestore order status update failed:', error);
                showToast(error.message || 'تعذر تحديث حالة الطلب في Firestore.', 'error');
                renderAdminOrders();
            }
        }

        // قبول عناصر السلة المحفوظة التي تطابق منتجات الكتالوج والكميات الصحيحة فقط.
        function validateStoredCart(items) {
            if (!Array.isArray(items)) return [];
            return items.filter(item => {
                if (!item || !Number.isSafeInteger(item.id) || !Number.isInteger(item.qty) || item.qty <= 0) return false;
                const catalogProduct = productsData.find(product => product.id === item.id);
                return Boolean(catalogProduct);
            }).map(item => ({
                ...productsData.find(product => product.id === item.id),
                qty: item.qty
            }));
        }

        // منع السجلات التالفة من الدخول في سجل طلبات المستخدم.
        function validateStoredOrders(orders) {
            if (!Array.isArray(orders)) return [];
            return orders.filter(order => order && typeof order.id === 'string' &&
                Number.isFinite(order.total) && typeof order.date === 'string');
        }

        // تحميل بيانات الجلسة حصراً من الملف المرتبط بمعرّف المستخدم النشط.
        function activateUserState(userId) {
            activeUserId = userId;
            activeUser = usersById[userId];
            cart = [...activeUser.cart];
            trash = [...activeUser.trash];
            loyaltyPoints = activeUser.loyaltyPoints;
            appliedLoyaltyPoints = activeUser.appliedLoyaltyPoints;
            appliedCouponCode = activeUser.appliedCouponCode || '';
            wishlistProductIds = [...(activeUser.wishlist || [])];
            persistedOrders = [...activeUser.orders];
            ordersHistory = [...persistedOrders];
        }

        function areStoreItemsEqual(first, second) {
            if (first.length !== second.length) return false;
            return first.every((item, index) =>
                item.id === second[index]?.id && item.qty === second[index]?.qty
            );
        }

        function syncFirebaseStoreItems(profileId, cartItems, trashItems) {
            const uid = activeUser?.firebaseUid;
            if (!uid || uid !== firebaseAuthenticatedUser?.uid ||
                !firebaseAuthenticatedUser.profileLoaded) return;
            if (typeof window.updateFirestoreUserProfile !== 'function') {
                showToast('تعذر مزامنة السلة مع Firestore؛ أعد تحميل الصفحة وحاول مجدداً.', 'error');
                return;
            }
            const payload = {
                cart: cartItems.map(({ id, qty }) => ({ id, qty })),
                trash: trashItems.map(({ id, qty }) => ({ id, qty }))
            };
            firebaseStoreItemsSyncQueue = firebaseStoreItemsSyncQueue
                .catch(() => {})
                .then(async () => {
                    if (activeUserId !== profileId || firebaseAuthenticatedUser?.uid !== uid) return;
                    await window.updateFirestoreUserProfile(payload);
                })
                .catch(error => {
                    console.error('Firebase cart and recycle-bin synchronization failed:', error);
                    showToast('تعذر مزامنة سلة التسوق وسلة المهملات مع Firestore.', 'error');
                });
        }

        // حفظ بيانات الجلسة الحالية داخل ملف المستخدم النشط في عملية واحدة.
        function saveStoreData(options = {}) {
            if (!activeUser || !activeUserId) return false;
            try {
                const nextCartItems = options.cartItems || cart;
                const nextTrashItems = options.trashItems || trash;
                const storeItemsChanged = !areStoreItemsEqual(activeUser.cart || [], nextCartItems) ||
                    !areStoreItemsEqual(activeUser.trash || [], nextTrashItems);
                const nextProfile = {
                    ...activeUser,
                    ...(options.profile || {}),
                    cart: [...nextCartItems],
                    trash: [...nextTrashItems],
                    wishlist: [...(options.wishlistItems ?? wishlistProductIds)],
                    loyaltyPoints: options.nextPoints ?? loyaltyPoints,
                    appliedLoyaltyPoints: options.appliedPoints ?? appliedLoyaltyPoints,
                    orders: activeUser.firebaseUid ? [] : [...(options.nextOrders || persistedOrders)]
                };
                const nextUsers = { ...usersById, [activeUserId]: nextProfile };
                localStorage.setItem(loyaltyStorageKey, JSON.stringify({
                    activeUserId,
                    users: nextUsers
                }));
                usersById = nextUsers;
                activeUser = nextProfile;
                if (storeItemsChanged) {
                    syncFirebaseStoreItems(activeUserId, nextProfile.cart, nextProfile.trash);
                }
                return true;
            } catch (error) {
                showToast('تعذر حفظ تفضيلات التسوق على هذا الجهاز. تحقق من مساحة التخزين وحاول مجدداً.', 'navy');
                return false;
            }
        }

        // ربط كوبون العجلة المعلّق بالحساب فور تسجيل الدخول أو التبديل إليه.
        function applyPendingSpinCoupon() {
            if (!activeUser || appliedCouponCode || !pendingSpinCoupon ||
                !activePromoCoupons[pendingSpinCoupon]) return;
            if (!saveStoreData({ profile: { appliedCouponCode: pendingSpinCoupon } })) return;
            appliedCouponCode = pendingSpinCoupon;
            try {
                localStorage.removeItem(pendingSpinCouponStorageKey);
                pendingSpinCoupon = '';
                const codeInput = document.getElementById('couponCodeInput');
                const applyButton = document.getElementById('applyCouponButton');
                const status = document.getElementById('couponStatus');
                if (codeInput) codeInput.value = appliedCouponCode;
                if (applyButton) applyButton.textContent = 'إزالة';
                if (status) status.textContent = `تم ربط جائزة العجلة ${appliedCouponCode} بحسابك.`;
            } catch (error) {
                showToast('تم حفظ الجائزة في الحساب، لكن تعذر مسح نسخة الكوبون المؤقتة.', 'error');
            }
        }

        // عرض بيانات الحساب النشط وتحديث خيارات التبديل وحقول ملف CRM.
        function renderActiveUserUI() {
            try {
                applyPendingSpinCoupon();
                const headerName = document.getElementById('accountHeaderName');
                const headerAvatar = document.getElementById('accountHeaderAvatar');
                const profileAvatar = document.getElementById('crmProfileAvatar');
                const profileName = document.getElementById('crmProfileName');
                const profilePhone = document.getElementById('crmProfilePhone');
                const profileEmail = document.getElementById('crmProfileEmail');
                const profileAddress = document.getElementById('crmProfileAddress');
                const membership = document.getElementById('crmMembershipName');

                if (headerName) headerName.textContent = activeUser ? `مرحباً، ${activeUser.name}` : 'مرحباً بك';
                const safePhotoUrl = activeUser?.photoURL && /^https?:\/\//i.test(activeUser.photoURL)
                    ? activeUser.photoURL
                    : '';
                const firstName = String(activeUser?.name || '').trim();
                const fallbackInitial = firstName ? Array.from(firstName)[0] : 'ع';
                [headerAvatar, profileAvatar].forEach(avatar => {
                    if (!avatar) return;
                    avatar.replaceChildren();
                    avatar.classList.add('customer-avatar');
                    if (safePhotoUrl) {
                        const image = document.createElement('img');
                        image.src = safePhotoUrl;
                        image.alt = firstName ? `صورة ${firstName}` : 'صورة العميل';
                        image.referrerPolicy = 'no-referrer';
                        image.loading = 'eager';
                        image.addEventListener('error', () => {
                            image.remove();
                            avatar.textContent = fallbackInitial;
                            avatar.classList.add('customer-avatar-fallback');
                        });
                        avatar.appendChild(image);
                    } else {
                        avatar.textContent = fallbackInitial;
                        avatar.classList.add('customer-avatar-fallback');
                    }
                });
                if (profileName) profileName.textContent = activeUser ? activeUser.name : 'لا يوجد مستخدم نشط';
                if (profilePhone) profilePhone.textContent = activeUser ? activeUser.phone : '—';
                if (profileEmail) profileEmail.textContent = activeUser ? activeUser.email : '—';
                if (profileAddress) profileAddress.textContent = activeUser?.address || '—';
                if (membership) membership.textContent = activeUser ? 'عضوية العميل' : 'لا يوجد مستخدم نشط';

                if (activeUser) {
                    const custName = document.getElementById('custName');
                    const custPhone = document.getElementById('custPhone');
                    const custAddress = document.getElementById('custAddress');
                    const couponCodeInput = document.getElementById('couponCodeInput');
                    const couponStatus = document.getElementById('couponStatus');
                    const applyCouponButton = document.getElementById('applyCouponButton');
                    if (custName) custName.value = activeUser.name;
                    if (custPhone) custPhone.value = activeUser.phone;
                    if (custAddress) custAddress.value = activeUser.address || '';
                    if (couponCodeInput) couponCodeInput.value = appliedCouponCode;
                    if (couponStatus) couponStatus.textContent = appliedCouponCode
                        ? `الكوبون النشط: ${appliedCouponCode}`
                        : '';
                    if (applyCouponButton) applyCouponButton.textContent = appliedCouponCode ? 'إزالة' : 'تطبيق';
                } else {
                    ['custName', 'custPhone', 'custAddress', 'couponCodeInput'].forEach(id => {
                        const field = document.getElementById(id);
                        if (field) field.value = '';
                    });
                    const couponStatus = document.getElementById('couponStatus');
                    const applyCouponButton = document.getElementById('applyCouponButton');
                    if (couponStatus) couponStatus.textContent = '';
                    if (applyCouponButton) applyCouponButton.textContent = 'تطبيق';
                }
                const applyCouponButton = document.getElementById('applyCouponButton');
                if (applyCouponButton) applyCouponButton.textContent = appliedCouponCode ? 'إزالة' : 'تطبيق';
                renderWishlistBadge();
                renderWishlistPage();
                renderPriceNotifications();
                renderSupportChatHistory();
                renderRecommendations();
                renderAdminMetrics();
            } catch (error) {
                showToast('تعذر تحديث بيانات المستخدم النشط على الصفحة.', 'navy');
            }
        }

        // مسح حالة الجلسة المعروضة بعد تسجيل الخروج دون حذف ملفات المستخدمين المحفوظة.
        function resetActiveUserState() {
            activeUserId = '';
            activeUser = null;
            cart = [];
            trash = [];
            loyaltyPoints = 0;
            appliedLoyaltyPoints = false;
            appliedCouponCode = '';
            wishlistProductIds = [];
            persistedOrders = [];
            ordersHistory = [];
        }

        // حساب إجمالي قيمة المنتجات قبل الضريبة من محتويات السلة الحالية.
        function getCartSubtotal() {
            return cart.reduce((total, item) => total + (getEffectiveProductPrice(item.id) * item.qty), 0);
        }

        // تحويل النقاط إلى خصم بالجنيه مع منع تجاوز المبلغ المستحق.
        function getLoyaltyDiscount(amount) {
            if (!appliedLoyaltyPoints) return 0;
            return Math.min(
                getAvailableLoyaltyDiscount(amount),
                Math.max(0, Math.floor(amount) - getCouponDiscount())
            );
        }

        // حساب قيمة كوبون الخصم على المنتجات فقط قبل الضريبة والشحن.
        function getCouponDiscount(subtotal = getCartSubtotal()) {
            const coupon = activePromoCoupons[appliedCouponCode];
            if (!coupon || subtotal <= 0 || coupon.type === 'freeShipping') return 0;
            const discount = coupon.type === 'percentage'
                ? Math.floor(subtotal * coupon.value / 100)
                : coupon.value;
            return Math.min(subtotal, discount);
        }

        // تحديد ما إذا كان كوبون السلة يمنح شحناً مجانياً.
        function hasFreeShippingCoupon() {
            return activePromoCoupons[appliedCouponCode]?.type === 'freeShipping';
        }

        // التحقق من كوبون الخصم وحفظه ضمن ملف المستخدم النشط.
        function applyPromoCoupon() {
            try {
                if (!activeUser) {
                    showToast('سجّل الدخول قبل استخدام كوبون الخصم.', 'navy');
                    navigateTo('crm');
                    return;
                }
                const input = document.getElementById('couponCodeInput');
                const status = document.getElementById('couponStatus');
                const code = input.value.trim().toUpperCase();
                if (appliedCouponCode && (!code || code === appliedCouponCode)) {
                    if (!saveStoreData({ profile: { appliedCouponCode: '' } })) return;
                    appliedCouponCode = '';
                    input.value = '';
                    status.textContent = 'تمت إزالة الكوبون.';
                    status.className = 'min-h-4 text-[10px] text-gray-500';
                    document.getElementById('applyCouponButton').textContent = 'تطبيق';
                    updateCartUI();
                    updateCheckoutTotals();
                    return;
                }
                if (cart.length === 0) {
                    showToast('أضف منتجاً إلى السلة قبل استخدام كوبون الخصم.', 'navy');
                    return;
                }
                if (!activePromoCoupons[code]) {
                    status.textContent = `كود الخصم غير صالح.${appliedCouponCode ? ` سيظل كوبون ${appliedCouponCode} فعالاً.` : ''}`;
                    status.className = 'min-h-4 text-[10px] text-red-600';
                    showToast('كود الخصم غير صالح.', 'navy');
                    return;
                }
                if (!saveStoreData({ profile: { appliedCouponCode: code } })) return;
                appliedCouponCode = code;
                document.getElementById('applyCouponButton').textContent = 'إزالة';
                status.textContent = hasFreeShippingCoupon()
                    ? `تم تطبيق ${code}: شحن مجاني على هذا الطلب.`
                    : `تم تطبيق ${code}: خصم ${formatMoney(getCouponDiscount())}.`;
                status.className = 'min-h-4 text-[10px] text-green-700';
                updateCartUI();
                updateCheckoutTotals();
                showToast(`تم تطبيق كوبون ${code} بنجاح.`);
            } catch (error) {
                showToast('تعذر تطبيق الكوبون حالياً. حاول مرة أخرى.', 'navy');
            }
        }

        // تحديد الخصم الممكن من الرصيد دون تفعيله، لاستخدامه عند الضغط على زر الاستبدال.
        function getAvailableLoyaltyDiscount(amount) {
            if (loyaltyPoints < loyaltyPointsPerPound) return 0;
            return Math.min(Math.floor(loyaltyPoints / loyaltyPointsPerPound), Math.max(0, Math.floor(amount)));
        }

        // تحديث رصيد النقاط وأزرار الاستبدال في لوحة العميل والسلة.
        function renderLoyaltyUI() {
            try {
                const balanceText = `${loyaltyPoints.toLocaleString()} نقطة`;
                const crmDisplay = document.getElementById('crmPointsDisplay');
                const cartBalance = document.getElementById('cartPointsBalance');
                const redeemButton = document.getElementById('cartRedeemButton');

                if (crmDisplay) crmDisplay.textContent = balanceText;
                if (cartBalance) cartBalance.textContent = `رصيد الولاء: ${balanceText}`;
                if (redeemButton) {
                    redeemButton.disabled = cart.length === 0 || loyaltyPoints < loyaltyPointsPerPound;
                    redeemButton.textContent = appliedLoyaltyPoints ? 'إلغاء استخدام النقاط' : 'استخدم النقاط';
                }
            } catch (error) {
                showToast('تعذر تحديث عرض رصيد نقاط الولاء.', 'navy');
            }
        }

        // تقسيم الإجمالي إلى أربع دفعات صحيحة دون زيادة أو نقصان عن إجمالي الفاتورة.
        function calculateInstallmentAmounts(total, count = 4) {
            count = Number.isInteger(count) && count > 0 ? count : 4;
            const wholeAmount = Math.max(0, Math.round(total));
            const baseAmount = Math.floor(wholeAmount / count);
            const remainder = wholeAmount % count;
            return Array.from({ length: count }, (_, index) => baseAmount + (index < remainder ? 1 : 0));
        }

        // إضافة المنتج إلى سلة الحساب النشط فقط لمنع مشاركة السلال بين العملاء.
        function animateProductToTarget(product, sourceElement, targetElement, targetType) {
            if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return;
            if (!targetElement) return;

            const sourceRect = sourceElement?.getBoundingClientRect?.();
            const fallbackCardImage = sourceElement?.closest?.('article')?.querySelector?.('img')
                || [...document.querySelectorAll('#compareModalContent img, #productModal img')]
                    .find(image => image.alt === product.name);
            const startRect = fallbackCardImage?.getBoundingClientRect?.() || (sourceRect && sourceRect.width
                ? sourceRect
                : null);
            if (!startRect) return;

            const flyer = document.createElement('div');
            flyer.className = `product-flyer ${targetType}-flyer`;
            flyer.setAttribute('aria-hidden', 'true');
            const imageUrl = String(product.img || '').trim();
            if (imageUrl) {
                const image = document.createElement('img');
                image.src = imageUrl;
                image.alt = '';
                image.addEventListener('error', () => image.remove());
                flyer.appendChild(image);
            } else {
                const icon = document.createElement('i');
                icon.className = 'fa-solid fa-box';
                flyer.appendChild(icon);
            }

            const startX = startRect.left + Math.min(startRect.width / 2, 36);
            const startY = startRect.top + Math.min(startRect.height / 2, 36);
            const targetRect = targetElement.getBoundingClientRect();
            const endX = targetRect.left + targetRect.width / 2;
            const endY = targetRect.top + targetRect.height / 2;
            flyer.style.left = `${startX - 32}px`;
            flyer.style.top = `${startY - 32}px`;
            flyer.style.setProperty('--product-fly-x', `${endX - startX}px`);
            flyer.style.setProperty('--product-fly-y', `${endY - startY}px`);
            document.body.appendChild(flyer);

            flyer.addEventListener('animationend', () => {
                flyer.remove();
                const pulseClass = `${targetType}-arrival-pulse`;
                targetElement.classList.remove(pulseClass);
                void targetElement.offsetWidth;
                targetElement.classList.add(pulseClass);
                window.setTimeout(() => targetElement.classList.remove(pulseClass), 520);
            }, { once: true });
        }

        function animateProductToCart(product, sourceElement) {
            animateProductToTarget(
                product,
                sourceElement,
                document.getElementById('cartHeaderTrigger'),
                'cart'
            );
        }

        function animateProductToCompare(product, sourceElement) {
            const target = window.matchMedia('(max-width: 767px)').matches
                ? document.getElementById('mobileCompareTrigger')
                : document.getElementById('compareHeaderTrigger');
            animateProductToTarget(product, sourceElement, target, 'compare');
        }

        function resolveStoreProduct(reference) {
            if (reference && typeof reference === 'object') {
                const match = productsData.find(product =>
                    String(product.id) === String(reference.id) ||
                    (reference.sku && String(product.sku || '') === String(reference.sku))
                );
                return match || reference;
            }
            const key = String(reference ?? '').trim();
            if (!key) return null;
            return productsData.find(product =>
                String(product.id) === key ||
                String(product.sku || '') === key
            ) || null;
        }

        function addToCart(productReference, sourceElement = document.activeElement) {
            if (!activeUser) {
                showToast('سجّل الدخول أو أنشئ حساباً من لوحة CRM قبل التسوق.', 'navy');
                navigateTo('crm');
                return;
            }
            const product = resolveStoreProduct(productReference);
            if (!product) {
                showToast('تعذر العثور على المنتج لإضافته إلى السلة.', 'navy');
                return;
            }
            const stock = Number(product.stock);
            if (!Number.isFinite(stock) || stock <= 0) {
                showToast('نفدت كمية هذا المنتج حالياً.', 'warning');
                return;
            }
            const productKey = String(product.id ?? product.sku ?? '');
            const existing = cart.find(item => String(item.id ?? item.sku ?? '') === productKey);

            if (existing) {
                if (existing.qty >= stock) {
                    showToast('لا يمكن إضافة كمية أكبر من المخزون المتاح.', 'warning');
                    return;
                }
                existing.qty += 1;
            } else {
                cart.push({ ...product, qty: 1 });
            }
            try {
                animateProductToCart(product, sourceElement);
            } catch (error) {
                console.warn('Cart animation could not start:', error);
            }
            try {
                updateCartUI();
            } catch (error) {
                console.warn('Cart UI refresh failed after add:', error);
                const quantity = cart.reduce((total, item) => total + Number(item.qty || 0), 0);
                document.querySelectorAll('#cartBadge, #floatingCartBadge').forEach(badge => {
                    badge.textContent = String(quantity);
                });
                try {
                    saveStoreData();
                } catch (storageError) {
                    console.warn('Cart persistence failed after add:', storageError);
                }
            }
            showToast(`تمت إضافة "${product.name}" إلى عربة الشراء`);
        }

        window.addToCart = addToCart;

        document.addEventListener('click', event => {
            const button = event.target.closest('button[onclick*="addToCart("]');
            if (!button) return;
            const match = button.getAttribute('onclick')?.match(/addToCart\(([^,)]+)/);
            if (!match) return;
            event.preventDefault();
            event.stopImmediatePropagation();
            const reference = match[1].trim().replace(/^(['"])(.*)\1$/, '$2');
            addToCart(/^\d+$/.test(reference) ? Number(reference) : reference, button);
            if (button.getAttribute('onclick')?.includes('closeProductModal')) closeProductModal();
        }, true);

        // إعادة رسم السلة وحساب الضريبة وخصم النقاط والإجمالي بعد كل تغيير.
        function updateCartUI() {
            const container = document.getElementById('cartItemsContainer');
            const cartBadges = document.querySelectorAll('#cartBadge, #floatingCartBadge');
            
            const totalQty = cart.reduce((acc, item) => acc + item.qty, 0);
            cartBadges.forEach(badge => {
                badge.innerText = totalQty;
            });

            const subtotal = getCartSubtotal();
            const vat = Math.round(subtotal * 0.14);
            const totalBeforeDiscount = subtotal + vat;
            const discount = getLoyaltyDiscount(totalBeforeDiscount);
            const couponDiscount = getCouponDiscount(subtotal);
            const vip = renderVipBenefits();
            const total = Math.max(0, totalBeforeDiscount - discount - couponDiscount - vip.discount);

            const goal = 15000;
            const pct = Math.min(100, Math.round((subtotal / goal) * 100));
            document.getElementById('freeShippingPercent').innerText = pct + '%';
            document.getElementById('freeShippingBar').style.width = pct + '%';
            document.getElementById('freeShippingText').textContent = getCurrentVipBenefits()
                ? 'الشحن مجاني مع عضوية VIP'
                : `أضف منتجات بقيمة ${formatMoney(goal)} للشحن المجاني`;

            const aiSection = `
                <section class="rounded-lg border border-emerald-500/40 bg-slate-950 p-3 shadow-[0_0_24px_rgba(30, 58, 138,.08)]" dir="rtl">
                    <div class="mb-3 flex items-center justify-between gap-2">
                        <h4 class="text-xs font-black text-slate-900">منتجات مقترحة لك بواسطة الذكاء الاصطناعي</h4>
                        <span class="rounded-full bg-emerald-500/10 px-2 py-1 text-[9px] font-black text-emerald-400">AI</span>
                    </div>
                    <div id="cartAIRecommendationsGrid" class="grid grid-cols-1 gap-2"></div>
                </section>`;

            if (cart.length === 0) {
                container.innerHTML = `
                    <div class="flex min-h-52 flex-col items-center justify-center rounded-lg border border-dashed border-slate-300 bg-slate-50 px-5 text-center">
                        <span class="flex h-14 w-14 items-center justify-center rounded-full bg-amazon-navy text-amazon-yellow"><i class="fa-solid fa-basket-shopping text-xl"></i></span>
                        <h4 class="mt-3 text-sm font-black text-amazon-navy">سلتك جاهزة للتسوق</h4>
                        <p class="mt-1 text-xs text-gray-500">أضف أجهزة وإكسسوارات مفضلة لتظهر هنا.</p>
                        <button type="button" onclick="toggleCartDrawer(); navigateTo('catalog')" class="mt-4 rounded-md bg-amazon-orange px-4 py-2 text-xs font-black text-amazon-navy">تصفح المنتجات</button>
                    </div>${aiSection}`;
            } else {
                container.innerHTML = `${aiSection}<div class="space-y-2.5">${cart.map(item => {
                    const stock = Number(item.stock ?? 1);
                    const unitPrice = getEffectiveProductPrice(item.id);
                    return `
                    <article class="group grid grid-cols-[72px_minmax(0,1fr)_auto] items-center gap-3 rounded-lg border border-slate-200 bg-white p-3 transition hover:border-emerald-300 hover:shadow-sm">
                        <button type="button" onclick="openProductModal(${item.id})" class="flex h-16 w-[72px] items-center justify-center rounded-md bg-slate-50">
                            <img src="${escapeHtml(item.img)}" alt="${escapeHtml(item.name)}" class="h-full max-h-14 max-w-full object-contain">
                        </button>
                        <div class="min-w-0 text-right">
                            <button type="button" onclick="openProductModal(${item.id})" class="line-clamp-2 text-xs font-black text-amazon-navy hover:text-amazon-blueLink">${escapeHtml(item.name)}</button>
                            <span class="mt-1 block text-[11px] font-black text-amazon-redDeal">${formatMoney(unitPrice * item.qty)}</span>
                            <span class="mt-0.5 block text-[9px] text-slate-600">${formatMoney(unitPrice)} للوحدة</span>
                        </div>
                        <div class="flex flex-col items-end gap-2">
                            <button type="button" onclick="moveToTrash(${item.id})" class="flex h-8 w-8 items-center justify-center rounded-full text-slate-600 hover:bg-red-50 hover:text-red-600" aria-label="إزالة ${escapeHtml(item.name)}">
                                <i class="fa-solid fa-trash-can text-xs"></i>
                            </button>
                            <div class="flex h-8 items-center rounded-md border border-slate-300 bg-slate-50" dir="ltr">
                                <button type="button" onclick="changeCartQuantity(${item.id}, -1)" class="flex h-full w-8 items-center justify-center text-slate-600 hover:bg-white" aria-label="تقليل الكمية"><i class="fa-solid fa-minus text-[9px]"></i></button>
                                <span class="w-8 text-center text-xs font-black text-amazon-navy">${item.qty}</span>
                                <button type="button" onclick="changeCartQuantity(${item.id}, 1)" ${item.qty >= stock ? 'disabled' : ''} class="flex h-full w-8 items-center justify-center text-slate-600 hover:bg-white disabled:cursor-not-allowed disabled:text-slate-500" aria-label="زيادة الكمية"><i class="fa-solid fa-plus text-[9px]"></i></button>
                            </div>
                        </div>
                    </article>`;
                }).join('')}</div>`;
            }

            document.getElementById('cartSubtotal').innerText = formatMoney(subtotal);
            document.getElementById('cartVat').innerText = formatMoney(vat);
            document.getElementById('cartLoyaltyDiscount').innerText = formatMoney(discount);
            document.getElementById('cartCouponDiscount').innerText = hasFreeShippingCoupon() ? 'شحن مجاني' : formatMoney(couponDiscount);
            document.getElementById('cartTotal').innerText = formatMoney(total);
            renderLoyaltyUI();
            renderRecommendations();
            saveStoreData();
        }

        function toggleCartDrawer(forceOpen = false) {
            const cartPage = document.getElementById('page-cart');
            if (document.body.dataset.appPage === 'store' && cartPage) {
                const isCartPageActive = cartPage.classList.contains('active');
                navigateTo(forceOpen || !isCartPageActive ? 'cart' : 'home');
                return;
            }
            navigateTo('cart');
        }

        function changeCartQuantity(id, change) {
            const item = cart.find(entry => entry.id === id);
            if (!item) return;
            const nextQty = item.qty + change;
            if (nextQty < 1) {
                moveToTrash(id);
                return;
            }
            const stock = Number(item.stock ?? 0);
            if (stock > 0 && nextQty > stock) {
                showToast('تم الوصول إلى الحد المتاح من المخزون لهذا المنتج.', 'warning');
                return;
            }
            item.qty = nextQty;
            updateCartUI();
        }
        window.changeCartQuantity = changeCartQuantity;

        function moveToTrash(id) {
            const index = cart.findIndex(i => i.id === id);
            if (index !== -1) {
                const removedItem = cart.splice(index, 1)[0];
                trash.push(removedItem);
                updateCartUI();
                updateTrashUI();
                showToast(`تم نقل المنتج لسلة المهملات`, 'navy');
            }
        }

        function updateTrashUI() {
            const badge = document.getElementById('trashBadge');
            const list = document.getElementById('trashItemsList');
            if (badge) badge.innerText = trash.length;
            if (!list) return;

            if (trash.length === 0) {
                list.innerHTML = `<p class="text-center text-gray-600 py-6 font-semibold">سلة المهملات فارغة.</p>`;
                return;
            }

            list.innerHTML = trash.map(item => `
                <div class="flex items-center justify-between p-3 bg-red-50 border border-red-200 rounded-lg">
                    <div class="flex items-center gap-3">
                        <img src="${escapeHtml(item.img)}" alt="${escapeHtml(item.name)}" class="w-12 h-12 object-contain rounded bg-white p-1">
                        <div>
                            <h4 class="font-bold text-xs text-gray-800">${escapeHtml(item.name)}</h4>
                            <span class="text-xs text-red-600 font-bold">${formatMoney(getEffectiveProductPrice(item.id))}</span>
                        </div>
                    </div>
                    <button onclick="restoreFromTrash(${item.id})" class="bg-green-600 hover:bg-green-700 text-white text-xs font-bold px-3 py-1.5 rounded flex items-center gap-1 shadow">
                        <i class="fa-solid fa-rotate-left"></i> إرجاع للسلة
                    </button>
                </div>
            `).join('');
        }

        function restoreFromTrash(id) {
            const index = trash.findIndex(t => t.id === id);
            if (index !== -1) {
                const restored = trash.splice(index, 1)[0];
                const existing = cart.find(item => item.id === restored.id);
                if (existing) existing.qty += restored.qty;
                else cart.push(restored);
                updateCartUI();
                updateTrashUI();
                showToast(`تمت إعادة المنتَج لسلة الشراء بنجاح`);
            }
        }

        function emptyTrash() {
            trash = [];
            updateTrashUI();
            saveStoreData();
            showToast(`تم تفريغ سلة المهملات بالكامل`);
        }

        function openCheckoutModal() {
            if (!activeUser) {
                showToast('أنشئ حساباً أو اختر مستخدماً قبل إتمام الطلب.', 'navy');
                navigateTo('crm');
                return;
            }
            if (cart.length === 0) {
                showToast('العربة فارغة حالياً. أضف منتجاً قبل الانتقال إلى الدفع.', 'info');
                return;
            }
            toggleCartDrawer(false);
            updatePaymentFields();
            updateCheckoutTotals();
            document.getElementById('checkoutModal').classList.remove('hidden');
            handleCheckoutVipPhoneInput();
        }

        function closeCheckoutModal() {
            document.getElementById('checkoutModal').classList.add('hidden');
            clearPaymentFields();
        }

        // إظهار حقول الدفع المناسبة للطريقة المحددة دون ترك حقول مخفية قابلة للتحقق.
        function updatePaymentFields() {
            try {
                const selectedMethod = document.querySelector('input[name="paymentMethod"]:checked');
                const method = selectedMethod ? selectedMethod.value : 'vodafone';
                const fieldGroups = {
                    vodafone: 'vodafonePaymentFields',
                    instapay: 'instapayPaymentFields',
                    card: 'cardPaymentFields'
                };
                Object.entries(fieldGroups).forEach(([key, elementId]) => {
                    const group = document.getElementById(elementId);
                    if (group) group.classList.toggle('hidden', method !== key);
                });
            } catch (error) {
                showToast('تعذر عرض حقول وسيلة الدفع المحددة.', 'error');
            }
        }

        // التحقق من رقم البطاقة بخوارزمية Luhn دون تخزين الرقم أو إرساله لأي جهة.
        function passesLuhnCheck(cardNumber) {
            const digits = cardNumber.replace(/\D/g, '');
            if (digits.length < 13 || digits.length > 19) return false;
            let sum = 0;
            let doubleDigit = false;
            for (let index = digits.length - 1; index >= 0; index -= 1) {
                let digit = Number(digits[index]);
                if (doubleDigit) {
                    digit *= 2;
                    if (digit > 9) digit -= 9;
                }
                sum += digit;
                doubleDigit = !doubleDigit;
            }
            return sum % 10 === 0;
        }

        // تنسيق رقم البطاقة أثناء الكتابة إلى مجموعات من أربعة أرقام.
        function formatCardNumberInput(input) {
            if (!input) return;
            const digits = input.value.replace(/\D/g, '').slice(0, 19);
            input.value = digits.replace(/(\d{4})(?=\d)/g, '$1 ').trim();
        }

        // تنسيق تاريخ انتهاء البطاقة تلقائياً بصيغة الشهر والسنة.
        function formatCardExpiryInput(input) {
            if (!input) return;
            const digits = input.value.replace(/\D/g, '').slice(0, 4);
            input.value = digits.length > 2 ? `${digits.slice(0, 2)}/${digits.slice(2)}` : digits;
        }

        // مسح بيانات الدفع الحساسة من الحقول بعد اكتمال محاكاة الطلب.
        function clearPaymentFields() {
            ['vodafonePhone', 'instapayHandle', 'cardholderName', 'cardNumber', 'cardExpiry', 'cardCvv']
                .forEach(id => {
                    const input = document.getElementById(id);
                    if (input) input.value = '';
                });
        }

        // التحقق من حقول وسيلة الدفع المختارة قبل حفظ الطلب.
        function validatePaymentDetails(method) {
            try {
                if (method === 'vodafone') {
                    const phone = document.getElementById('vodafonePhone').value.replace(/\s+/g, '');
                    if (!/^01[0125]\d{8}$/.test(phone)) {
                        showToast('أدخل رقم فودافون كاش مصرياً صحيحاً من 11 رقماً.', 'error');
                        document.getElementById('vodafonePhone').focus();
                        return false;
                    }
                } else if (method === 'instapay') {
                    const handle = document.getElementById('instapayHandle').value.trim();
                    const isPhone = /^01[0125]\d{8}$/.test(handle);
                    const isHandle = /^[A-Z0-9._-]{3,30}@instapay$/i.test(handle);
                    if (!isPhone && !isHandle) {
                        showToast('أدخل رقم هاتف مصرياً صحيحاً أو عنواناً صالحاً مثل name@instapay.', 'error');
                        document.getElementById('instapayHandle').focus();
                        return false;
                    }
                } else if (method === 'card') {
                    const cardholder = document.getElementById('cardholderName').value.trim();
                    const cardNumber = document.getElementById('cardNumber').value;
                    const expiry = document.getElementById('cardExpiry').value.trim();
                    const cvv = document.getElementById('cardCvv').value.trim();
                    if (cardholder.length < 2) {
                        showToast('أدخل الاسم كما هو مطبوع على البطاقة.', 'error');
                        document.getElementById('cardholderName').focus();
                        return false;
                    }
                    if (!passesLuhnCheck(cardNumber)) {
                        showToast('رقم البطاقة غير صحيح. راجع الأرقام وحاول مرة أخرى.', 'error');
                        document.getElementById('cardNumber').focus();
                        return false;
                    }
                    const expiryMatch = expiry.match(/^(0[1-9]|1[0-2])\/(\d{2})$/);
                    if (!expiryMatch) {
                        showToast('اكتب تاريخ انتهاء البطاقة بصيغة MM/YY.', 'error');
                        document.getElementById('cardExpiry').focus();
                        return false;
                    }
                    const expiryMonth = Number(expiryMatch[1]);
                    const expiryYear = 2000 + Number(expiryMatch[2]);
                    const now = new Date();
                    if (expiryYear < now.getFullYear() ||
                        (expiryYear === now.getFullYear() && expiryMonth < now.getMonth() + 1)) {
                        showToast('انتهت صلاحية البطاقة. استخدم بطاقة سارية.', 'error');
                        document.getElementById('cardExpiry').focus();
                        return false;
                    }
                    if (!/^\d{3,4}$/.test(cvv)) {
                        showToast('أدخل رمز أمان صحيحاً من 3 أو 4 أرقام.', 'error');
                        document.getElementById('cardCvv').focus();
                        return false;
                    }
                }
                return true;
            } catch (error) {
                showToast('تعذر التحقق من بيانات الدفع. أعد المحاولة.', 'error');
                return false;
            }
        }

        // مزامنة الشحن والخصم والإجمالي وحاسبة الأقساط مع اختيارات صفحة الدفع.
        function updateCheckoutTotals() {
            try {
                const selectedShipping = document.querySelector('input[name="shippingMethod"]:checked');
                const selectedPayment = document.querySelector('input[name="paymentMethod"]:checked');
                const subtotal = getCartSubtotal();
                const vat = Math.round(subtotal * 0.14);
                const baseAmount = subtotal + vat;
                const shippingMethod = selectedShipping ? selectedShipping.value : 'aramex';

                if (shippingMethod === 'aramex') selectedShippingCost = subtotal >= 15000 ? 0 : 150;
                else if (shippingMethod === 'dhl') selectedShippingCost = subtotal >= 15000 ? 0 : 90;
                else if (shippingMethod === 'post') selectedShippingCost = subtotal >= 15000 ? 0 : 40;
                const vip = renderVipBenefits();
                if (vip.membership?.freeShipping) selectedShippingCost = 0;
                if (hasFreeShippingCoupon()) selectedShippingCost = 0;

                const discount = getLoyaltyDiscount(baseAmount);
                const couponDiscount = getCouponDiscount(subtotal);
                const finalTotal = Math.max(0, baseAmount + selectedShippingCost - discount - couponDiscount - vip.discount);
                document.getElementById('checkoutSubtotalAmount').innerText = formatMoney(baseAmount);
                document.getElementById('checkoutShippingCost').innerText = selectedShippingCost === 0 ? "مجاني 🎉" : formatMoney(selectedShippingCost);
                document.getElementById('checkoutLoyaltyDiscount').innerText = formatMoney(discount);
                document.getElementById('checkoutCouponDiscount').innerText = hasFreeShippingCoupon() ? 'شحن مجاني' : formatMoney(couponDiscount);
                document.getElementById('checkoutTotalAmount').innerText = formatMoney(finalTotal);
                document.querySelectorAll('[data-shipping-cost]').forEach(element => {
                    element.textContent = vip.membership?.freeShipping
                        ? 'مجاني مع VIP'
                        : formatMoney(Number(element.dataset.shippingCost));
                });

                const calculator = document.getElementById('installmentCalculator');
                const installmentAmounts = document.getElementById('installmentAmounts');
                if (calculator && installmentAmounts) {
                    const isInstallment = selectedPayment && selectedPayment.value === 'tabby';
                    calculator.classList.toggle('hidden', !isInstallment);
                    if (isInstallment) {
                        installmentAmounts.textContent = calculateInstallmentAmounts(finalTotal)
                            .map((amount, index) => `الدفعة ${index + 1}: ${formatMoney(amount)}`)
                            .join(' — ');
                    }
                }
            } catch (error) {
                showToast('تعذر تحديث إجمالي الدفع. أعد فتح نافذة الدفع وحاول مجدداً.', 'navy');
            }
        }

        // التحقق من الطلب، تطبيق الخصم والنقاط، ثم حفظه محلياً قبل إرساله للواتساب.
        async function processOrder(e) {
            e.preventDefault();
            try {
                if (!firebaseAuthenticatedUser || !activeUser || !activeUserId) {
                    showToast('سجّل الدخول بحساب Firebase قبل إتمام الطلب.', 'error');
                    openAuthModal();
                    navigateTo('crm');
                    return;
                }
                if (cart.length === 0) {
                    showToast('لا يمكن إتمام الطلب لأن السلة فارغة.', 'navy');
                    return;
                }
                const unavailableItems = cart.filter(item => {
                    const product = productsData.find(entry => entry.id === item.id);
                    return !product || product.stock < item.qty;
                });
                if (unavailableItems.length) {
                    showToast('تغير المخزون لبعض المنتجات. حدّث السلة قبل إتمام الطلب.', 'warning');
                    return;
                }

                const name = document.getElementById('custName').value.trim();
                const phone = document.getElementById('custPhone').value.trim();
                const address = document.getElementById('custAddress').value.trim();
                await fetchVipMembership(phone);
                updateCheckoutTotals();
                const selectedPaymentInput = document.querySelector('input[name="paymentMethod"]:checked');
                const selectedShippingInput = document.querySelector('input[name="shippingMethod"]:checked');
                if (!name || !phone || !address || !selectedPaymentInput || !selectedShippingInput) {
                    showToast('أكمل بيانات العميل واختر وسيلة الدفع والشحن قبل تأكيد الطلب.', 'navy');
                    return;
                }

                const selectedPayment = selectedPaymentInput.value;
                const selectedShipping = selectedShippingInput.value;
                if (!validatePaymentDetails(selectedPayment)) return;
                const paymentTitles = {
                    vodafone: 'فودافون كاش (Vodafone Cash)',
                    instapay: 'تطبيق إنستاباي InstaPay',
                    cod: 'الدفع عند الاستلام (COD)',
                    card: 'بطاقة ائتمانية (Visa/Mastercard)',
                    fawry: 'فوري كود (Fawry)',
                    tabby: 'تقسيط تمارا / تابي'
                };
                const shippingTitles = {
                    aramex: 'أرامكس السريع (Aramex Express)',
                    dhl: 'دي إتش إل القياسي (DHL Standard)',
                    post: 'البريد المصري (Egypt Post)'
                };
                const paymentTitle = paymentTitles[selectedPayment] || paymentTitles.vodafone;
                const shippingCompany = shippingTitles[selectedShipping] || shippingTitles.aramex;
                const subtotal = getCartSubtotal();
                const vat = Math.round(subtotal * 0.14);
                const discount = getLoyaltyDiscount(subtotal + vat);
                const couponDiscount = getCouponDiscount(subtotal);
                const vip = renderVipBenefits();
                const vipDiscount = vip.discount;
                const totalDiscount = discount + couponDiscount + vipDiscount;
                const redeemedPoints = discount * loyaltyPointsPerPound;
                const pointsEarned = Math.floor(Math.max(0, subtotal - totalDiscount) / 10) * pointsEarnedPerTenPounds;
                const finalTotal = Math.max(0, subtotal + vat + selectedShippingCost - totalDiscount);
                const nextPoints = loyaltyPoints - redeemedPoints + pointsEarned;
                const invoiceTimestamp = new Date().toISOString();
                const order = {
                    id: `ORD-${Date.now()}-${Math.random().toString(36).slice(2, 8).toUpperCase()}`,
                    userId: activeUserId,
                    customerName: name,
                    customerPhone: phone,
                    customerEmail: activeUser ? activeUser.email : '',
                    customerAddress: address,
                    timestamp: invoiceTimestamp,
                    date: invoiceTimestamp.split('T')[0],
                    trackingStartedAt: invoiceTimestamp,
                    deliveryStage: 'تم تأكيد الطلب',
                    currency: selectedCurrency,
                    exchangeRate: exchangeRates[selectedCurrency],
                    subtotal,
                    vat,
                    shippingCost: selectedShippingCost,
                    total: finalTotal,
                    discount,
                    couponCode: appliedCouponCode,
                    couponType: activePromoCoupons[appliedCouponCode]?.type || '',
                    couponDiscount,
                    loyaltyDiscount: discount,
                    vipDiscount,
                    vipMembership: vip.membership ? {
                        planId: vip.membership.planId,
                        planTitle: vip.membership.planTitle,
                        discountPercent: vip.membership.discountPercent,
                        freeShipping: vip.membership.freeShipping,
                        expiresAt: vip.membership.expiresAt
                    } : null,
                    redeemedPoints,
                    pointsEarned,
                    shipping: shippingCompany,
                    payment: paymentTitle,
                    status: `قيد التأكيد عبر واتساب (${paymentTitle})`,
                    items: cart.map(item => `${item.name} × ${item.qty}`).join('، '),
                    lineItems: cart.map(item => ({
                        productId: item.id,
                        name: item.name,
                        quantity: item.qty,
                        unitPrice: getEffectiveProductPrice(item.id),
                        lineTotal: getEffectiveProductPrice(item.id) * item.qty
                    }))
                };
                if (typeof window.createFirestoreOrders !== 'function') {
                    throw new Error('خدمة حفظ الطلبات غير جاهزة.');
                }
                await window.createFirestoreOrders({
                    orderId: order.id,
                    customer: { name, phone, address, email: activeUser?.email || '' },
                    paymentMethod: paymentTitle,
                    totalPrice: finalTotal,
                    orderTotal: finalTotal,
                    shippingCost: selectedShippingCost,
                    vipDiscount,
                    vipMembership: order.vipMembership,
                    lineItems: order.lineItems
                });
                const nextPersistedOrders = [...persistedOrders];
                const previousCatalog = [...productsData];
                const nextCatalog = productsData.map(product => {
                    const purchasedItem = cart.find(item => item.id === product.id);
                    return purchasedItem
                        ? { ...product, stock: product.stock - purchasedItem.qty }
                        : product;
                });
                if (!writeCatalogSnapshot(nextCatalog)) return;
                if (!saveStoreData({
                    nextOrders: nextPersistedOrders,
                    nextPoints,
                    cartItems: [],
                    appliedPoints: false,
                    profile: { name, phone, address, appliedCouponCode: '' }
                })) {
                    try {
                        localStorage.setItem(catalogStorageKey, JSON.stringify(previousCatalog));
                    } catch (rollbackError) {
                        showToast('تعذر استعادة المخزون بعد فشل حفظ الطلب. راجع الكتالوج قبل متابعة البيع.', 'error');
                    }
                    return;
                }

                const itemsText = cart.map((item, index) =>
                    `${index + 1}. ${item.name} | الكمية: ${item.qty} | السعر: ${formatMoney(getEffectiveProductPrice(item.id) * item.qty)}`
                ).join('\n');
                const installmentText = selectedPayment === 'tabby'
                    ? `\n*الأقساط التقديرية (4 دفعات):* ${calculateInstallmentAmounts(finalTotal).map(formatMoney).join('، ')}`
                    : '';
                const vipText = vip.membership
                    ? `\n*عضوية VIP:* ${vip.membership.planTitle}\n*خصم VIP (${vip.membership.discountPercent}%):* ${formatMoney(vipDiscount)}\n*الشحن:* مجاني حتى ${new Date(vip.membership.expiresAt).toLocaleDateString('ar-EG')}`
                    : '';
                const message = `طلب جديد من متجر صقر العرب  🛒:\n\n*اسم العميل:* ${name}\n*رقم الواتساب:* ${phone}\n*عنوان التوصيل:* ${address}\n\n*وسيلة الدفع المختارة:* ${paymentTitle}${installmentText}\n*شركة الشحن:* ${shippingCompany}\n*تكلفة الشحن:* ${selectedShippingCost === 0 ? 'مجاني' : formatMoney(selectedShippingCost)}\n*كوبون الخصم:* ${appliedCouponCode || 'لا يوجد'} (${hasFreeShippingCoupon() ? 'شحن مجاني' : formatMoney(couponDiscount)})\n*خصم نقاط الولاء:* ${formatMoney(discount)} (${redeemedPoints.toLocaleString()} نقطة)${vipText}\n\n*قائمة المنتجات المطلوبة:*\n${itemsText}\n\n*إجمالي المبلغ النهائي:* ${formatMoney(finalTotal)}\n*النقاط المكتسبة من الطلب:* ${pointsEarned.toLocaleString()} نقطة\n\nيرجى تأكيد الطلب وتحديد طريقة التحويل!`;
                const whatsappUrl = `https://wa.me/201096429739?text=${encodeURIComponent(message)}`;

                persistedOrders = nextPersistedOrders;
                loyaltyPoints = nextPoints;
                appliedCouponCode = '';
                activeUser = usersById[activeUserId];
                appliedLoyaltyPoints = false;
                renderOrdersHistory();
                renderActiveUserUI();
                renderLoyaltyUI();
                cart = [];
                productsData.splice(0, productsData.length, ...nextCatalog);
                filteredProductsList = [...productsData];
                renderHomeFeatured();
                renderHorizontalDeals();
                renderWishlistPage();
                filterProducts();
                renderAdminDashboard();
                updateCartUI();
                closeCheckoutModal();
                window.open(whatsappUrl, '_blank');
                showDigitalInvoice(order);
                showToast(`تم حفظ الطلب محلياً واكتساب ${pointsEarned.toLocaleString()} نقطة.`);
            } catch (error) {
                showToast('تعذر إتمام الطلب بسبب خطأ غير متوقع. لم يتم حذف محتويات السلة.', 'navy');
            }
        }

        // إنشاء فاتورة رقمية رسمية من بيانات الطلب المحفوظة دون الاعتماد على السلة المتغيرة.
        function showDigitalInvoice(order) {
            try {
                if (!order || !Array.isArray(order.lineItems)) {
                    throw new Error('Invoice order data is incomplete');
                }
                currentInvoiceOrder = order;
                const content = document.getElementById('invoiceContent');
                const invoiceDate = new Date(order.timestamp || `${order.date}T00:00:00`);
                const itemRows = order.lineItems.map(item => `
                    <tr class="border-b">
                        <td class="p-2 text-right">${escapeHtml(item.name)}</td>
                        <td class="p-2 text-center">${Number(item.quantity).toLocaleString('ar-EG')}</td>
                        <td class="p-2 text-left">${formatMoney(item.unitPrice)}</td>
                        <td class="p-2 text-left font-bold">${formatMoney(item.lineTotal)}</td>
                    </tr>
                `).join('');
                content.innerHTML = `
                    <header class="flex flex-col sm:flex-row justify-between gap-4 border-b-2 border-amazon-orange pb-4 mb-5">
                        <div>
                            <p class="text-sm font-bold text-amazon-orange">متجر صقر العرب</p>
                            <h2 class="text-2xl font-black text-amazon-navy">فاتورة رقمية</h2>
                            <p class="text-xs text-gray-500 mt-1">نسخة إلكترونية من تفاصيل الطلب</p>
                        </div>
                        <div class="sm:text-left text-sm">
                            <p><strong>رقم الطلب:</strong> <span dir="ltr">${escapeHtml(order.id)}</span></p>
                            <p class="mt-1"><strong>التاريخ:</strong> ${escapeHtml(invoiceDate.toLocaleString('ar-EG'))}</p>
                        </div>
                    </header>
                    <section class="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm mb-5">
                        <div class="rounded border p-3">
                            <h3 class="font-black text-amazon-navy mb-1">بيانات العميل</h3>
                            <p>${escapeHtml(order.customerName || '')}</p>
                            <p dir="ltr" class="text-right">${escapeHtml(order.customerPhone || '')}</p>
                            ${order.customerEmail ? `<p>${escapeHtml(order.customerEmail)}</p>` : ''}
                            <p>${escapeHtml(order.customerAddress || '')}</p>
                        </div>
                        <div class="rounded border p-3">
                            <h3 class="font-black text-amazon-navy mb-1">تفاصيل التوصيل والدفع</h3>
                            <p><strong>الشحن:</strong> ${escapeHtml(order.shipping || '—')}</p>
                            <p><strong>وسيلة الدفع:</strong> ${escapeHtml(order.payment || '—')}</p>
                        </div>
                    </section>
                    <div class="overflow-x-auto">
                        <table class="w-full text-xs sm:text-sm border-collapse">
                            <thead><tr class="bg-gray-100 text-amazon-navy">
                                <th class="p-2 text-right">المنتج</th>
                                <th class="p-2">الكمية</th>
                                <th class="p-2 text-left">سعر الوحدة</th>
                                <th class="p-2 text-left">الإجمالي</th>
                            </tr></thead>
                            <tbody>${itemRows}</tbody>
                        </table>
                    </div>
                    <section class="max-w-sm mr-auto mt-5 space-y-2 text-sm">
                        <div class="flex justify-between"><span>المجموع الفرعي</span><strong>${formatMoney(order.subtotal || 0)}</strong></div>
                        <div class="flex justify-between"><span>ضريبة القيمة المضافة</span><strong>${formatMoney(order.vat || 0)}</strong></div>
                        <div class="flex justify-between"><span>تكلفة الشحن</span><strong>${formatMoney(order.shippingCost || 0)}</strong></div>
                        <div class="flex justify-between text-emerald-700"><span>خصم الكوبون${order.couponCode ? ` (${escapeHtml(order.couponCode)})` : ''}</span><strong>− ${order.couponType === 'freeShipping' ? 'شحن مجاني' : formatMoney(order.couponDiscount || 0)}</strong></div>
                        <div class="flex justify-between text-green-700"><span>خصم نقاط الولاء (${Number(order.redeemedPoints || 0).toLocaleString('ar-EG')} نقطة)</span><strong>− ${formatMoney(order.loyaltyDiscount ?? order.discount ?? 0)}</strong></div>
                        ${order.vipMembership ? `<div class="flex justify-between font-black text-amber-300"><span>خصم VIP (${Number(order.vipMembership.discountPercent || 0)}%)</span><strong>− ${formatMoney(order.vipDiscount || 0)}</strong></div>` : ''}
                        <div class="flex justify-between border-t-2 border-amazon-navy pt-2 text-base font-black text-amazon-navy"><span>الإجمالي النهائي</span><strong>${formatMoney(order.total || 0)}</strong></div>
                        ${order.refundAmount ? `<div class="flex justify-between text-green-700"><span>المبلغ المسترد (محاكاة)</span><strong>${formatMoney(order.refundAmount)}</strong></div>` : ''}
                    </section>
                    <footer class="border-t mt-6 pt-3 text-center text-xs text-gray-500">
                        شكراً لتسوقكم من متجر صقر العرب — يرجى الاحتفاظ بهذه الفاتورة للرجوع إليها.
                    </footer>
                    <div class="invoice-actions flex flex-wrap justify-center gap-3 mt-5">
                        <button type="button" onclick="printDigitalInvoice()" class="bg-amazon-navy hover:bg-amazon-lightNavy text-white font-bold px-5 py-2 rounded">
                            <i class="fa-solid fa-print ml-1"></i> طباعة الفاتورة
                        </button>
                        <button type="button" onclick="closeDigitalInvoice()" class="bg-gray-200 hover:bg-gray-300 text-gray-800 font-bold px-5 py-2 rounded">إغلاق</button>
                    </div>
                `;
                document.getElementById('invoiceModal').classList.remove('hidden');
            } catch (error) {
                showToast('تم حفظ الطلب، لكن تعذر إنشاء الفاتورة الرقمية.', 'navy');
            }
        }

        // فتح نافذة الطباعة لإخراج الفاتورة وحدها دون بقية واجهة المتجر.
        function printDigitalInvoice() {
            try {
                if (document.getElementById('invoiceModal').classList.contains('hidden')) {
                    showToast('افتح الفاتورة أولاً قبل طباعتها.', 'navy');
                    return;
                }
                window.print();
            } catch (error) {
                showToast('تعذرت طباعة الفاتورة من هذا المتصفح.', 'navy');
            }
        }

        // إغلاق نافذة الفاتورة الرقمية والعودة إلى واجهة المتجر.
        function closeDigitalInvoice() {
            document.getElementById('invoiceModal').classList.add('hidden');
        }

        // تحديد مرحلة التوصيل وفق حالة الطلب أو توقيت المحاكاة المتسارع.
        function getDeliveryStage(order, now = Date.now()) {
            if (isOrderCancelled(order)) return -1;
            if (isOrderCompleted(order)) return 3;
            const startTime = Date.parse(order.trackingStartedAt || order.timestamp || order.date);
            if (!Number.isFinite(startTime)) return 0;
            const elapsed = Math.max(0, now - startTime);
            if (elapsed >= 90000) return 3;
            if (elapsed >= 45000) return 2;
            if (elapsed >= 15000) return 1;
            return 0;
        }

        // تحديث مراحل الشحن المحاكية وحفظ تقدمها داخل ملفات أصحاب الطلبات.
        function advanceDeliveryTracking() {
            try {
                let changed = false;
                const stageNames = ['تم تأكيد الطلب', 'قيد تجهيز الطلب', 'خرج للتوصيل', 'تم التسليم'];
                const nextUsers = Object.fromEntries(Object.entries(usersById).map(([userId, user]) => {
                    const nextOrders = (user.orders || []).map(order => {
                        if (isOrderCancelled(order) || order.returnRequest?.status === 'approved') return order;
                        const stage = getDeliveryStage(order);
                        const stageName = stageNames[stage];
                        if (order.deliveryStage === stageName && order.status === stageName) return order;
                        changed = true;
                        return { ...order, deliveryStage: stageName, status: stageName };
                    });
                    return [userId, { ...user, orders: nextOrders }];
                }));
                if (!changed) return;
                localStorage.setItem(loyaltyStorageKey, JSON.stringify({ activeUserId, users: nextUsers }));
                usersById = nextUsers;
                if (activeUserId && usersById[activeUserId]) {
                    activeUser = usersById[activeUserId];
                    persistedOrders = [...activeUser.orders];
                    ordersHistory = [...persistedOrders];
                }
                renderOrdersHistory();
                renderAdminDashboard();
            } catch (error) {
                showToast('تعذر تحديث محاكاة التوصيل محلياً.', 'error');
            }
        }

        // إنشاء بطاقة تتبع بخطوات الشحن ومعلومات سائق وموعد تقديري تجريبي.
        function renderDeliveryTracking(order) {
            const stage = getDeliveryStage(order);
            if (stage < 0) return '';
            const labels = ['تأكيد الطلب', 'التجهيز', 'خرج للتوصيل', 'تم التسليم'];
            const driverIndex = [...String(order.id)].reduce((sum, character) => sum + character.charCodeAt(0), 0) % 4;
            const driverNames = ['محمود علي', 'أحمد حسن', 'عمر سامي', 'يوسف خالد'];
            const driverName = stage < 2 ? 'سيتم تعيينه عند خروج الشحنة' : driverNames[driverIndex];
            const driverPhone = stage < 2 ? 'غير متاح بعد' : '01000000000';
            const trackingStart = Date.parse(order.trackingStartedAt || order.timestamp || order.date);
            const etaTime = Number.isFinite(trackingStart) ? trackingStart + 90000 : Date.now() + 90000;
            const remainingMinutes = Math.max(1, Math.ceil((etaTime - Date.now()) / 60000));
            const eta = stage >= 3
                ? 'تم التسليم'
                : `خلال ${remainingMinutes.toLocaleString('ar-EG')} دقيقة تقريباً (${new Date(etaTime).toLocaleTimeString('ar-EG', { hour: '2-digit', minute: '2-digit' })})`;
            return `<section class="mt-3 rounded-lg border border-emerald-100 bg-emerald-50 p-3">
                <div class="flex flex-wrap items-center justify-between gap-2">
                    <strong class="text-xs text-amazon-navy"><i class="fa-solid fa-truck-fast ml-1 text-amazon-orange"></i>تتبع التوصيل المباشر <span class="font-normal text-gray-500">(محاكاة)</span></strong>
                    <span class="text-[10px] font-bold text-emerald-800">${stage === 3 ? 'تم التسليم' : 'تحديث تلقائي كل 15 ثانية'}</span>
                </div>
                <div class="mt-3 h-2 overflow-hidden rounded-full bg-gray-200" role="progressbar" aria-label="تقدم التوصيل" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${Math.round(stage / 3 * 100)}">
                    <div class="h-full rounded-full bg-green-600 transition-all duration-700" style="width:${Math.round(stage / 3 * 100)}%"></div>
                </div>
                <ol class="mt-2 grid grid-cols-4 gap-1 text-center text-[9px]">
                    ${labels.map((label, index) => `<li class="${index <= stage ? 'font-black text-green-700' : 'text-gray-600'}"><i class="fa-solid ${index <= stage ? 'fa-circle-check' : 'fa-circle'} ml-0.5"></i>${label}</li>`).join('')}
                </ol>
                <div class="mt-3 grid grid-cols-1 gap-1 border-t border-emerald-100 pt-2 text-[10px] text-gray-700 sm:grid-cols-3">
                    <span>السائق التجريبي: <strong>${driverName}</strong></span>
                    <span>هاتف تجريبي: <strong dir="ltr">${driverPhone}</strong></span>
                    <span>موعد الوصول التقديري: <strong>${eta}</strong></span>
                </div>
            </section>`;
        }

        // حفظ طلب الإرجاع في مستندات الطلب السحابية من دون تعديل بياناته الأخرى.
        async function requestOrderReturn(orderId) {
            if (!firebaseAuthenticatedUser || !activeUser || !activeUserId) {
                showToast('سجّل الدخول لطلب إرجاع الطلب.', 'info');
                return;
            }
            const order = persistedOrders.find(entry => entry.id === orderId);
            if (!order || !isOrderCompleted(order) || !Array.isArray(order.lineItems) ||
                !order.lineItems.length || order.returnRequest) {
                showToast('لا يمكن طلب إرجاع هذا الطلب حالياً.', 'error');
                return;
            }
            try {
                await window.requestFirestoreOrderReturn(orderId);
                showToast('تم إرسال طلب الإرجاع إلى الإدارة.');
            } catch (error) {
                console.error('Firestore return request failed:', error);
                showToast(error.message || 'تعذر حفظ طلب الإرجاع في Firestore.', 'error');
            }
        }

        // اعتماد طلب الإرجاع من Firestore بعد التحقق من صلاحية الإدارة.
        async function approveOrderReturn(userId, orderId) {
            if (!isStoreAdmin()) {
                showToast('غير مصرح لك باعتماد طلبات الإرجاع.', 'error');
                return;
            }
            try {
                const refundAmount = await window.approveFirestoreOrderReturn(userId, orderId);
                showToast(`تم اعتماد الإرجاع في Firestore بقيمة ${formatMoney(refundAmount)}.`);
            } catch (error) {
                console.error('Firestore return approval failed:', error);
                showToast(error.message || 'تعذر اعتماد طلب الإرجاع في Firestore.', 'error');
            }
        }

        // عرض الطلبات المحفوظة والطلب التجريبي بأمان داخل لوحة CRM.
        function renderOrdersHistory() {
            try {
                const container = document.getElementById('ordersHistoryList');
                if (!container) return;
                if (!ordersHistory.length) {
                    container.innerHTML = '<p class="rounded border border-dashed p-5 text-center text-xs text-gray-500">لا توجد طلبات محفوظة لهذا الحساب.</p>';
                    renderPriceNotifications();
                    renderRecommendations();
                    return;
                }
                container.innerHTML = ordersHistory.map(order => {
                    const canRequestReturn = isOrderCompleted(order) && Array.isArray(order.lineItems) &&
                        order.lineItems.length > 0 && !order.returnRequest;
                    const returnMessage = order.returnRequest
                        ? order.returnRequest.status === 'approved'
                            ? `تم اعتماد الإرجاع والاسترداد التجريبي: ${formatMoney(order.refundAmount || 0)}`
                            : order.returnRequest.status === 'requested'
                                ? 'طلب الإرجاع بانتظار مراجعة الإدارة.'
                                : 'تم رفض طلب الإرجاع.'
                        : '';
                    return `<article class="rounded-lg border bg-gray-50 p-3 text-xs">
                        <div class="flex flex-wrap items-start justify-between gap-3">
                            <div>
                                <span class="block font-extrabold text-amazon-navy">${escapeHtml(order.id)} — (${escapeHtml(order.date)})</span>
                                <p class="mt-1 text-gray-600">${escapeHtml(order.items || '')}</p>
                                <span class="mt-1 block font-bold text-amazon-blueLink">الحالة: ${escapeHtml(order.status || 'قيد المعالجة')}</span>
                                ${order.couponCode ? `<span class="block text-emerald-700">كوبون ${escapeHtml(order.couponCode)}: ${formatMoney(order.couponDiscount || 0)}</span>` : ''}
                                ${order.loyaltyDiscount || order.discount ? `<span class="block text-green-700">خصم الولاء: ${formatMoney(order.loyaltyDiscount ?? order.discount)}</span>` : ''}
                                ${order.redeemedPoints ? `<span class="block text-gray-500">النقاط المستخدمة: ${Number(order.redeemedPoints).toLocaleString()}</span>` : ''}
                                ${order.pointsEarned ? `<span class="block text-amazon-blueLink">النقاط المكتسبة: ${Number(order.pointsEarned).toLocaleString()}</span>` : ''}
                            </div>
                            <span class="font-black text-amazon-redDeal">${formatMoney(order.total)}</span>
                        </div>
                        ${renderDeliveryTracking(order)}
                        ${returnMessage ? `<p class="mt-2 rounded bg-emerald-50 p-2 text-[10px] font-bold text-emerald-800">${escapeHtml(returnMessage)}</p>` : ''}
                        ${canRequestReturn ? `<button type="button" onclick="requestOrderReturn('${escapeHtml(order.id)}')" class="mt-3 rounded border border-red-200 bg-white px-3 py-1.5 text-[10px] font-bold text-red-700 hover:bg-red-50">طلب إرجاع واسترداد</button>` : ''}
                    </article>`;
                }).join('');
                renderPriceNotifications();
                renderRecommendations();
            } catch (error) {
                showToast('تعذر عرض سجل الطلبات في لوحة CRM.', 'navy');
            }
        }

        // تبديل تطبيق نقاط الولاء على السلة وتحويل كل نقطتين إلى جنيه خصم.
        function redeemPoints() {
            try {
                if (cart.length === 0) {
                    showToast('أضف منتجات إلى السلة أولاً لاستخدام نقاط الولاء.', 'navy');
                    return;
                }
                if (appliedLoyaltyPoints) {
                    appliedLoyaltyPoints = false;
                    updateCartUI();
                    updateCheckoutTotals();
                    showToast('تم إلغاء استخدام نقاط الولاء.');
                    return;
                }

                const subtotal = getCartSubtotal();
                const discount = getAvailableLoyaltyDiscount(subtotal + Math.round(subtotal * 0.14));
                if (discount <= 0) {
                    showToast('تحتاج إلى نقطتين على الأقل لاستبدال نقطة ولاء.', 'navy');
                    return;
                }

                appliedLoyaltyPoints = true;
                updateCartUI();
                updateCheckoutTotals();
                showToast(`تم تطبيق خصم ${formatMoney(discount)} باستخدام ${(discount * loyaltyPointsPerPound).toLocaleString()} نقطة.`);
            } catch (error) {
                showToast('تعذر تطبيق خصم نقاط الولاء. حاول مرة أخرى.', 'navy');
            }
        }

        // Advanced Compare Logic with Smart Best Choice Recommendation
        function addToCompare(id, sourceElement) {
            const prod = productsData.find(p => p.id === id);
            if (!prod) {
                showToast('تعذر العثور على المنتج المطلوب للمقارنة.', 'error');
                return;
            }
            if (!compareItems.some(i => i.id === id)) {
                if (compareItems.length >= 3) compareItems.shift();
                compareItems.push(prod);
                syncCompareBadges();
                animateProductToCompare(prod, sourceElement || document.activeElement);
                showToast(`تمت إضافة ${prod.name} لقائمة المقارنة والنصيحة`);
            } else {
                showToast('هذا المنتج موجود بالفعل في قائمة المقارنة.', 'info');
            }
        }

        function syncCompareBadges() {
            const label = `${compareItems.length} ${compareItems.length === 1 ? 'منتج' : 'منتجات'}`;
            const desktopBadge = document.getElementById('compareBadge');
            const mobileBadge = document.getElementById('mobileCompareBadge');
            const mobileHeaderBadge = document.getElementById('mobileHeaderCompareBadge');
            const mobileMenuBadge = document.getElementById('mobileMenuCompareBadge');
            const mobileTrigger = document.getElementById('mobileCompareTrigger');
            if (desktopBadge) desktopBadge.textContent = label;
            if (mobileBadge) mobileBadge.textContent = label;
            if (mobileHeaderBadge) mobileHeaderBadge.textContent = String(compareItems.length);
            if (mobileMenuBadge) mobileMenuBadge.textContent = String(compareItems.length);
            if (mobileTrigger) mobileTrigger.classList.toggle('hidden', compareItems.length === 0);
            if (mobileTrigger) mobileTrigger.classList.toggle('flex', compareItems.length > 0);
        }

        function openCompareModal() {
            if (compareItems.length === 0) {
                showToast('اختر منتجين على الأقل لبدء المقارنة.', 'info');
                return;
            }

            // Find best choice based on Performance Score per Price Ratio
            let bestProduct = compareItems[0];
            let bestRatio = bestProduct.score / Math.max(1, getEffectiveProductPrice(bestProduct));

            compareItems.forEach(item => {
                const ratio = item.score / Math.max(1, getEffectiveProductPrice(item));
                if (ratio > bestRatio) {
                    bestRatio = ratio;
                    bestProduct = item;
                }
            });

            const recBox = document.getElementById('aiRecommendationBox');
            recBox.className = 'mb-4 overflow-hidden rounded-xl border border-slate-800 bg-slate-900 shadow-[0_0_28px_rgba(30, 58, 138,0.08)]';
            recBox.innerHTML = renderGeminiComparisonHtml('', [...compareItems], bestProduct, true);

            const container = document.getElementById('compareModalContent');
            const isMobile = window.matchMedia('(max-width: 639px)').matches;
            container.innerHTML = isMobile ? `
                <div id="compareMobileCards" class="text-right">
                    ${compareItems.map(item => `
                        <article class="min-w-0 rounded-lg border border-gray-200 bg-white p-3 shadow-sm ${item.id === bestProduct.id ? 'ring-2 ring-amazon-orange' : ''}">
                            <div class="flex items-center gap-3 border-b pb-3">
                                <img src="${escapeHtml(item.img)}" alt="${escapeHtml(item.name)}" class="h-20 w-20 shrink-0 object-contain">
                                <div class="min-w-0">
                                    <h4 class="line-clamp-2 text-sm font-black text-amazon-navy">${escapeHtml(item.name)}</h4>
                                    ${item.id === bestProduct.id ? '<span class="mt-1 inline-block rounded bg-amazon-navy px-2 py-1 text-[10px] font-bold text-amazon-yellow">الاختيار الأفضل</span>' : ''}
                                </div>
                            </div>
                            <dl class="mt-3 grid grid-cols-2 gap-2 text-xs">
                                <div class="rounded bg-gray-50 p-2"><dt class="text-gray-500">السعر</dt><dd class="mt-1 font-black text-amazon-redDeal">${formatMoney(getEffectiveProductPrice(item))}</dd></div>
                                <div class="rounded bg-gray-50 p-2"><dt class="text-gray-500">الأداء</dt><dd class="mt-1 font-black text-green-700">${item.score} / 100</dd></div>
                            </dl>
                            <p class="mt-3 break-words text-xs leading-5 text-gray-600">${escapeHtml(item.specs)}</p>
                            <button type="button" onclick="addToCart(${item.id}); closeCompareModal();" class="mt-3 min-h-11 w-full rounded bg-amazon-yellow px-4 py-2 text-sm font-black text-amazon-navy">شراء الآن</button>
                        </article>
                    `).join('')}
                </div>
            ` : `
                <table class="w-full border-collapse border text-center">
                    <thead>
                        <tr class="bg-amazon-navy text-white">
                            <th class="p-2 border">عنصر المقارنة</th>
                            ${compareItems.map(i => `<th class="p-2 border ${i.id === bestProduct.id ? 'bg-amazon-lightNavy border-amazon-orange' : ''}">${escapeHtml(i.name)} ${i.id === bestProduct.id ? '<span class="block text-[10px] text-amazon-yellow font-bold">(الخيـار الأفضـل ⭐)</span>' : ''}</th>`).join('')}
                        </tr>
                    </thead>
                    <tbody>
                        <tr>
                            <td class="p-2 border font-bold">الصورة</td>
                            ${compareItems.map(i => `<td class="p-2 border"><img src="${escapeHtml(i.img)}" alt="${escapeHtml(i.name)}" class="h-16 mx-auto object-contain"></td>`).join('')}
                        </tr>
                        <tr>
                            <td class="p-2 border font-bold">السعر الحالي</td>
                            ${compareItems.map(i => `<td class="p-2 border font-black text-amazon-redDeal" data-price-egp="${getEffectiveProductPrice(i)}">${formatMoney(getEffectiveProductPrice(i))}</td>`).join('')}
                        </tr>
                        <tr>
                            <td class="p-2 border font-bold">مؤشر الأداء والكفاءة</td>
                            ${compareItems.map(i => `<td class="p-2 border font-extrabold text-green-700">${i.score} / 100</td>`).join('')}
                        </tr>
                        <tr>
                            <td class="p-2 border font-bold">المواصفات والضمان</td>
                            ${compareItems.map(i => `<td class="p-2 border">${escapeHtml(i.specs)}</td>`).join('')}
                        </tr>
                        <tr>
                            <td class="p-2 border font-bold">الإجراء Fast Action</td>
                            ${compareItems.map(i => `<td class="p-2 border"><button onclick="addToCart(${i.id}); closeCompareModal();" class="bg-amazon-yellow hover:bg-amazon-orange text-amazon-navy font-extrabold px-3 py-1 rounded">شراء الآن</button></td>`).join('')}
                        </tr>
                    </tbody>
                </table>
            `;
            document.getElementById('compareModal').classList.remove('hidden');
            document.body.style.overflow = 'hidden';
            syncCompareBadges();
            analyzeCompareItems([...compareItems], ++compareAnalysisRequestId);
        }

        function renderGeminiComparisonHtml(advice, items, bestProduct, isLoading = false, isFallback = false) {
            const safeAdvice = escapeHtml(String(advice || ''))
                .replace(/\*\*(.+?)\*\*/g, '<strong class="text-white">$1</strong>')
                .replace(/`([^`]+)`/g, '<code class="rounded bg-slate-950 px-1.5 py-0.5 text-emerald-300">$1</code>');

            const lines = String(advice || '')
                .split(/\n+/)
                .map(line => line.replace(/^\s*(?:[-*•]\s*|\d+[.)]\s*|#+\s*)/, '').trim())
                .filter(Boolean);

            const recommendationLine = lines.find(line =>
                /التوصية|يوصى|نوصي|اختيار|أفضل خيار|الخيار الأفضل/i.test(line)
            );
            const recommendation = recommendationLine || (bestProduct
                ? `الاختيار الأكثر توازناً هو ${bestProduct.name}، مع مراعاة السعر والأداء والتقييم والمخزون المتاح.`
                : 'اختر المنتج الأقرب إلى احتياجاتك وميزانيتك.');

            const suitabilityCards = items.map((item, index) => {
                const itemName = escapeHtml(item.name);
                const matchingLine = lines.find(line =>
                    line.toLowerCase().includes(String(item.name).toLowerCase())
                    && /يناسب|مناسب|لمن|مميز|أفضل/i.test(line)
                );
                const safeDetails = matchingLine
                    ? escapeHtml(matchingLine).replace(/\*\*(.+?)\*\*/g, '<strong class="text-white">$1</strong>')
                    : item.stock > 0
                        ? `مناسب للمشترين الذين يبحثون عن أداء متوازن، وبسعر ${formatMoney(getEffectiveProductPrice(item))}.`
                        : 'مناسب لمن يرغب بالانتظار حتى يتوفر المخزون مجدداً.';
                const border = index % 2 === 0 ? 'border-r-emerald-500' : 'border-r-emerald-500';

                return `
                    <article class="rounded-xl border border-slate-800 ${border} border-r-4 bg-slate-950 p-4 shadow-lg">
                        <div class="mb-2 flex items-center justify-between gap-2">
                            <h4 class="font-black text-white">${itemName}</h4>
                            <span class="text-[10px] font-bold text-slate-400">مناسب لـ</span>
                        </div>
                        <p class="text-sm leading-7 text-slate-300">${safeDetails}</p>
                    </article>
                `;
            }).join('');

            const responseDetails = safeAdvice
                ? lines.slice(0, 8).map(line => `
                    <li class="rounded-lg border border-slate-800 bg-slate-950 px-3 py-2.5 text-xs leading-6 text-slate-300">${escapeHtml(line).replace(/\*\*(.+?)\*\*/g, '<strong class="text-white">$1</strong>')}</li>
                `).join('')
                : '<li class="rounded-lg border border-slate-800 bg-slate-950 px-3 py-4 text-center text-xs text-slate-400">جارٍ تحليل الأسعار والمواصفات والتقييمات...</li>';

            return `
                <div class="border-b border-slate-800 bg-gradient-to-l from-slate-950 via-slate-900 to-slate-950 px-4 py-5 sm:px-6">
                    <div class="flex items-center justify-between gap-3">
                        <div class="flex items-center gap-3">
                            <div class="flex h-12 w-12 items-center justify-center rounded-full border border-emerald-400/40 bg-emerald-500/10 text-emerald-400 shadow-[0_0_20px_rgba(30, 58, 138,0.28)]">
                                <i class="fa-solid fa-wand-magic-sparkles text-lg"></i>
                            </div>
                            <div>
                                <p class="text-[11px] font-bold text-emerald-400">تحليل مدعوم بالذكاء الاصطناعي</p>
                                <h3 class="mt-0.5 text-base font-black text-white sm:text-lg">مقارنة Gemini الذكية</h3>
                            </div>
                        </div>
                        <span class="${isLoading ? 'animate-pulse' : ''} rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 text-[10px] font-black text-emerald-300">
                            ${isLoading ? 'جاري التحليل' : isFallback ? 'توصية بديلة' : 'تم التحليل'}
                        </span>
                    </div>
                </div>

                <div class="p-4 sm:p-6">
                    <div class="grid grid-cols-1 gap-3 md:grid-cols-3">
                        <section class="rounded-xl border border-slate-800 bg-slate-950 p-4">
                            <h4 class="mb-3 flex items-center gap-2 text-sm font-black text-emerald-400">
                                <i class="fa-solid fa-tags"></i> السعر والمخزون
                            </h4>
                            <div class="space-y-2">
                                ${items.map(item => `
                                    <div class="flex items-center justify-between gap-2 rounded-lg border border-slate-800 bg-slate-900 px-3 py-2 text-xs">
                                        <span class="max-w-[55%] truncate font-bold text-slate-200">${escapeHtml(item.name)}</span>
                                        <span class="text-left">
                                            <strong class="block text-emerald-400" data-price-egp="${getEffectiveProductPrice(item)}">${formatMoney(getEffectiveProductPrice(item))}</strong>
                                            <small class="${item.stock > 0 ? 'text-emerald-400' : 'text-rose-400'}">${item.stock > 0 ? 'متوفر' : 'غير متوفر'}</small>
                                        </span>
                                    </div>
                                `).join('')}
                            </div>
                        </section>

                        <section class="rounded-xl border border-slate-800 bg-slate-950 p-4">
                            <h4 class="mb-3 flex items-center gap-2 text-sm font-black text-emerald-400">
                                <i class="fa-solid fa-chart-line"></i> الأداء والتقييم
                            </h4>
                            <div class="space-y-2">
                                ${items.map(item => `
                                    <div class="rounded-lg border border-slate-800 bg-slate-900 px-3 py-2.5">
                                        <p class="mb-2 truncate text-xs font-bold text-slate-200">${escapeHtml(item.name)}</p>
                                        <div class="flex justify-between text-xs">
                                            <span class="text-slate-400">الأداء</span>
                                            <strong class="text-emerald-400">${Number(item.score || 0)}/100</strong>
                                        </div>
                                        <div class="mt-2 flex justify-between text-xs">
                                            <span class="text-slate-400">التقييم</span>
                                            <strong class="text-emerald-400"><i class="fa-solid fa-star ml-1"></i>${getProductRatingSummary(item).rating}</strong>
                                        </div>
                                    </div>
                                `).join('')}
                            </div>
                        </section>

                        <section class="rounded-xl border border-slate-800 bg-slate-950 p-4">
                            <h4 class="mb-3 flex items-center gap-2 text-sm font-black text-emerald-400">
                                <i class="fa-solid fa-microchip"></i> المواصفات
                            </h4>
                            <ul class="space-y-2">${responseDetails}</ul>
                        </section>
                    </div>

                    <section class="mt-4">
                        <h4 class="mb-3 text-sm font-black text-white">
                            <i class="fa-solid fa-users-viewfinder ml-2 text-emerald-400"></i> لمن يناسب كل منتج؟
                        </h4>
                        <div class="grid grid-cols-1 gap-3 sm:grid-cols-2">${suitabilityCards}</div>
                    </section>

                    <section class="mt-4 rounded-xl border-2 border-emerald-500/80 bg-gradient-to-l from-emerald-500/10 via-slate-950 to-slate-950 p-4 shadow-[0_0_24px_rgba(30, 58, 138,0.12)]">
                        <div class="mb-2 flex items-center gap-2">
                            <span class="rounded-md bg-emerald-500 px-2.5 py-1 text-[10px] font-black text-slate-950">توصية متجر صقر العرب</span>
                        </div>
                        <p class="text-sm font-bold leading-7 text-slate-100">${escapeHtml(String(recommendation)).replace(/\*\*(.+?)\*\*/g, '<strong class="text-emerald-400">$1</strong>')}</p>
                    </section>
                </div>
            `;
        }

        async function analyzeCompareItems(items, requestId) {
            const productsDescription = items.map((item, index) => ({
                product: index + 1,
                name: item.name,
                brand: item.brand,
                category: item.category,
                priceEGP: getEffectiveProductPrice(item),
                rating: getProductRatingSummary(item).rating,
                performanceScore: item.score,
                stock: item.stock,
                specifications: item.specs
            }));
            const prompt = `أنت مستشار شراء لمتجر إلكترونيات. قارن المنتجات التالية اعتماداً حصراً على البيانات المتاحة، ولا تفترض مواصفات غير مذكورة. وضح الفروق المهمة، ولمن يناسب كل منتج، ثم قدم توصية نهائية مع مراعاة السعر والتقييم ومؤشر الأداء والمخزون. أجب بالعربية وباختصار.\n${JSON.stringify(productsDescription)}`;

            try {
                const advice = await requestGeminiText(prompt);
                if (requestId !== compareAnalysisRequestId) return;
                const recBox = document.getElementById('aiRecommendationBox');
                if (recBox) {
                    const bestFallback = items.reduce((best, item) => {
                        const itemRatio = Number(item.score || 0) / Math.max(1, getEffectiveProductPrice(item));
                        const bestRatio = Number(best.score || 0) / Math.max(1, getEffectiveProductPrice(best));
                        return itemRatio > bestRatio ? item : best;
                    }, items[0]);
                    recBox.className = 'mb-4 overflow-hidden rounded-xl border border-slate-800 bg-slate-900 shadow-[0_0_28px_rgba(30, 58, 138,0.08)]';
                    recBox.innerHTML = renderGeminiComparisonHtml(advice, items, bestFallback, false);
                }
            } catch (error) {
                if (error?.status === 429) console.warn('Gemini comparison quota/rate limit reached:', error.message);
                else console.error('Gemini Compare Error:', error);
                if (requestId !== compareAnalysisRequestId) return;
                const recBox = document.getElementById('aiRecommendationBox');
                if (recBox) {
                    const serviceUnconfigured = error?.status === 503 &&
                        /غير مهيأة/.test(String(error.message || ''));
                    let fallbackMessage = "تعذر تحليل المنتجات حالياً. يمكنك الاعتماد على جدول المقارنة والاختيار الأولي أعلاه.";
                    if (serviceUnconfigured) {
                        fallbackMessage = "خدمة التحليل بالذكاء الاصطناعي غير مهيأة على الخادم. جدول المقارنة والتوصية الأولية متاحان.";
                    } else if (error?.code === 'GEMINI_QUOTA_EXCEEDED') {
                        fallbackMessage = "بلغت خدمة Gemini حد الاستخدام الحالي. راجع الحصة والفوترة في إعدادات Google AI، وجدول المقارنة والتوصية الأولية متاحان.";
                    } else if (error?.code === 'AI_RATE_LIMITED') {
                        fallbackMessage = "تم إرسال طلبات ذكاء اصطناعي كثيرة خلال وقت قصير. انتظر قليلاً ثم أعد المحاولة؛ جدول المقارنة متاح.";
                    } else if ([429, 500, 502, 503, 504].includes(error?.status)) {
                        fallbackMessage = "خدمة التحليل مزدحمة مؤقتاً. يمكنك الاعتماد على جدول المقارنة والاختيار الأولي أعلاه.";
                    }
                    const bestFallback = items.reduce((best, item) => {
                        const itemRatio = Number(item.score || 0) / Math.max(1, getEffectiveProductPrice(item));
                        const bestRatio = Number(best.score || 0) / Math.max(1, getEffectiveProductPrice(best));
                        return itemRatio > bestRatio ? item : best;
                    }, items[0]);
                    recBox.className = 'mb-4 overflow-hidden rounded-xl border border-slate-800 bg-slate-900 shadow-[0_0_28px_rgba(30, 58, 138,0.08)]';
                    recBox.innerHTML = renderGeminiComparisonHtml(fallbackMessage, items, bestFallback, false, true);
                }
            }
        }

        function closeCompareModal() {
            document.getElementById('compareModal').classList.add('hidden');
            document.body.style.overflow = '';
        }

        // فتح اختبار المنتجات وإعادة ضبط النموذج لبدء ترشيح جديد.
        function openProductQuiz() {
            const modal = document.getElementById('productQuizModal');
            const form = document.getElementById('productQuizForm');
            const results = document.getElementById('productQuizResults');
            if (!modal || !form || !results) {
                showToast('تعذر فتح اختبار اختيار المنتجات.', 'error');
                return;
            }
            form.reset();
            results.innerHTML = '';
            results.classList.add('hidden');
            modal.classList.remove('hidden');
        }

        // إغلاق الاختبار دون التأثير على الكوبون الذي تم إنشاؤه.
        function closeProductQuiz() {
            document.getElementById('productQuizModal')?.classList.add('hidden');
        }

        // تصفية المنتجات بحسب تفضيلات العميل وترتيبها ثم إنشاء مكافأة خصم قابلة للاستخدام.
        function submitProductQuiz() {
            try {
                const category = document.getElementById('quizCategory').value;
                const budget = Number(document.getElementById('quizBudget').value);
                const priority = document.getElementById('quizPriority').value;
                if ((category !== 'all' && !productCategories.includes(category)) ||
                    !Number.isFinite(budget) || budget <= 0 ||
                    !['value', 'rating', 'performance'].includes(priority)) {
                    showToast('تحقق من إجابات الاختبار ثم حاول مرة أخرى.', 'error');
                    return;
                }

                const recommendations = productsData.filter(product =>
                    (category === 'all' || product.category === category) &&
                    getEffectiveProductPrice(product) <= budget && product.stock > 0
                );
                const ratingFor = product => getProductRatingSummary(product).numericRating || 0;
                if (priority === 'rating') recommendations.sort((a, b) => ratingFor(b) - ratingFor(a) || getEffectiveProductPrice(a) - getEffectiveProductPrice(b));
                else if (priority === 'performance') recommendations.sort((a, b) => b.score - a.score || ratingFor(b) - ratingFor(a));
                else recommendations.sort((a, b) => (getEffectiveProductPrice(a) / Math.max(ratingFor(a), 1)) - (getEffectiveProductPrice(b) / Math.max(ratingFor(b), 1)));

                let couponCode = '';
                try {
                    const savedCoupons = JSON.parse(localStorage.getItem(quizCouponStorageKey) || '{}');
                    if (!savedCoupons || typeof savedCoupons !== 'object' || Array.isArray(savedCoupons)) {
                        throw new Error('Invalid quiz coupon storage');
                    }
                    do {
                        couponCode = `QUIZ-${Math.random().toString(36).slice(2, 8).toUpperCase()}`;
                    } while (savedCoupons[couponCode]);
                    savedCoupons[couponCode] = { type: 'percentage', value: 10 };
                    localStorage.setItem(quizCouponStorageKey, JSON.stringify(savedCoupons));
                    activePromoCoupons[couponCode] = { type: 'percentage', value: 10 };
                } catch (error) {
                    couponCode = '';
                    showToast('ظهرت اقتراحاتك، لكن تعذر حفظ كوبون المكافأة محلياً.', 'error');
                }

                const cards = recommendations.slice(0, 3).map(product => `
                    <article class="overflow-hidden rounded-lg border border-gray-200 bg-white shadow-sm">
                        <img src="${escapeHtml(product.img)}" alt="${escapeHtml(product.name)}" loading="lazy" class="h-28 w-full object-contain bg-gray-50 p-2">
                        <div class="p-3">
                            <h3 class="line-clamp-2 min-h-9 text-xs font-black text-amazon-navy">${escapeHtml(product.name)}</h3>
                            ${renderProductPrice(product, 'mt-1 text-xs')}
                            <p class="my-1 text-[10px] text-gray-500">التقييم ${escapeHtml(String(ratingFor(product)))} / 5</p>
                            <button type="button" onclick="closeProductQuiz(); openProductModal(${product.id})" class="mt-2 w-full rounded bg-amazon-navy px-2 py-2 text-[10px] font-bold text-white hover:bg-amazon-lightNavy">عرض التفاصيل</button>
                        </div>
                    </article>
                `).join('');
                const results = document.getElementById('productQuizResults');
                results.innerHTML = `
                    <div class="mb-3 flex flex-wrap items-center justify-between gap-2">
                        <h3 class="text-sm font-black text-amazon-navy">اقتراحات تناسب اختياراتك</h3>
                        <span class="rounded-full bg-green-100 px-2.5 py-1 text-[10px] font-bold text-green-800">${recommendations.length} منتج مناسب</span>
                    </div>
                    ${cards ? `<div class="grid grid-cols-1 gap-3 sm:grid-cols-3">${cards}</div>` : '<p class="rounded-lg bg-emerald-50 p-3 text-xs text-emerald-800">لم نجد منتجاً متوفراً ضمن هذه الميزانية. جرّب رفع الحد الأقصى أو اختيار قسم آخر.</p>'}
                    ${couponCode ? `<div class="mt-4 rounded-lg border border-amazon-orange/40 bg-emerald-50 p-3">
                        <p class="text-xs font-bold text-amazon-navy">مكافأتك: خصم 10٪ على طلبك القادم</p>
                        <div class="mt-2 flex flex-wrap items-center gap-2">
                            <code class="rounded border border-dashed border-amazon-orange bg-white px-3 py-2 text-sm font-black tracking-wider text-amazon-navy">${couponCode}</code>
                            <button type="button" onclick="copyQuizCoupon('${couponCode}')" class="rounded bg-white px-3 py-2 text-[10px] font-bold text-amazon-navy ring-1 ring-gray-300 hover:bg-gray-50">نسخ الكود</button>
                            <button type="button" onclick="applyQuizCoupon('${couponCode}')" class="rounded bg-amazon-orange px-3 py-2 text-[10px] font-black text-amazon-navy hover:bg-amazon-orangeHover">تطبيق على السلة</button>
                        </div>
                        <p class="mt-2 text-[10px] text-gray-600">أضف المنتجات إلى السلة وسجّل الدخول لاستخدام الكود عند الدفع.</p>
                    </div>` : ''}
                `;
                results.classList.remove('hidden');
                results.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
                if (couponCode) showToast('تم إنشاء اقتراحاتك وكوبون خصم 10٪.');
            } catch (error) {
                showToast('تعذر إكمال اختبار المنتجات. حاول مرة أخرى.', 'error');
            }
        }

        // نسخ كود المكافأة إلى الحافظة مع تنبيه واضح عند منع المتصفح لذلك.
        async function copyQuizCoupon(code) {
            try {
                if (!/^QUIZ-[A-Z0-9]{6}$/.test(code) || !activePromoCoupons[code]) {
                    showToast('كود المكافأة غير صالح.', 'error');
                    return;
                }
                if (!navigator.clipboard?.writeText) throw new Error('Clipboard API unavailable');
                await navigator.clipboard.writeText(code);
                showToast('تم نسخ كود الخصم.');
            } catch (error) {
                showToast('تعذر النسخ تلقائياً؛ يمكنك تحديد الكود ونسخه يدوياً.', 'info');
            }
        }

        // تطبيق كوبون الاختبار على حساب العميل الحالي عند وجود سلة قابلة للخصم.
        function applyQuizCoupon(code) {
            if (!/^QUIZ-[A-Z0-9]{6}$/.test(code) || !activePromoCoupons[code]) {
                showToast('كود المكافأة غير صالح أو غير محفوظ.', 'error');
                return;
            }
            if (!activeUser) {
                showToast('سجّل الدخول أولاً، ثم أدخل الكود في قسم الخصومات.', 'info');
                navigateTo('crm');
                return;
            }
            if (!cart.length) {
                showToast('أضف المنتجات إلى السلة أولاً؛ سيبقى كودك محفوظاً.', 'info');
                return;
            }
            try {
                if (!saveStoreData({ profile: { appliedCouponCode: code } })) {
                    showToast('تعذر حفظ الكوبون في حسابك.', 'error');
                    return;
                }
                appliedCouponCode = code;
                const input = document.getElementById('couponCodeInput');
                const button = document.getElementById('applyCouponButton');
                const status = document.getElementById('couponStatus');
                if (input) input.value = code;
                if (button) button.textContent = 'إزالة';
                if (status) {
                    status.textContent = `تم تطبيق ${code}: خصم ${formatMoney(getCouponDiscount())}.`;
                    status.className = 'min-h-4 text-[10px] text-green-700';
                }
                updateCartUI();
                updateCheckoutTotals();
                closeProductQuiz();
                showToast('تم تطبيق خصم الاختبار على سلتك.');
            } catch (error) {
                showToast('تعذر تطبيق كوبون الاختبار. حاول مرة أخرى.', 'error');
            }
        }

  // ==========================================
// كود ربط الشات بوت بـ Gemini AI الحقيقي
// ==========================================

// تحميل وضع المحادثة المفضل وعرض سجل العميل أو سجل الزائر الحالي.
function loadSupportChatSettings() {
    try {
        const savedMode = localStorage.getItem(supportChatModeStorageKey);
        supportChatMode = savedMode === 'human' ? 'human' : 'ai';
        updateSupportChatModeUI();
        renderSupportChatHistory();
    } catch (error) {
        supportChatMode = 'ai';
        updateSupportChatModeUI();
        renderSupportChatHistory();
        showToast('تعذر استعادة إعدادات المحادثة؛ تم استخدام وضع المساعد الذكي.', 'error');
    }
}

// اختيار مفتاح مستقل لسجل المحادثة حتى لا تختلط محادثات العملاء.
function getSupportChatHistoryKey() {
    return activeUserId || 'guest';
}

// قراءة السجل المحلي والتحقق من بنيته قبل عرضه في نافذة المحادثة.
function readSupportChatHistory() {
    try {
        const saved = JSON.parse(localStorage.getItem(supportChatHistoryStorageKey) || '{}');
        if (!saved || typeof saved !== 'object' || Array.isArray(saved)) throw new Error('Invalid chat history');
        const messages = saved[getSupportChatHistoryKey()];
        return Array.isArray(messages)
            ? messages.filter(message => message && ['user', 'assistant'].includes(message.role) &&
                typeof message.text === 'string' && typeof message.timestamp === 'string').slice(-80)
            : [];
    } catch (error) {
        showToast('تعذر قراءة سجل المحادثة المحفوظ.', 'error');
        return [];
    }
}

const STORE_OWNER_PUBLIC_BIO = {
    name: 'مؤمن هلال محمود (عبدالمؤمن هلال محمود يس)',
    role: 'مؤسس ومطوّر متجر صقر العرب للإلكترونيات، وطالب في الفرقة الرابعة بشعبة نظم معلومات الأعمال بالمعهد العالي لنظم التجارة الإلكترونية بسوهاج.',
    focus: 'تطوير الويب والأنظمة والبرمجة ونظم المعلومات.'
};

function getStoreOwnerReply(message) {
    const normalized = String(message).toLocaleLowerCase('ar')
        .replace(/[\u064B-\u065F\u0670]/g, '')
        .replace(/[أإآ]/g, 'ا');
    const asksAboutRole = /صاحب|مالك|مؤسس|مطور|تطوير|مصمم|صمم|مبرمج|برمج|عامل|عمل|انشأ|منشئ|صانع|صنع/.test(normalized);
    const mentionsStore = /متجر|موقع|ويب|صقر العرب|مؤمن|الكترونيات/.test(normalized);
    if (!asksAboutRole || !mentionsStore) return null;
    return `يسعدني تعريفك بمؤسس ومطوّر متجر صقر العرب:\nالاسم: ${STORE_OWNER_PUBLIC_BIO.name}\nالصفة: ${STORE_OWNER_PUBLIC_BIO.role}\nمجالات التركيز: ${STORE_OWNER_PUBLIC_BIO.focus}`;
}

function formatSupportChatText(role, text) {
    if (role !== 'assistant') return String(text);
    return String(text)
        .replace(/\*\*(.*?)\*\*/gs, '$1')
        .replace(/__(.*?)__/gs, '$1')
        .replace(/(^|\s)\*([^*\n]+)\*(?=\s|$)/g, '$1$2')
        .replace(/(^|\s)_([^_\n]+)_(?=\s|$)/g, '$1$2')
        .replace(/(^|\n)\s*[*+-]\s+/g, '$1• ')
        .replace(/(^|\n)\s*#{1,6}\s+/g, '$1')
        .replace(/`([^`\n]+)`/g, '$1');
}

// إضافة فقاعة آمنة باستخدام النص كنص عادي لمنع تفسير رسائل المستخدم كتعليمات HTML.
function appendSupportChatMessage(role, text, { persist = true, mode = supportChatMode } = {}) {
    const container = document.getElementById('chatMessages');
    if (!container) return;
    const message = {
        role,
        text: formatSupportChatText(role, text),
        mode: mode === 'human' ? 'human' : 'ai',
        timestamp: new Date().toISOString()
    };
    const bubble = document.createElement('div');
    bubble.className = role === 'user'
        ? 'ml-auto max-w-[85%] rounded-lg bg-amazon-orange p-2.5 font-semibold text-amazon-navy shadow-sm'
        : 'mr-auto max-w-[85%] rounded-lg bg-amazon-navy p-2.5 text-white shadow-sm';
    bubble.textContent = message.text;
    container.appendChild(bubble);
    container.scrollTop = container.scrollHeight;
    if (!persist) return;
    try {
        const saved = JSON.parse(localStorage.getItem(supportChatHistoryStorageKey) || '{}');
        if (!saved || typeof saved !== 'object' || Array.isArray(saved)) throw new Error('Invalid chat history');
        const key = getSupportChatHistoryKey();
        saved[key] = [...(Array.isArray(saved[key]) ? saved[key] : []), message].slice(-80);
        localStorage.setItem(supportChatHistoryStorageKey, JSON.stringify(saved));
    } catch (error) {
        showToast('ظهرت الرسالة، لكن تعذر حفظها في سجل المحادثة.', 'error');
    }
}

// إعادة إنشاء سجل المحادثة الخاص بالمستخدم النشط دون فقد الرسائل السابقة.
function renderSupportChatHistory() {
    const container = document.getElementById('chatMessages');
    if (!container) return;
    container.replaceChildren();
    const history = readSupportChatHistory();
    if (!history.length) {
        const greeting = activeUser
            ? `مرحباً ${activeUser.name}، كيف يمكننا مساعدتك في المنتجات أو الطلبات؟`
            : 'مرحباً بك في صقر العرب. اسألنا عن المنتجات أو اختر وضع الموظف للمساعدة في الطلبات والمرتجعات.';
        appendSupportChatMessage('assistant', greeting, { persist: false });
        return;
    }
    history.forEach(message => appendSupportChatMessage(message.role, message.text, { persist: false, mode: message.mode }));
}

// تحديث خيار المساعد الذكي أو الموظف الافتراضي ومؤشر النمط النشط.
function updateSupportChatModeUI() {
    const aiButton = document.getElementById('chatModeAiButton');
    const humanButton = document.getElementById('chatModeHumanButton');
    const title = document.getElementById('chatHeaderTitle');
    const input = document.getElementById('chatInput');
    if (!aiButton || !humanButton || !title || !input) return;
    aiButton.setAttribute('aria-pressed', String(supportChatMode === 'ai'));
    humanButton.setAttribute('aria-pressed', String(supportChatMode === 'human'));
    aiButton.className = `rounded px-2 py-1.5 text-[10px] font-bold ${supportChatMode === 'ai' ? 'bg-amazon-orange text-amazon-navy' : 'text-white hover:bg-white/10'}`;
    humanButton.className = `rounded px-2 py-1.5 text-[10px] font-bold ${supportChatMode === 'human' ? 'bg-amazon-orange text-amazon-navy' : 'text-white hover:bg-white/10'}`;
    title.textContent = supportChatMode === 'human' ? 'موظف خدمة العملاء ' : 'مساعد متجر صقر العرب الذكي';
    input.placeholder = supportChatMode === 'human' ? 'اسأل الموظف عن طلبك أو الإرجاع...' : 'اسأل عن منتج أو خدمة...';
}

// حفظ اختيار نمط المحادثة وتحديث واجهة الموظف أو المساعد.
function setSupportChatMode(mode) {
    if (!['ai', 'human'].includes(mode)) {
        showToast('وضع المحادثة غير مدعوم.', 'error');
        return;
    }
    supportChatMode = mode;
    updateSupportChatModeUI();
    try {
        localStorage.setItem(supportChatModeStorageKey, supportChatMode);
    } catch (error) {
        showToast('تم تغيير الوضع مؤقتاً، لكن تعذر حفظه في المتصفح.', 'error');
    }
    appendSupportChatMessage('assistant',
        mode === 'human'
            ? 'أهلاً بك، أنا موظف خدمة العملاء الافتراضي. يمكنني مساعدتك بمحاكاة الدعم بخصوص الطلبات والمرتجعات والتوصيل.'
            : 'عدت إلى المساعد الذكي. يمكنني مساعدتك في البحث عن المنتجات ومعلومات المتجر.',
        { mode, persist: true });
}

// تكوين رد محاكاة مخصص اعتماداً على سؤال العميل وطلباته المسجلة محلياً.
function getSimulatedAgentReply(message) {
    const text = message.toLocaleLowerCase();
    const orders = activeUser?.orders || [];
    const latestOrder = orders[0];
    if (/إرجاع|ارجاع|استرجاع|مرتجع|استرداد|refund|return/.test(text)) {
        if (!activeUser) return 'يسعدني مساعدتك في الإرجاع. سجّل الدخول إلى حسابك أولاً لعرض طلباتك، ثم يمكنك إرسال طلب الإرجاع من لوحة CRM.';
        if (!orders.length) return 'لا يظهر لدي طلب مسجل على حسابك حتى الآن. إذا كان الطلب بحساب آخر، بدّل المستخدم من لوحة CRM ثم تواصل معنا مجدداً.';
        return `أرى طلبك الأخير رقم ${latestOrder.id}. يمكنك تقديم طلب إرجاع من لوحة CRM ضمن سجل الطلبات؛ سيظهر الطلب للإدارة لمراجعته، ولا يتم تنفيذ استرداد مالي حقيقي في هذه المحاكاة.`;
    }
    if (/طلب|تتبع|شحن|توصيل|order|track|delivery/.test(text)) {
        if (!activeUser) return 'أستطيع مساعدتك في متابعة الطلب. سجّل الدخول من لوحة CRM لعرض حالة الطلبات المرتبطة بحسابك.';
        if (!latestOrder) return 'لا توجد طلبات محفوظة لحسابك حالياً. يمكنك متابعة أي طلب جديد من لوحة CRM بعد إتمامه.';
        return `وجدت طلبك الأخير رقم ${latestOrder.id} بإجمالي ${formatMoney(latestOrder.total)}. افتح لوحة CRM ثم سجل الطلبات لمشاهدة حالة التوصيل ومراحل التتبع.`;
    }
    if (/دفع|كوبون|خصم|تقسيط|payment|coupon|installment/.test(text)) {
        return 'يمكنك استخدام أكواد الخصم من قسم السلة، كما تظهر خيارات الدفع والتقسيط المتاحة أثناء إتمام الطلب. أخبرني إن كنت تحتاج مساعدة في خطوة محددة.';
    }
    return 'شكراً لتواصلك. أنا موظف افتراضي للمحاكاة، ويمكنني المساعدة في الطلبات والمرتجعات والتوصيل وطرق الدفع. اكتب رقم الطلب أو تفاصيل استفسارك لأرشدك بشكل أفضل.';
}

function openAiChat() {
    const win = document.getElementById('aiChatWindow');
    if (!win) return;
    win.classList.remove('hidden');
    renderSupportChatHistory();
    document.getElementById('chatInput')?.focus();
}

// إظهار وإخفاء نافذة المحادثة وتحديث سجل الحساب النشط عند فتحها.
function toggleAiChat() {
    const win = document.getElementById('aiChatWindow');
    if (!win) return;
    if (win.classList.contains('hidden')) {
        openAiChat();
        return;
    }
    win.classList.add('hidden');
}
// دالة عداد الصفقات الخاطفة (Flash Deals Timer)
function startDealTimer() {
    if (flashSaleTimer) clearInterval(flashSaleTimer);
    const update = () => {
        try {
            if (!flashSaleState.expired && flashSaleState.endsAt <= Date.now()) {
                expireFlashSale();
                clearInterval(flashSaleTimer);
                flashSaleTimer = null;
                return;
            }
            updateFlashSaleDisplay();
        } catch (error) {
            clearInterval(flashSaleTimer);
            flashSaleTimer = null;
            showToast('توقف تحديث مؤقت العرض بسبب خطأ غير متوقع.', 'error');
        }
    };
    update();
    if (!flashSaleState.expired) flashSaleTimer = setInterval(update, 1000);
}

// جمع مشتريات حقيقية حديثة من سجلات الطلبات المحلية لجميع الحسابات على هذا المتصفح.
function getRecentLocalPurchases() {
    try {
        const saved = JSON.parse(localStorage.getItem(loyaltyStorageKey) || '{}');
        if (!saved || typeof saved !== 'object' || !saved.users || typeof saved.users !== 'object') return [];
        const cutoff = Date.now() - 30 * 24 * 60 * 60 * 1000;
        const purchases = [];
        Object.values(saved.users).forEach(user => {
            if (!user || !Array.isArray(user.orders)) return;
            user.orders.forEach(order => {
                const timestamp = Date.parse(order.timestamp || `${order.date || ''}T00:00:00`);
                if (!Number.isFinite(timestamp) || timestamp < cutoff || timestamp > Date.now() + 60_000 ||
                    order.returnRequest?.status === 'approved' ||
                    !Array.isArray(order.lineItems)) return;
                order.lineItems.forEach(item => {
                    if (!item || typeof item.name !== 'string' || !item.name.trim() ||
                        !Number.isInteger(item.quantity) || item.quantity < 1) return;
                    const customer = String(order.customerName || user.name || '').trim().split(/\s+/)[0];
                    purchases.push({
                        orderId: String(order.id || ''),
                        purchaseKey: `${String(order.id || '')}:${item.productId || item.name}`,
                        customer: customer || 'أحد عملائنا',
                        productName: item.name.trim(),
                        timestamp
                    });
                });
            });
        });
        return purchases.sort((first, second) => second.timestamp - first.timestamp);
    } catch (error) {
        showToast('تعذر قراءة سجل المشتريات لإشعارات النشاط.', 'error');
        return [];
    }
}

// صياغة زمن تقريبي موحد لعرض وقت الشراء المسجل محلياً.
function formatPurchaseAge(timestamp) {
    const minutes = Math.max(0, Math.floor((Date.now() - timestamp) / 60_000));
    if (minutes < 1) return 'الآن';
    if (minutes === 1) return 'منذ دقيقة واحدة';
    if (minutes === 2) return 'منذ دقيقتين';
    if (minutes < 60) return `منذ ${minutes} دقائق`;
    const hours = Math.floor(minutes / 60);
    if (hours === 1) return 'منذ ساعة واحدة';
    if (hours === 2) return 'منذ ساعتين';
    if (hours < 24) return `منذ ${hours} ساعات`;
    return `منذ ${Math.floor(hours / 24)} يوم`;
}

// إنشاء إشعار نشاط اجتماعي من سجل شراء حقيقي دون اختلاق عملاء أو طلبات.
function showSocialProofNotification() {
    try {
        const purchases = getRecentLocalPurchases();
        if (!purchases.length) return false;
        const alternatives = purchases.filter(purchase => purchase.purchaseKey !== lastSocialProofPurchaseKey);
        const candidates = alternatives.length ? alternatives : purchases;
        const purchase = candidates[Math.floor(Math.random() * candidates.length)];
        lastSocialProofPurchaseKey = purchase.purchaseKey;

        const container = document.getElementById('toastContainer');
        if (!container) throw new Error('Social notification container is unavailable');
        const toast = document.createElement('article');
        toast.className = 'animate-toast flex items-start gap-3 rounded-lg border-r-4 border-amazon-orange bg-amazon-navy p-3 text-xs text-white shadow-xl';
        toast.setAttribute('role', 'status');
        const icon = document.createElement('i');
        icon.className = 'fa-solid fa-bag-shopping mt-0.5 text-amazon-yellow';
        icon.setAttribute('aria-hidden', 'true');
        const content = document.createElement('div');
        content.className = 'min-w-0 flex-1';
        const message = document.createElement('p');
        message.className = 'font-bold leading-5';
        message.textContent = `اشترى ${purchase.customer} ${purchase.productName}`;
        const time = document.createElement('time');
        time.className = 'mt-1 block text-[10px] text-gray-300';
        time.dateTime = new Date(purchase.timestamp).toISOString();
        time.textContent = formatPurchaseAge(purchase.timestamp);
        content.append(message, time);
        const close = document.createElement('button');
        close.type = 'button';
        close.className = 'rounded p-1 text-white/80 hover:bg-white/10 hover:text-white';
        close.setAttribute('aria-label', 'إغلاق إشعار المشتريات');
        close.innerHTML = '<i class="fa-solid fa-xmark" aria-hidden="true"></i>';
        close.addEventListener('click', () => dismissToast(toast));
        toast.append(icon, content, close);
        container.appendChild(toast);
        toast.dismissTimer = setTimeout(() => dismissToast(toast), 6500);
        return true;
    } catch (error) {
        showToast('تعذر عرض إشعار المشتريات الأخير.', 'error');
        return false;
    }
}

// جدولة إشعارات المشتريات بفاصل عشوائي من 15 إلى 30 ثانية.
function startSocialProofNotifications() {
    if (socialProofTimer) clearTimeout(socialProofTimer);
    const scheduleNext = () => {
        const delay = 15_000 + Math.floor(Math.random() * 15_001);
        socialProofTimer = setTimeout(() => {
            if (document.visibilityState !== 'hidden') showSocialProofNotification();
            scheduleNext();
        }, delay);
    };
    scheduleNext();
}
async function requestGeminiText(prompt) {
    const response = await fetch('/api/ai/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({ prompt }),
        cache: 'no-store'
    });
    const result = await response.json().catch(() => null);
    if (!response.ok) {
        const error = Object.assign(
            new Error(getApiErrorMessage(result, `AI request failed (${response.status})`)),
            { status: response.status, code: result?.code }
        );
        const retryAfterSeconds = Number(result?.retryAfterSeconds || response.headers.get('Retry-After'));
        if (Number.isFinite(retryAfterSeconds) && retryAfterSeconds > 0) {
            error.retryAfterSeconds = retryAfterSeconds;
        }
        if (response.status === 429) {
            geminiQuotaCooldownUntil = Date.now() +
                Math.max(60, error.retryAfterSeconds || 60) * 1000;
        }
        throw error;
    }

    const text = typeof result?.text === 'string' ? result.text.trim() : '';
    if (!text) throw Object.assign(new Error('لم تُرجع خدمة Gemini نصاً صالحاً.'), { status: 502 });
    return text;
}

function getApiErrorMessage(result, fallback) {
    const error = result?.error;
    if (typeof result?.message === 'string' && result.message.trim()) return result.message.trim();
    if (typeof error === 'string' && error.trim()) return error.trim();
    if (error && typeof error.message === 'string' && error.message.trim()) return error.message.trim();
    return fallback;
}

async function getAIProductRecommendations(cartItems, recentlyViewed) {
    const availableProducts = (window.getStoreCatalogForFirestore?.() || productsData)
        .filter(product => product.stock > 0 && !cartItems.some(item => Number(item.id) === Number(product.id)))
        .slice(0, 30);
    if (!availableProducts.length) return [];

    const budget = cartItems.reduce((sum, item) => sum + Number(item.price || item.unitPrice || 0) * Number(item.quantity || 1), 0);
    const targetCategory = cartItems[0]?.category || recentlyViewed?.[0] || 'all';
    const prompt = `أنت محرك توصية منتجات لمتجر صقر العرب المصري.\n` +
        `السياق: الفئة المستهدفة=${targetCategory}, الميزانية الحالية للسلة=${budget} ج.م, المنتجات في السلة=${JSON.stringify(cartItems)}.` +
        `المنتجات المتاحة=${JSON.stringify(availableProducts.map(product => ({ id: product.id, name: product.name, category: product.category, price: Number(product.price || product.unitPrice || 0) })))}` +
        `أرجع JSON array فقط بدون Markdown وبصيغة [{"productId":رقم,"reason":"سبب عربي مختصر"}]. اختر حتى 4 منتجات مناسبة، ولا تختَر منتجات موجودة في السلة.`;

    const response = await requestGeminiText(prompt);
    const cleaned = response.replace(/^```(?:json)?\s*/i, '').replace(/\s*```$/i, '').trim();
    const parsed = JSON.parse(cleaned);
    if (!Array.isArray(parsed)) return [];
    return parsed.filter(entry => Number(entry.productId) && typeof entry.reason === 'string')
        .map(entry => ({ productId: Number(entry.productId), reason: entry.reason.trim() }))
        .slice(0, 4);
}

function getFallbackAIRecommendations() {
    const cartIds = new Set(cart.map(item => Number(item.id)));
    return (productsData || [])
        .filter(product => product.stock > 0 && !cartIds.has(Number(product.id)))
        .sort((first, second) => {
            const firstRating = getProductRatingSummary(first).numericRating;
            const secondRating = getProductRatingSummary(second).numericRating;
            return secondRating - firstRating || getEffectiveProductPrice(first) - getEffectiveProductPrice(second);
        })
        .slice(0, 4)
        .map(product => ({ productId: Number(product.id), reason: 'اختيار رائج يناسب اهتمامات عملائنا.' }));
}

async function refreshAIRecommendations() {
    const cartItems = cart.map(item => ({ id: item.id, name: item.name, category: item.category, price: getEffectiveProductPrice(item), quantity: item.quantity || 1 }));
    const homepageGrid = document.getElementById('aiRecommendationsGrid');
    const cartGrid = document.getElementById('cartAIRecommendationsGrid');
    const fallback = getFallbackAIRecommendations();
    const fallbackReason = new Map(fallback.map(entry => [entry.productId, entry.reason]));

    const renderAIGrid = (grid, compact = false) => {
        if (!grid) return;
        grid.innerHTML = fallback.map(entry => {
            const product = productsData.find(item => Number(item.id) === entry.productId);
            if (!product) return '';
            return `            <article class="${compact ? 'flex items-center gap-3 rounded-md border border-slate-200 bg-white p-2' : 'rounded-lg border border-slate-200 bg-white p-3'}">
                <button type="button" onclick="openProductModal(${product.id})" class="${compact ? 'h-16 w-16 shrink-0' : 'block w-full text-right'}">
                    <img src="${escapeHtml(product.img)}" alt="${escapeHtml(product.name)}" class="${compact ? 'h-16 w-16 object-contain' : 'mx-auto h-24 max-w-full object-contain'}">
                </button>
                <div class="${compact ? 'min-w-0 flex-1 text-right' : 'mt-2'}">
                    <button type="button" onclick="openProductModal(${product.id})" class="line-clamp-2 text-xs font-black text-slate-900">${escapeHtml(product.name)}</button>
                    <p class="mt-1 text-xs font-black text-emerald-800">${escapeHtml(formatMoney(getEffectiveProductPrice(product)))}</p>
                    <span class="mt-2 block rounded-md border border-emerald-200 bg-emerald-50 px-2 py-1 text-[10px] leading-5 text-emerald-900">${escapeHtml(fallbackReason.get(entry.productId) || 'اقتراح مناسب لك')}</span>
                </div>
            </article>`;
        }).join('');
    };

    renderAIGrid(homepageGrid, false);
    renderAIGrid(cartGrid, true);

    if (!cartItems.length && !lastViewedCategory) return;
    const requestKey = JSON.stringify({
        cart: cartItems.map(item => [item.id, item.quantity]),
        category: lastViewedCategory
    });
    const now = Date.now();
    if (now < geminiQuotaCooldownUntil ||
        (requestKey === lastAIRecommendationRequestKey && now - lastAIRecommendationRequestAt < 60_000)) return;
    if (aiRecommendationsInFlight) return aiRecommendationsInFlight;

    lastAIRecommendationRequestKey = requestKey;
    lastAIRecommendationRequestAt = now;
    const request = (async () => {
        try {
            const recommendations = await getAIProductRecommendations(cartItems, lastViewedCategory ? [lastViewedCategory] : []);
            if (!recommendations.length) return;
            const reasonMap = new Map(recommendations.map(entry => [entry.productId, entry.reason]));
            const render = (grid, compact = false) => {
                if (!grid) return;
                grid.innerHTML = recommendations.map(entry => {
                    const product = productsData.find(item => Number(item.id) === entry.productId);
                    if (!product) return '';
                    return `<article class="${compact ? 'flex items-center gap-3 rounded-md border border-slate-800 bg-slate-900 p-2' : 'rounded-lg border border-slate-800 bg-slate-900 p-3'}">
                        <button type="button" onclick="openProductModal(${product.id})" class="${compact ? 'h-16 w-16 shrink-0' : 'block w-full text-right'}">
                            <img src="${escapeHtml(product.img)}" alt="${escapeHtml(product.name)}" class="${compact ? 'h-16 w-16 object-contain' : 'mx-auto h-24 max-w-full object-contain'}">
                        </button>
                        <div class="${compact ? 'min-w-0 flex-1 text-right' : 'mt-2'}">
                            <button type="button" onclick="openProductModal(${product.id})" class="line-clamp-2 text-xs font-black text-slate-900">${escapeHtml(product.name)}</button>
                            <p class="mt-1 text-xs font-black text-emerald-800">${escapeHtml(formatMoney(getEffectiveProductPrice(product)))}</p>
                            <span class="mt-2 block rounded-md border border-emerald-200 bg-emerald-50 px-2 py-1 text-[10px] leading-5 text-emerald-900"><i class="fa-solid fa-wand-magic-sparkles ml-1"></i>${escapeHtml(reasonMap.get(entry.productId) || '')}</span>
                        </div>
                    </article>`;
                }).join('');
            };
            render(homepageGrid, false);
            render(cartGrid, true);
        } catch (error) {
            if (error.status === 429) {
                geminiQuotaCooldownUntil = Date.now() +
                    Math.max(60, error.retryAfterSeconds || 60) * 1000;
            }
            console.warn('Gemini recommendations unavailable; fallback retained.', error);
        } finally {
            aiRecommendationsInFlight = null;
        }
    })();
    aiRecommendationsInFlight = request;
    return request;
}
window.getAIProductRecommendations = getAIProductRecommendations;
window.refreshAIRecommendations = refreshAIRecommendations;

// إرسال السؤال للمساعد الذكي أو محاكاة موظف خدمة العملاء مع حفظ الرسائل في سجل الحساب.
async function sendChatMessage() {
    const inputField = document.getElementById('chatInput');
    const messagesContainer = document.getElementById('chatMessages');
    const sendButton = document.getElementById('chatSendButton');
    if (!inputField || !messagesContainer || !sendButton) {
        showToast('نافذة المحادثة غير جاهزة حالياً.', 'error');
        return;
    }
    const userMessage = inputField.value.trim();
    if (!userMessage || sendButton.disabled) return;

    const requestMode = supportChatMode;
    inputField.value = '';
    sendButton.disabled = true;
    inputField.disabled = true;
    appendSupportChatMessage('user', userMessage, { mode: requestMode });
    const loading = document.createElement('div');
    loading.className = 'mr-auto max-w-[85%] rounded-lg bg-gray-200 p-2.5 text-gray-700 shadow-sm';
    loading.textContent = requestMode === 'human' ? 'الموظف الافتراضي يراجع استفسارك...' : 'جاري البحث والتفكير...';
    messagesContainer.appendChild(loading);
    messagesContainer.scrollTop = messagesContainer.scrollHeight;

    try {
        let reply = getStoreOwnerReply(userMessage);
        if (!reply && requestMode === 'human') {
            await new Promise(resolve => setTimeout(resolve, 700 + Math.floor(Math.random() * 500)));
            reply = getSimulatedAgentReply(userMessage);
        } else if (!reply) {
            const systemPrompt = `أنت مساعد ذكي ومحترف لمتجر صقر العرب للإلكترونيات. أجب بالعربية بأدب، واعتمد على معلومات المتجر والكتالوج المتاحة فقط، ولا تدّع تنفيذ طلب أو استرداد مالي.
إذا سأل المستخدم عن صاحب المتجر أو مؤسسه أو مطوّره أو من صمّم الموقع، أجب بالمعلومات العامة التالية فقط:
الاسم: ${STORE_OWNER_PUBLIC_BIO.name}
الصفة: ${STORE_OWNER_PUBLIC_BIO.role}
مجالات التركيز: ${STORE_OWNER_PUBLIC_BIO.focus}
لا تكشف أي بيانات شخصية أو خاصة أخرى ولا تخمّنها. اكتب إجاباتك كنص واضح وطبيعي دون Markdown أو علامات تنسيق مثل **النص** أو backticks.`;
            reply = await requestGeminiText(`${systemPrompt}\nالعميل: ${userMessage}`);
        }
        appendSupportChatMessage('assistant', reply, { mode: requestMode });
    } catch (error) {
        const normalizedMessage = userMessage.toLowerCase();
        let reply = '';
        if (error?.status === 429) {
            reply = `خدمة الذكاء الاصطناعي بلغت حد الطلبات المؤقت؛ سأحاول مساعدتك بإجابة أساسية. ${getSimulatedAgentReply(userMessage)}`;
        } else if (error?.status === 503 && /غير مهيأة/.test(String(error.message || ''))) {
            reply = 'المساعد الذكي غير مهيأ حالياً على الخادم. يمكنك استخدام وضع الموظف الافتراضي للرد الفوري، أو تصفح المنتجات والأقسام.';
        } else if ([429, 500, 502, 503, 504].includes(error?.status)) {
            reply = normalizedMessage.includes('شحن')
                ? 'الخدمة الذكية مزدحمة حالياً. يمكنكم متابعة الطلب عبر صفحة تتبع الطلبات، وشحننا عادةً خلال 2–5 أيام عمل.'
                : normalizedMessage.includes('إرجاع') || normalizedMessage.includes('استرجاع')
                    ? 'الخدمة الذكية مزدحمة حالياً. لطلب الإرجاع، افتح صفحة حسابي واختر الطلب ثم قدم طلب الإرجاع.'
                    : 'الخدمة الذكية مزدحمة مؤقتاً، لكن يمكنك تصفح الأقسام والمنتجات أو استخدام وضع الموظف الافتراضي للرد الفوري.';
        } else {
            reply = 'تعذر إرسال الاستفسار حالياً. حاول مرة أخرى أو استخدم وضع الموظف الافتراضي.';
        }
        appendSupportChatMessage('assistant', reply, { mode: requestMode });
        if (requestMode === 'ai') {
            if (error?.status === 429) console.warn('Gemini chat quota/rate limit reached:', error.message);
            else console.error('Gemini chat request failed:', error);
        }
    } finally {
        loading.remove();
        sendButton.disabled = false;
        inputField.disabled = false;
        inputField.focus();
        messagesContainer.scrollTop = messagesContainer.scrollHeight;
    }
}
// دالة مساعدة لتأمين النصوص وحمايتها
function escapeHtml(text) {
    if (!text) return '';
    return text.toString()
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;")
        .replace(/'/g, "&#039;");
}
