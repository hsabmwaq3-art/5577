// ========================================
// UAE Car Services Website - Main JavaScript
// ========================================

// ========================================
// 1. COMPREHENSIVE UAE DATA STRUCTURE
// ========================================

const UAEData = {
    dubai: {
        name: 'دبي',
        nameEn: 'Dubai',
        icon: '🏙️',
        description: 'خدمات السيارات في دبي - ونش وسطحة متنقلة 24 ساعة',
        areas: [
            'دبي مارينا', 'الخليج التجاري', 'برشا هايتس', 'جميرا', 'النهدة',
            'القرهود', 'البرشاء', 'الورقاء', 'مردف', 'القصيص',
            'المزهر', 'ند الحمر', 'المنخول', 'بر دبي', 'ديرة',
            'شارع الشيخ زايد', 'وسط مدينة دبي', 'الصفا', 'أم سقيم', 'القوز',
            'الجافلية', 'المطار', 'الراشدية', 'الخوانيج', 'محيصنة',
            'ميدان', 'البرشاء الأولى', 'البرشاء الثانية', 'البرشاء الثالثة', 'دبي الجنوب',
            'دبي هيلز', 'دبي وورلد سنترال', 'جبل علي', 'الممزر', 'الصفوح',
            'الثنية', 'الخبيصي', 'الكرامة', 'عود ميثاء', 'الوصل',
            'زعبيل', 'جميرا ليك تاورز', 'الفرجان', 'البحيرات', 'المرابع العربية',
            'واحة دبي للسيليكون', 'دبي لاند', 'مدينة دبي للإنتاج', 'مدينة دبي للاستوديوهات', 'مثلث قرية الجميرا'
        ]
    },
    abudhabi: {
        name: 'أبوظبي',
        nameEn: 'Abu Dhabi',
        icon: '🕌',
        description: 'خدمات السيارات في أبوظبي - ونش وسطحة متنقلة 24 ساعة',
        areas: [
            'المركز التجاري', 'الخالدية', 'الزعفرانة', 'المرور', 'الطريف',
            'المشرف', 'الروضة', 'العاصمة', 'الشاطئ', 'الرحبة',
            'المعرض', 'الباهية', 'بني ياس', 'الشامخة', 'محمد بن زايد',
            'خليفة أ', 'خليفة ب', 'المصفح', 'مصدر', 'الريف',
            'شخبوط', 'السمحة', 'الوثبة', 'الفلاح', 'المارينا',
            'جزيرة الريم', 'جزيرة السعديات', 'جزيرة ياس', 'البطين', 'العين السخنة',
            'المنهل', 'الغربية', 'الاتحاد', 'مدينة محمد بن زايد', 'الحديريات',
            'النادي السياحي', 'كورنيش أبوظبي', 'الزاهية', 'مدينة خليفة', 'المقطع',
            'الشهامة', 'الرحبة الغربية', 'العزيزية', 'الحزيمة', 'البحيرات',
            'الراحة', 'الهيلي', 'الفوعة', 'الباهية الجديدة', 'الوكرة'
        ]
    },
    sharjah: {
        name: 'الشارقة',
        nameEn: 'Sharjah',
        icon: '📚',
        description: 'خدمات السيارات في الشارقة - ونش وسطحة متنقلة 24 ساعة',
        areas: [
            'النهدة', 'الرقة', 'المجاز', 'القاسمية', 'الخان',
            'القصباء', 'الشارقة البحيرات', 'الغبيبة', 'الخالدية', 'السيوح',
            'الرمثاء', 'الطي', 'المنصورة', 'الناصرية', 'الفيصلية',
            'السهل', 'الخبيصي', 'صناعية الشارقة', 'الصناعية', 'مويلح',
            'الممزر', 'الحيرة', 'الفلج', 'ميسلون', 'القادسية',
            'السمنان', 'الشويهين', 'الزهراء', 'المعيريض', 'الرفاعة',
            'أبو شغارة', 'الدراري', 'الرماقية', 'الصجعة', 'النوف',
            'الياش', 'الطليعة', 'الروضة', 'العزرة', 'الصناعية الجديدة',
            'جزيرة الحمرية', 'الحزانة', 'الفيحاء', 'المريجة', 'النخيلات',
            'المنتزه', 'الطويين', 'البحيرات الشرقية', 'الجرف', 'الغافية'
        ]
    },
    ajman: {
        name: 'عجمان',
        nameEn: 'Ajman',
        icon: '🏖️',
        description: 'خدمات السيارات في عجمان - ونش وسطحة متنقلة 24 ساعة',
        areas: [
            'النعيمية', 'الجرف', 'الراشدية', 'المويهات', 'الرميلة',
            'الزهراء', 'الحميدية', 'البستان', 'مشيرف', 'الكورنيش',
            'البطين', 'الروضة', 'الصناعية الجديدة', 'الياسمين', 'الحليو',
            'عجمان الصناعية', 'الروضة الثالثة', 'منطقة الحصن', 'المنامة', 'مصفوت',
            'النخيل', 'العامرة', 'ليواره', 'الخور', 'المويهات الثانية',
            'المويهات الثالثة', 'النعيمية الأولى', 'النعيمية الثانية', 'النعيمية الثالثة', 'الحميد'
        ]
    },
    rak: {
        name: 'رأس الخيمة',
        nameEn: 'Ras Al Khaimah',
        icon: '⛰️',
        description: 'خدمات السيارات في رأس الخيمة - ونش وسطحة متنقلة 24 ساعة',
        areas: [
            'المعمورة', 'النخيل', 'الحمرانية', 'القرم', 'الرمس',
            'دفن الخور', 'شعم', 'خزام', 'الغليلة', 'وادي غليلة',
            'الجزيرة الحمراء', 'المنيعي', 'القوز', 'الجير', 'الحديبة',
            'الظيت', 'الحويلات', 'السيجومي', 'الفلية', 'المعمورة القديمة',
            'النخيل الشرقية', 'النخيل الغربية', 'رأس الخيمة القديمة', 'الصناعية', 'الرمسية',
            'خورخوير', 'القصيدات', 'مسافي', 'صير', 'ضاية',
            'شمل', 'غليلة', 'الجزيرة', 'ميناء رأس الخيمة', 'المنطقة الحرة'
        ]
    },
    fujairah: {
        name: 'الفجيرة',
        nameEn: 'Fujairah',
        icon: '🏔️',
        description: 'خدمات السيارات في الفجيرة - ونش وسطحة متنقلة 24 ساعة',
        areas: [
            'الفجيرة المركزية', 'الفصيل', 'الغرفة', 'الحيل', 'القريا',
            'مربح', 'دبا الفجيرة', 'البدية', 'قدفع', 'السيجي',
            'مسافي', 'الطيبة', 'الحلاة', 'الرويس', 'شرم',
            'وحلة', 'المنامة', 'الكورنيش', 'شكعة', 'أوحلة',
            'الميدان', 'الرويضة', 'وادي الصفد', 'وادي الحيل', 'المضب',
            'زكت', 'الفجيرة الصناعية', 'ميناء الفجيرة', 'الأقة', 'القرية'
        ]
    },
    uaq: {
        name: 'أم القيوين',
        nameEn: 'Umm Al Quwain',
        icon: '🌊',
        description: 'خدمات السيارات في أم القيوين - ونش وسطحة متنقلة 24 ساعة',
        areas: [
            'المركز', 'الراشدية', 'أم القيوين القديمة', 'الريفة', 'فلج المعلا',
            'المدار', 'الدرر', 'الصناعية', 'الدرغم', 'السلامة',
            'الرملة', 'الحميدية', 'حديقة الراشدية', 'الرفيعة', 'حي البيبي',
            'الشارع الجديد', 'منطقة السوق', 'منطقة الميناء', 'الروضة', 'العرادة'
        ]
    }
};

// ========================================
// 2. CAR SERVICES DATA
// ========================================

const services = [
    { ar: 'ونش', en: 'winch', keywords: ['ونش', 'سطحة', 'نقل سيارات', 'سحب سيارات'] },
    { ar: 'سطحة', en: 'flatbed', keywords: ['سطحة متنقلة', 'سطحة 24 ساعة', 'نقل سيارات'] },
    { ar: 'إصلاح سيارات', en: 'repair', keywords: ['إصلاح', 'تصليح', 'ورشة متنقلة'] },
    { ar: 'بنشر متنقل', en: 'tire', keywords: ['بنشر', 'تغيير إطارات', 'إطار'] },
    { ar: 'بطارية', en: 'battery', keywords: ['بطارية', 'شحن بطارية', 'تغيير بطارية'] },
    { ar: 'فتح سيارات', en: 'locksmith', keywords: ['فتح سيارة مقفلة', 'مفاتيح سيارات', 'فتح أبواب'] },
    { ar: 'وقود', en: 'fuel', keywords: ['توصيل وقود', 'بنزين', 'ديزل'] },
    { ar: 'طوارئ', en: 'emergency', keywords: ['طوارئ السيارات', 'خدمة طوارئ', 'نجدة'] },
    { ar: 'صيانة', en: 'maintenance', keywords: ['صيانة دورية', 'فحص سيارات', 'صيانة شاملة'] },
    { ar: 'كهرباء', en: 'electrical', keywords: ['كهرباء سيارات', 'كهربائي متنقل', 'أعطال كهربائية'] }
];

// ========================================
// 3. GENERATE 2000+ PAGES DATA
// ========================================

let allPages = [];
let currentFilter = 'all';
let currentPage = 0;
const pagesPerLoad = 30;

function generateAllPages() {
    allPages = [];
    let pageId = 1;
    
    // Generate pages for each emirate
    for (const [emirateKey, emirateData] of Object.entries(UAEData)) {
        // Main emirate pages for each service
        services.forEach(service => {
            allPages.push({
                id: pageId++,
                emirate: emirateKey,
                emirateName: emirateData.name,
                area: null,
                service: service.ar,
                serviceEn: service.en,
                title: `${service.ar} ${emirateData.name}`,
                description: `خدمة ${service.ar} في ${emirateData.name} - متاح 24 ساعة - اتصل: 0561309910`,
                keywords: [...service.keywords, emirateData.name, emirateData.nameEn],
                url: `${emirateKey}-${service.en}.html`
            });
        });
        
        // Pages for each area in emirate
        emirateData.areas.forEach(area => {
            services.forEach(service => {
                allPages.push({
                    id: pageId++,
                    emirate: emirateKey,
                    emirateName: emirateData.name,
                    area: area,
                    service: service.ar,
                    serviceEn: service.en,
                    title: `${service.ar} ${area} ${emirateData.name}`,
                    description: `خدمة ${service.ar} في ${area} ${emirateData.name} - سريع ومضمون - اتصل: 0561309910`,
                    keywords: [...service.keywords, area, emirateData.name],
                    url: `${emirateKey}-${area.replace(/\s+/g, '-')}-${service.en}.html`
                });
            });
            
            // General area pages
            allPages.push({
                id: pageId++,
                emirate: emirateKey,
                emirateName: emirateData.name,
                area: area,
                service: 'جميع الخدمات',
                serviceEn: 'all-services',
                title: `خدمات السيارات ${area} ${emirateData.name}`,
                description: `جميع خدمات السيارات في ${area} ${emirateData.name} - ونش، سطحة، بنشر - 0561309910`,
                keywords: ['خدمات سيارات', 'ونش', 'سطحة', area, emirateData.name],
                url: `${emirateKey}-${area.replace(/\s+/g, '-')}.html`
            });
        });
    }
    
    console.log(`✅ تم إنشاء ${allPages.length} صفحة`);
    return allPages;
}

// ========================================
// 4. ARTICLES GENERATOR
// ========================================

function generateArticle(page) {
    const emirateData = UAEData[page.emirate];
    const area = page.area || emirateData.name;
    const service = page.service;
    
    const articles = {
        intro: `
            <h2>${service} في ${area} - خدمة احترافية متاحة 24 ساعة</h2>
            <p>نقدم أفضل خدمات ${service} في ${area}، ${emirateData.name}. فريقنا من المحترفين المدربين جاهز دائماً لخدمتك في أي وقت على مدار 24 ساعة طوال أيام الأسبوع.</p>
            <p>نحن نفخر بتقديم خدمات عالية الجودة بأسعار تنافسية في جميع أنحاء ${area}. سواء كنت في حاجة إلى خدمة طوارئ أو صيانة دورية، نحن هنا لمساعدتك.</p>
        `,
        
        whyChoose: `
            <h3>لماذا تختار خدماتنا في ${area}؟</h3>
            <ul>
                <li><strong>استجابة سريعة:</strong> نصل إليك في ${area} خلال 15-30 دقيقة</li>
                <li><strong>خدمة احترافية:</strong> فريق مدرب ومجهز بأحدث المعدات</li>
                <li><strong>أسعار منافسة:</strong> أفضل الأسعار في ${emirateData.name}</li>
                <li><strong>متاح 24/7:</strong> خدمة طوارئ على مدار الساعة</li>
                <li><strong>تغطية شاملة:</strong> نخدم جميع مناطق ${area}</li>
                <li><strong>ضمان الجودة:</strong> نضمن رضاك التام عن خدماتنا</li>
            </ul>
        `,
        
        serviceDetails: `
            <h3>خدمات ${service} المتوفرة في ${area}</h3>
            <p>نقدم مجموعة متكاملة من خدمات ${service} التي تلبي جميع احتياجاتك في ${area}:</p>
            <ul>
                <li>خدمة طوارئ على الطريق في جميع أنحاء ${area}</li>
                <li>نقل السيارات من وإلى أي موقع في ${emirateData.name}</li>
                <li>فحص شامل للسيارة قبل النقل</li>
                <li>معدات حديثة ومتطورة</li>
                <li>تأمين كامل على السيارة أثناء النقل</li>
                <li>سائقون محترفون ومؤهلون</li>
            </ul>
        `,
        
        areas: `
            <h3>المناطق التي نخدمها في ${emirateData.name}</h3>
            <p>نغطي جميع مناطق ${emirateData.name} بما في ذلك:</p>
            <p>${emirateData.areas.slice(0, 20).join(' - ')} وجميع المناطق الأخرى.</p>
            <p>أينما كنت في ${emirateData.name}، نحن على بعد مكالمة واحدة فقط.</p>
        `,
        
        process: `
            <h3>كيف نعمل في ${area}؟</h3>
            <ol>
                <li><strong>اتصل بنا:</strong> اتصل على الرقم 0561309910 أو تواصل عبر واتساب</li>
                <li><strong>حدد موقعك:</strong> أخبرنا بموقعك الدقيق في ${area}</li>
                <li><strong>نصل إليك:</strong> نصل خلال 15-30 دقيقة حسب الموقع</li>
                <li><strong>نقدم الخدمة:</strong> نقوم بتقديم الخدمة المطلوبة بكفاءة عالية</li>
                <li><strong>الدفع:</strong> أسعار واضحة وعادلة بدون رسوم خفية</li>
            </ol>
        `,
        
        contact: `
            <h3>اتصل بنا الآن للحصول على خدمة ${service} في ${area}</h3>
            <p>لا تتردد في الاتصال بنا في أي وقت. نحن متاحون على مدار الساعة لخدمتك في ${area} وجميع مناطق ${emirateData.name}.</p>
            <div class="contact-box">
                <p><strong>📞 الهاتف:</strong> <a href="tel:+971561309910">0561309910</a></p>
                <p><strong>💬 واتساب:</strong> <a href="https://wa.me/971561309910" target="_blank">انقر للتواصل</a></p>
                <p><strong>⏰ ساعات العمل:</strong> 24 ساعة / 7 أيام في الأسبوع</p>
                <p><strong>📍 التغطية:</strong> جميع مناطق ${area} و ${emirateData.name}</p>
            </div>
        `,
        
        seo: `
            <h3>معلومات إضافية عن ${service} في ${area}</h3>
            <p>إذا كنت تبحث عن خدمة ${service} موثوقة في ${area}، فأنت في المكان الصحيح. نحن نقدم أفضل الخدمات في ${emirateData.name} بأسعار تنافسية وجودة عالية.</p>
            <p>كلماتنا الرئيسية: ${service} ${area}، ${service} ${emirateData.name}، خدمات سيارات ${area}، ونش ${area}، سطحة ${area}، طوارئ سيارات ${area}</p>
        `
    };
    
    return Object.values(articles).join('\n');
}

// ========================================
// 5. PAGE DISPLAY AND FILTERING
// ========================================

function displayPages(pages, append = false) {
    const pagesGrid = document.getElementById('pagesGrid');
    
    if (!append) {
        pagesGrid.innerHTML = '';
        currentPage = 0;
    }
    
    const start = currentPage * pagesPerLoad;
    const end = start + pagesPerLoad;
    const pagesToShow = pages.slice(start, end);
    
    if (pagesToShow.length === 0) {
        if (!append) {
            pagesGrid.innerHTML = '<p class="loading">لا توجد نتائج</p>';
        }
        document.getElementById('loadMoreBtn').style.display = 'none';
        return;
    }
    
    pagesToShow.forEach(page => {
        const pageCard = document.createElement('div');
        pageCard.className = 'page-card animate-fade-in';
        pageCard.onclick = () => showPageContent(page);
        
        pageCard.innerHTML = `
            <h4>${page.title}</h4>
            <p>${page.description}</p>
            <div class="page-tags">
                <span class="page-tag">${page.emirateName}</span>
                ${page.area ? `<span class="page-tag">${page.area}</span>` : ''}
                <span class="page-tag">${page.service}</span>
            </div>
        `;
        
        pagesGrid.appendChild(pageCard);
    });
    
    currentPage++;
    
    // Show/hide load more button
    if (end >= pages.length) {
        document.getElementById('loadMoreBtn').style.display = 'none';
    } else {
        document.getElementById('loadMoreBtn').style.display = 'block';
    }
}

function filterPages(emirate) {
    currentFilter = emirate;
    currentPage = 0;
    
    // Update active button
    document.querySelectorAll('.filter-btn').forEach(btn => {
        btn.classList.remove('active');
    });
    event.target.classList.add('active');
    
    let filtered = allPages;
    if (emirate !== 'all') {
        filtered = allPages.filter(page => page.emirate === emirate);
    }
    
    displayPages(filtered, false);
}

function searchPages() {
    const searchTerm = document.getElementById('searchInput').value.trim().toLowerCase();
    
    if (!searchTerm) {
        displayPages(allPages, false);
        return;
    }
    
    const filtered = allPages.filter(page => {
        return page.title.toLowerCase().includes(searchTerm) ||
               page.description.toLowerCase().includes(searchTerm) ||
               page.keywords.some(k => k.toLowerCase().includes(searchTerm));
    });
    
    displayPages(filtered, false);
}

// ========================================
// 6. SHOW PAGE CONTENT (MODAL/OVERLAY)
// ========================================

function showPageContent(page) {
    const modal = document.createElement('div');
    modal.className = 'page-modal';
    modal.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        right: 0;
        bottom: 0;
        background: rgba(0, 0, 0, 0.8);
        z-index: 10000;
        overflow-y: auto;
        padding: 20px;
        direction: rtl;
    `;
    
    const content = document.createElement('div');
    content.className = 'page-modal-content';
    content.style.cssText = `
        max-width: 900px;
        margin: 40px auto;
        background: white;
        padding: 40px;
        border-radius: 15px;
        position: relative;
    `;
    
    const article = generateArticle(page);
    
    content.innerHTML = `
        <button onclick="this.closest('.page-modal').remove()" style="position: absolute; top: 20px; left: 20px; background: #ea4335; color: white; border: none; padding: 10px 20px; border-radius: 25px; cursor: pointer; font-weight: bold; font-family: Cairo;">✕ إغلاق</button>
        
        <div style="margin-top: 40px;">
            <h1 style="color: #1a73e8; margin-bottom: 20px;">${page.title}</h1>
            <p style="color: #5f6368; font-size: 1.1rem; margin-bottom: 30px;">${page.description}</p>
            
            ${article}
            
            <div style="background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); color: white; padding: 30px; border-radius: 15px; margin-top: 40px; text-align: center;">
                <h3 style="margin-bottom: 20px;">احجز خدمتك الآن!</h3>
                <p style="margin-bottom: 20px;">فريقنا جاهز لخدمتك في ${page.area || page.emirateName}</p>
                <div style="display: flex; gap: 15px; justify-content: center; flex-wrap: wrap;">
                    <a href="tel:+971561309910" style="background: white; color: #1a73e8; padding: 15px 30px; border-radius: 25px; text-decoration: none; font-weight: bold;">📞 اتصل الآن</a>
                    <a href="https://wa.me/971561309910?text=مرحباً، أحتاج خدمة ${page.service} في ${page.area || page.emirateName}" target="_blank" style="background: #34a853; color: white; padding: 15px 30px; border-radius: 25px; text-decoration: none; font-weight: bold;">💬 واتساب</a>
                </div>
            </div>
            
            <div style="margin-top: 30px; padding: 20px; background: #f8f9fa; border-radius: 10px;">
                <h4 style="margin-bottom: 15px;">الكلمات المفتاحية:</h4>
                <div style="display: flex; flex-wrap: wrap; gap: 8px;">
                    ${page.keywords.map(k => `<span style="background: white; padding: 6px 15px; border-radius: 15px; font-size: 0.9rem;">${k}</span>`).join('')}
                </div>
            </div>
        </div>
    `;
    
    modal.appendChild(content);
    document.body.appendChild(modal);
    
    // Update page title and meta tags
    document.title = `${page.title} - 0561309910`;
    updateMetaTags(page);
}

function updateMetaTags(page) {
    // Update description
    let metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) metaDesc.content = page.description;
    
    // Update keywords
    let metaKeywords = document.querySelector('meta[name="keywords"]');
    if (metaKeywords) metaKeywords.content = page.keywords.join(', ');
    
    // Update OG tags
    let ogTitle = document.querySelector('meta[property="og:title"]');
    if (ogTitle) ogTitle.content = page.title;
    
    let ogDesc = document.querySelector('meta[property="og:description"]');
    if (ogDesc) ogDesc.content = page.description;
}

// ========================================
// 7. EMIRATES GRID DISPLAY
// ========================================

function displayEmirates() {
    const emiratesGrid = document.getElementById('emiratesGrid');
    
    for (const [key, data] of Object.entries(UAEData)) {
        const card = document.createElement('div');
        card.className = 'emirate-card animate-fade-in';
        card.onclick = () => showEmiratePage(key);
        
        card.innerHTML = `
            <div class="emirate-icon">${data.icon}</div>
            <h3>${data.name}</h3>
            <p>${data.description}</p>
            <p class="areas-count">${data.areas.length} منطقة</p>
        `;
        
        emiratesGrid.appendChild(card);
    }
}

function showEmiratePage(emirateKey) {
    filterPages(emirateKey);
    document.getElementById('pages').scrollIntoView({ behavior: 'smooth' });
    
    // Update filter button
    const filterBtns = document.querySelectorAll('.filter-btn');
    filterBtns.forEach(btn => {
        btn.classList.remove('active');
        if (btn.textContent.includes(UAEData[emirateKey].name) || 
            (emirateKey === 'all' && btn.textContent === 'الكل')) {
            btn.classList.add('active');
        }
    });
}

// ========================================
// 8. MOBILE MENU TOGGLE
// ========================================

function initMobileMenu() {
    const menuToggle = document.getElementById('menuToggle');
    const mainNav = document.getElementById('mainNav');
    
    if (menuToggle && mainNav) {
        menuToggle.addEventListener('click', () => {
            mainNav.classList.toggle('active');
        });
        
        // Close menu when clicking on a link
        const navLinks = mainNav.querySelectorAll('a');
        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                mainNav.classList.remove('active');
            });
        });
    }
}

// ========================================
// 9. SMOOTH SCROLLING
// ========================================

function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const href = this.getAttribute('href');
            if (href !== '#' && href.startsWith('#')) {
                e.preventDefault();
                const target = document.querySelector(href);
                if (target) {
                    target.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                    });
                }
            }
        });
    });
}

// ========================================
// 10. SEARCH INPUT ENTER KEY
// ========================================

function initSearchEnter() {
    const searchInput = document.getElementById('searchInput');
    if (searchInput) {
        searchInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                searchPages();
            }
        });
    }
}

// ========================================
// 11. LOAD MORE BUTTON
// ========================================

function initLoadMore() {
    const loadMoreBtn = document.getElementById('loadMoreBtn');
    if (loadMoreBtn) {
        loadMoreBtn.addEventListener('click', () => {
            let filtered = allPages;
            if (currentFilter !== 'all') {
                filtered = allPages.filter(page => page.emirate === currentFilter);
            }
            displayPages(filtered, true);
        });
    }
}

// ========================================
// 12. SCROLL TO TOP
// ========================================

function initScrollToTop() {
    window.addEventListener('scroll', () => {
        const scrollBtn = document.getElementById('scrollTopBtn');
        if (scrollBtn) {
            if (window.pageYOffset > 300) {
                scrollBtn.style.display = 'flex';
            } else {
                scrollBtn.style.display = 'none';
            }
        }
    });
}

// ========================================
// 13. ACTIVE NAV HIGHLIGHT ON SCROLL
// ========================================

function initNavHighlight() {
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.main-nav a');
    
    window.addEventListener('scroll', () => {
        let current = '';
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            if (pageYOffset >= sectionTop - 200) {
                current = section.getAttribute('id');
            }
        });
        
        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${current}`) {
                link.classList.add('active');
            }
        });
    });
}

// ========================================
// 14. INITIALIZATION
// ========================================

document.addEventListener('DOMContentLoaded', () => {
    console.log('🚀 جاري تحميل الموقع...');
    
    // Generate all pages
    generateAllPages();
    
    // Display initial content
    displayEmirates();
    displayPages(allPages, false);
    
    // Initialize features
    initMobileMenu();
    initSmoothScroll();
    initSearchEnter();
    initLoadMore();
    initScrollToTop();
    initNavHighlight();
    
    console.log('✅ تم تحميل الموقع بنجاح!');
    console.log(`📄 إجمالي الصفحات: ${allPages.length}`);
});

// ========================================
// 15. ANALYTICS AND TRACKING
// ========================================

// Track page views
function trackPageView(page) {
    console.log(`📊 عرض الصفحة: ${page.title}`);
    // Add your analytics code here (Google Analytics, etc.)
}

// Track phone calls
document.addEventListener('click', (e) => {
    if (e.target.tagName === 'A' && e.target.href.startsWith('tel:')) {
        console.log('📞 اتصال هاتفي');
        // Add your analytics code here
    }
});

// Track WhatsApp clicks
document.addEventListener('click', (e) => {
    if (e.target.tagName === 'A' && e.target.href.includes('wa.me')) {
        console.log('💬 نقر على واتساب');
        // Add your analytics code here
    }
});

// ========================================
// 16. SEO ENHANCEMENTS
// ========================================

// Add structured data for each page
function addStructuredData(page) {
    const emirateData = UAEData[page.emirate];
    const structuredData = {
        "@context": "https://schema.org",
        "@type": "Service",
        "name": page.title,
        "description": page.description,
        "provider": {
            "@type": "AutoRepair",
            "name": "خدمات السيارات الإمارات",
            "telephone": "+971561309910",
            "areaServed": {
                "@type": "City",
                "name": emirateData.name
            }
        },
        "areaServed": {
            "@type": "City",
            "name": page.area || emirateData.name
        }
    };
    
    return structuredData;
}

// ========================================
// 17. EXPORT PAGES AS HTML FILES (FOR STATIC HOSTING)
// ========================================

function exportPageAsHTML(page) {
    const html = `<!DOCTYPE html>
<html lang="ar" dir="rtl">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <meta name="description" content="${page.description}">
    <meta name="keywords" content="${page.keywords.join(', ')}">
    <title>${page.title} - 0561309910</title>
    <link rel="stylesheet" href="../styles.css">
</head>
<body>
    <h1>${page.title}</h1>
    ${generateArticle(page)}
    <a href="tel:+971561309910">اتصل الآن: 0561309910</a>
</body>
</html>`;
    
    return html;
}

console.log('✨ تم تحميل جميع الوظائف بنجاح!');
