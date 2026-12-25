/**
 * ============================================================================
 * WHITE-LABEL CLIENT PORTFOLIO CONFIGURATION (client-config.js)
 * ============================================================================
 * عدّل هذا الملف لتخصيص القالب لأي عميل جديد خلال دقائق، أو استخدم
 * لوحة التخصيص الحية (Live Customizer) بالضغط على Shift + C أو زر 🎨 في الموقع
 * ثم اضغط "تصدير client-config.js" لتحميل النسخة الجاهزة للعميل.
 */

window.CLIENT_CONFIG = {
    // 1. الهوية البصرية والألوان (Visual Identity & Theme Tokens)
    theme: {
        defaultMode: "dark",          // "dark" | "light"
        defaultLang: "ar",            // "ar" | "en"
        defaultDir: "rtl",            // "rtl" | "ltr"
        accentColor: "#ff7530",       // اللون الرئيسي للهوية البصرية
        accentSecondary: "#ff985a",   // لون التدرج الثانوي
        pageBgDark: "#292929",        // خلفية الوضع الليلي
        pageBgDeepDark: "#1c1c1c",    // خلفية الاستوديو العميقة
        pageFgDark: "#f5f3f1",        // لون النص في الوضع الليلي
        pageBgLight: "#ededeb",       // خلفية الوضع النهاري
        pageFgLight: "#292929",       // لون النص في الوضع النهاري
        fontArabic: "Cairo",          // الخط العربي: "Cairo" | "Tajawal" | "IBM Plex Sans Arabic" | "Almarai" | "Readex Pro"
        fontLatin: "Inter",           // الخط الإنجليزي
        fontMono: "JetBrains Mono",   // خط الأرقام والتايم كود
        glassRadius: 31,              // انحناء الزوايا الزجاجية (px)
        glassBlur: 57,                // قوة ضبابية الزجاج (px)
        // مسار شعار الـ SVG (يُستخدم في الهيدر، خلفية البطل، والفوتر)
        logoSvgViewBox: "0 0 240 99.7",
        logoSvgPath: "M209.4,0.1C200.1,0.1 178.1,0.2 160.5,0.2L128.4,0.2 127.4,0.3C124.6,0.5 122.3,1.5 120,3.3C119.5,3.7 115.4,7.7 104.8,18.2L101.9,21.3 123.7,49.9 132.9,60.6 199.3,60.5 211.8,77.9 135.9,78.3 77.5,0.7 31.3,59.9 58.4,60.1 76.3,37.7 123.9,99.1 221.3,99.2 240,79.3 209.1,39.4 142.2,39.7 129.6,23.2 208.6,22 230.4,0.1z M57.6,69.1L24,69.4 0.1,99.6 27.8,99.7 38.4,86.7 70.1,86.6 85.9,69z",
        logoImageUrl: ""              // اختياري: رابط صورة شعار PNG/SVG بدلاً من الـ Path
    },

    // 2. التحكم في إظهار أو إخفاء الأقسام (Sections Visibility)
    sections: {
        featuredWork: true,           // قسم الأعمال المختارة (01..08 مع عداد المشاهدات)
        allWork: true,                // معرض جميع الأعمال مع الفلترة
        services: true,               // شبكة الخدمات التفاعلية مع مقارنة قبل/بعد
        showreel: true,               // شريط العرض المرئي السريع (Showreel Band)
        process: true,                // خطوات وطريقة العمل (Timeline Playhead)
        clients: true,                // شبكة العملاء والشعارات (Bento Grid)
        store: true,                  // المتجر الرقمي وسلة المشتريات
        about: true,                  // قسم نبذة عني والصورة الشخصية
        contact: true,                // نموذج طلب المشروع التفاعلي (Wizard)
        aiStudioNav: false            // رابط استوديو الذكاء الاصطناعي في الهيدر
    },

    // 3. البيانات الشخصية ومعلومات العميل (Profile & SEO)
    profile: {
        name: "عبدالرحمن العباسي",
        nameEn: "ABDUARHMAN ",
        shortRole: "مونتير سينمائي ومصمم جرافيك",
        fullTitle: "أحمد كمال — متخصّص في المونتاج السينمائي والتصميم الجرافيكي — العراق · بغداد",
        location: "العراق · بغداد",
        cityLabel: "بغداد",
        cityEn: "BAGHDAD",
        timezoneOffset: "+3",         // فارق التوقيت لعرض الساعة الحية في الفوتر
        availabilityBadge: "متاح للمشاريع",
        footerAvailability: "متاح لمشاريع جديدة",
        totalViewsFormatted: "968,494+",
        viewsPlatformLabel: "مشاهدة على إنستغرام"
    },

    // 4. قسم البطل الرئيسي (Hero Section - Desktop & Mobile)
    hero: {
        headlineLine1Words: ["صُمّم", "ليستحق"],
        headlineHighlightWord: "المشاهدة.",
        description: "متخصّص في المونتاج السينمائي وتدريج الألوان والتصميم الجرافيكي، أصنع مقاطع واسعة الانتشار وإعلانات وتجارب بصرية لا تُنسى.",
        primaryBtnText: "شاهد أعمالي",
        primaryBtnLink: "#work",
        watchBtnText: "شاهد العرض المختصر",
        // الصور الخاصة بالبطل (سطح المكتب والجوال)
        cutoutImage: "https://www.alisharif.pro/images/ali-studio-cutout.png",
        cutoutFallback: "https://uhgrnuhkpprkgagewtwr.supabase.co/storage/v1/object/public/work-media/poster/d2066c55-a3c8-41cb-bf5c-56f3804c1330.jpg",
        studioBgImage: "https://www.alisharif.pro/images/studio-room-orange.png",
        mobileCardImage: "https://images.unsplash.com/photo-1589872307379-0ffdf9829123?auto=format&fit=crop&w=900&q=85",
        mobileRoleText: "متخصّص في المونتاج السينمائي والتصميم الجرافيكي",
        // إحصائيات البطل (تظهر في سطح المكتب والجوال)
        stats: [
            { value: "+3,000", label: "مشاريع مُنجزة" },
            { value: "120",    label: "عملاء راضون" },
            { value: "10",     label: "سنوات من الخبرة" }
        ],
        // الاختصارات السفلية في البطل
        quickPills: [
            { title: "تصحيح الألوان وتدريجها", serviceIndex: 0 },
            { title: "المونتاج السينمائي", serviceIndex: 1 },
            { title: "الهويات البصرية والجرافيك", serviceIndex: 5 },
            { title: "الموشن جرافيك", serviceIndex: 6 }
        ]
    },

    // 5. العرض المرئي المختصر (Showreel Modal & Banner)
    showreel: {
        title: "دقيقة ونصف من أفضل اللقطات والتصاميم.",
        badgeText: "SHOWREEL 2026",
        durationTc: "00:01:30:00",
        modalHeaderTc: "● SHOWREEL 2026 — 00:01:30:00",
        videoUrl: "https://assets.mixkit.co/videos/preview/mixkit-video-editing-on-a-computer-screen-41762-large.mp4",
        stripImages: [
            "https://uhgrnuhkpprkgagewtwr.supabase.co/storage/v1/object/public/work-media/poster/6d93d83c-cf58-46a8-ac2a-816a381bb428.jpg",
            "https://uhgrnuhkpprkgagewtwr.supabase.co/storage/v1/object/public/work-media/poster/e60ee40e-088b-4df3-b48e-fd6f6f3f7691.jpg",
            "https://uhgrnuhkpprkgagewtwr.supabase.co/storage/v1/object/public/work-media/poster/47f6d2f2-42a4-4b71-b4ab-9cf7b2d8863d.jpg",
            "https://uhgrnuhkpprkgagewtwr.supabase.co/storage/v1/object/public/work-media/poster/98dd6722-4fc2-483f-a428-ec0f0a100f2d.jpg",
            "https://uhgrnuhkpprkgagewtwr.supabase.co/storage/v1/object/public/work-media/poster/2ad75ecf-7998-4453-a5e0-a330ab87ef8a.jpg",
            "https://uhgrnuhkpprkgagewtwr.supabase.co/storage/v1/object/public/work-media/poster/59d6c7d5-dcac-4bbb-ab2d-b14fe2bf6013.jpg",
            "https://uhgrnuhkpprkgagewtwr.supabase.co/storage/v1/object/public/work-media/poster/7f0af310-8c18-4a2e-a200-b5fed84852b8.jpg",
            "https://uhgrnuhkpprkgagewtwr.supabase.co/storage/v1/object/public/work-media/poster/d2120bcb-fcdb-4271-b837-5c1688e0d711.jpg"
        ]
    },

    // 6. فئات ومعرض الأعمال (Works & Categories)
    worksSection: {
        featuredKicker: "02 / أعمال مميّزة",
        featuredHeadingWords: ["قصص", "وتصاميم", "تستحق", "المشاهدة."],
        featuredSubheading: "نماذج من المونتاج، التلوين، والهويات البصرية، من الإعلانات إلى المقاطع السينمائية القصيرة.",
        allWorkKicker: "جميع الأعمال · ALL WORK",
        allWorkHeading: "أعمالي بالكامل.",
        allWorkSubheading: "مرتّبة حسب التخصص وأبعاد العمل. مرّر المؤشر فوق أي بطاقة لتشغيل المعاينة الحية.",
        categories: [
            { id: "all",      label: "الكل" },
            { id: "vertical", label: "عمودي 9:16" },
            { id: "design",   label: "جرافيك وهويات" }
        ]
    },

    works: [
        {
            id: "01",
            title: "ترقّب النتيجة 🔥",
            sub: "تصحيح الألوان وتدريجها",
            views: "32.2",
            viewsUnit: "ألف",
            aspect: "9:16",
            type: "vertical",
            poster: "https://uhgrnuhkpprkgagewtwr.supabase.co/storage/v1/object/public/work-media/poster/d2066c55-a3c8-41cb-bf5c-56f3804c1330.jpg",
            link: "https://www.instagram.com/p/DcZEN4fA3Ep/",
            video: "https://assets.mixkit.co/videos/preview/mixkit-woman-posing-in-neon-light-41745-large.mp4"
        },
        {
            id: "02",
            title: "مشروعك يحتاج إلى خطة تسويقية",
            sub: "المونتاج والتصوير · عمودي",
            views: "326.7",
            viewsUnit: "ألف",
            aspect: "9:16",
            type: "vertical",
            poster: "https://uhgrnuhkpprkgagewtwr.supabase.co/storage/v1/object/public/work-media/poster/33776acc-d9dc-4a89-ab13-a710b3dffaf9.jpg",
            link: "https://www.instagram.com/p/DXZ-GiwgH2k/",
            video: "https://assets.mixkit.co/videos/preview/mixkit-sports-car-driving-in-the-city-at-night-41566-large.mp4"
        },
        {
            id: "03",
            title: "تصوير ومونتاج فعالية",
            sub: "المونتاج والتصوير",
            views: "187.8",
            viewsUnit: "ألف",
            aspect: "9:16",
            type: "vertical",
            poster: "https://uhgrnuhkpprkgagewtwr.supabase.co/storage/v1/object/public/work-media/poster/e5a1a00c-6482-4897-b725-28961c6f86a7.jpg",
            link: "https://www.instagram.com/p/DZKc9XJgbeX/",
            video: "https://assets.mixkit.co/videos/preview/mixkit-dj-playing-music-at-a-nightclub-41734-large.mp4"
        },
        {
            id: "04",
            title: "فيديو إعلاني تشويقي + بوستر",
            sub: "تدريج ألوان وتصميم بوستر",
            views: "15.2",
            viewsUnit: "ألف",
            aspect: "9:16",
            type: "design",
            poster: "https://uhgrnuhkpprkgagewtwr.supabase.co/storage/v1/object/public/work-media/poster/293b3c3a-dc16-4c45-a1c5-2cdd28b92f6a.jpg",
            link: "https://www.instagram.com/p/DcWRDg6A-bf/",
            video: "https://assets.mixkit.co/videos/preview/mixkit-fashion-model-posing-in-neon-light-39877-large.mp4"
        },
        {
            id: "05",
            title: "إعلان وهوية عطور match",
            sub: "مونتاج + تصميم الهوية البصرية",
            views: "110.6",
            viewsUnit: "ألف",
            aspect: "9:16",
            type: "design",
            poster: "https://uhgrnuhkpprkgagewtwr.supabase.co/storage/v1/object/public/work-media/poster/e03be3b1-dba9-4e7a-9651-8087f9fa44a0.jpg",
            link: "https://www.instagram.com/p/Db_KZadgdpK/",
            video: "https://assets.mixkit.co/videos/preview/mixkit-woman-posing-in-neon-light-41745-large.mp4"
        },
        {
            id: "06",
            title: "الكيمياء بأسلوب بصري مبسط",
            sub: "مونتاج وموشن جرافيك تعليمي",
            views: "144.8",
            viewsUnit: "ألف",
            aspect: "9:16",
            type: "vertical",
            poster: "https://uhgrnuhkpprkgagewtwr.supabase.co/storage/v1/object/public/work-media/poster/c32a7d4d-ea10-4f21-b91d-c074a14b8ba8.jpg",
            link: "https://www.instagram.com/p/DZ4cY1bgykS/",
            video: "https://assets.mixkit.co/videos/preview/mixkit-aerial-view-of-city-traffic-at-night-11-large.mp4"
        },
        {
            id: "07",
            title: "الفرق قبل المونتاج والتلوين وبعده",
            sub: "تصحيح الألوان وتدريجها",
            views: "85.8",
            viewsUnit: "ألف",
            aspect: "9:16",
            type: "vertical",
            poster: "https://uhgrnuhkpprkgagewtwr.supabase.co/storage/v1/object/public/work-media/poster/7f0af310-8c18-4a2e-a200-b5fed84852b8.jpg",
            link: "https://www.instagram.com/p/DX41XR-AlQf/",
            video: "https://assets.mixkit.co/videos/preview/mixkit-sports-car-driving-in-the-city-at-night-41566-large.mp4"
        },
        {
            id: "08",
            title: "حملة تسويقية وتصاميم شركة DD7",
            sub: "مونتاج + بوسترات الحملة الإعلانية",
            views: "86.8",
            viewsUnit: "ألف",
            aspect: "9:16",
            type: "design",
            poster: "https://uhgrnuhkpprkgagewtwr.supabase.co/storage/v1/object/public/work-media/poster/d2120bcb-fcdb-4271-b837-5c1688e0d711.jpg",
            link: "https://www.instagram.com/p/DZVfTtAgqiB/",
            video: "https://assets.mixkit.co/videos/preview/mixkit-chef-preparing-a-dish-in-a-restaurant-kitchen-41755-large.mp4"
        }
    ],

    // 7. الخدمات التفاعلية (Services Section)
    servicesSection: {
        kicker: "04 / الخدمات",
        headingWords: ["ما", "أضيفه", "إلى", "مشروعك."],
        subheading: "خدمات متكاملة تغطّي المشروع من التصوير والمونتاج وتدريج الألوان إلى التصميم الجرافيكي، ويمكن طلب كل منها على حدة.",
        hintText: "اضغط على أي خدمة لعرض تفاصيلها ومقارنة قبل/بعد أدناه."
    },

    services: [
        {
            num: "01",
            title: "تصحيح الألوان وتدريجها",
            desc: "ألوان سينمائية تخدم القصة، من اللقطة الأولى إلى الأخيرة.",
            price: "150$",
            showCardPrice: true,
            tagLeft: "LOG",
            tagRight: "GRADED",
            img: "https://uhgrnuhkpprkgagewtwr.supabase.co/storage/v1/object/public/work-media/poster/6d93d83c-cf58-46a8-ac2a-816a381bb428.jpg",
            iconPath: "M4.2 9.4a4.8 4.8 0 1 0 9.6 0a4.8 4.8 0 1 0-9.6 0M10.2 9.4a4.8 4.8 0 1 0 9.6 0a4.8 4.8 0 1 0-9.6 0M7.2 14.6a4.8 4.8 0 1 0 9.6 0a4.8 4.8 0 1 0-9.6 0",
            chips: ["ملف LUT مخصّص", "تدريج لوني متكامل"],
            sampleWorks: [0, 3, 6]
        },
        {
            num: "02",
            title: "المونتاج السينمائي",
            desc: "سرد وإيقاع يجذبان الانتباه منذ الثانية الأولى.",
            price: "120$",
            showCardPrice: true,
            tagLeft: "RAW CUT",
            tagRight: "FINAL CUT",
            img: "https://uhgrnuhkpprkgagewtwr.supabase.co/storage/v1/object/public/work-media/poster/e60ee40e-088b-4df3-b48e-fd6f6f3f7691.jpg",
            iconPath: "M5.2 3h13.6A2.2 2.2 0 0 1 21 5.2v3a2.2 2.2 0 0 1-2.2 2.2H5.2A2.2 2.2 0 0 1 3 8.2v-3A2.2 2.2 0 0 1 5.2 3zM9.2 3v7.4M14.8 3v7.4M3.4 14.6a1.8 1.8 0 1 0 3.6 0a1.8 1.8 0 1 0-3.6 0M3.4 19.2a1.8 1.8 0 1 0 3.6 0a1.8 1.8 0 1 0-3.6 0M6.7 15.4L21 19.9M6.7 18.4L21 14.1",
            chips: ["صناعة المحتوى", "إعلان تعريفي", "تسويق المنتجات", "تغطية الفعاليات"],
            sampleWorks: [1, 2, 5]
        },
        {
            num: "03",
            title: "التصوير والمونتاج",
            desc: "من التصوير إلى النسخة النهائية، بفريق واحد.",
            price: "250$",
            showCardPrice: false,
            tagLeft: "ON SET",
            tagRight: "MASTER",
            img: "https://uhgrnuhkpprkgagewtwr.supabase.co/storage/v1/object/public/work-media/poster/47f6d2f2-42a4-4b71-b4ab-9cf7b2d8863d.jpg",
            iconPath: "M3.7 6.5a2.3 2.3 0 1 0 4.6 0a2.3 2.3 0 1 0-4.6 0M9.3 6.5a2.3 2.3 0 1 0 4.6 0a2.3 2.3 0 1 0-4.6 0M5 9.9h8.2a2 2 0 0 1 2 2v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-6a2 2 0 0 1 2-2zM15.2 13.9l5.3-2.6v7.8l-5.3-2.6",
            chips: ["إنتاج ميداني كامل", "إضاءة سينمائية", "مونتاج وتلوين"],
            sampleWorks: [2, 4, 7]
        },
        {
            num: "04",
            title: "البودكاست",
            desc: "حلقات مصوّرة وممنتجة بصورة واضحة وصوت نقي.",
            price: "140$",
            showCardPrice: false,
            tagLeft: "MULTI-CAM",
            tagRight: "SYNCED",
            img: "https://uhgrnuhkpprkgagewtwr.supabase.co/storage/v1/object/public/work-media/poster/98dd6722-4fc2-483f-a428-ec0f0a100f2d.jpg",
            iconPath: "M12 3a3 3 0 0 1 3 3v5a3 3 0 0 1-6 0V6a3 3 0 0 1 3-3zM5.8 11a6.2 6.2 0 0 0 12.4 0M12 17.2V21M8.6 21h6.8",
            chips: ["مزامنة متعدّدة الكاميرات", "هندسة صوتية", "مقاطع Reels قصيرة"],
            sampleWorks: [1, 5, 6]
        },
        {
            num: "05",
            title: "الإعلانات التلفزيونية والتجارية",
            desc: "إعلانات تلفزيونية وبوسترات حملات جاهزة وفق معايير البث.",
            price: "350$",
            showCardPrice: false,
            tagLeft: "DRAFT",
            tagRight: "BROADCAST",
            img: "https://uhgrnuhkpprkgagewtwr.supabase.co/storage/v1/object/public/work-media/poster/2ad75ecf-7998-4453-a5e0-a330ab87ef8a.jpg",
            iconPath: "M3.5 9.7h3.4L15.5 5v14l-8.6-4.7H3.5zM7.2 14.4l1 4.6h2.2M18.7 9.2a4 4 0 0 1 0 5.6",
            chips: ["إعلانات TVC", "بوسترات الحملة الإعلانية", "ميكساج صوتي"],
            sampleWorks: [4, 3, 7]
        },
        {
            num: "06",
            title: "الهويات البصرية والتصميم الجرافيكي",
            desc: "بناء شعارات وهويات بصرية متكاملة وتصاميم سوشيال ميديا احترافية.",
            price: "220$",
            showCardPrice: true,
            tagLeft: "SKETCH",
            tagRight: "BRANDING",
            img: "https://uhgrnuhkpprkgagewtwr.supabase.co/storage/v1/object/public/work-media/poster/59d6c7d5-dcac-4bbb-ab2d-b14fe2bf6013.jpg",
            iconPath: "M8.5 3h7M6 6h12M5.5 9h13A2.5 2.5 0 0 1 21 11.5v7a2.5 2.5 0 0 1-2.5 2.5h-13A2.5 2.5 0 0 1 3 18.5v-7A2.5 2.5 0 0 1 5.5 9zM10.4 12.4v5.2l4.4-2.6z",
            chips: ["تصميم الشعار والهوية", "بوسترات السوشيال ميديا", "أغلفة الفيديوهات"],
            sampleWorks: [4, 7, 3]
        },
        {
            num: "07",
            title: "الرسوم المتحرّكة",
            desc: "رسوم وعناوين وهويّات بصرية متحرّكة.",
            price: "160$",
            showCardPrice: false,
            tagLeft: "VECTOR",
            tagRight: "MOTION",
            img: "https://uhgrnuhkpprkgagewtwr.supabase.co/storage/v1/object/public/work-media/poster/7f0af310-8c18-4a2e-a200-b5fed84852b8.jpg",
            iconPath: "M5.2 15l2.4 2.4-2.4 2.4-2.4-2.4zM18.8 4.2l2.4 2.4-2.4 2.4-2.4-2.4zM7.6 17.4C12.4 17.4 11.6 6.6 16.4 6.6",
            chips: ["تحريك الشعارات", "عناوين سينمائية", "انفوجرافيك متحرك"],
            sampleWorks: [5, 0, 6]
        },
        {
            num: "08",
            title: "الإنتاج بالذكاء الاصطناعي",
            desc: "مشاهد وإعلانات مولّدة بالذكاء الاصطناعي، بلمسات فنية نهائية.",
            price: "200$",
            showCardPrice: false,
            tagLeft: "PROMPT",
            tagRight: "AI MASTER",
            img: "https://uhgrnuhkpprkgagewtwr.supabase.co/storage/v1/object/public/work-media/poster/d2120bcb-fcdb-4271-b837-5c1688e0d711.jpg",
            iconPath: "M10.2 3.8c.7 4.3 2.9 6.5 7.2 7.2-4.3.7-6.5 2.9-7.2 7.2-.7-4.3-2.9-6.5-7.2-7.2 4.3-.7 6.5-2.9 7.2-7.2zM18.3 14.6c.3 1.9 1.2 2.8 3.1 3.1-1.9.3-2.8 1.2-3.1 3.1-.3-1.9-1.2-2.8-3.1-3.1 1.9-.3 2.8-1.2 3.1-3.1zM18.5 3.5v3.6M16.7 5.3h3.6",
            chips: ["مشاهد خيالية سينمائية", "دمج المنتجات بالـ AI", "تعديل وتلوين يدوي"],
            sampleWorks: [0, 3, 7]
        }
    ],

    // 8. خطوات العمل (Process Timeline)
    process: {
        kicker: "05 / طريقة العمل",
        heading: "من اللقطات الخام والفكرة إلى النسخة النهائية.",
        playheadLabel: "TIMELINE PLAYHEAD",
        steps: [
            {
                num: "01 · استكشاف",
                title: "الفهم والتوجيه",
                desc: "أفهم اللقطات، هوية العلامة التجارية، والجمهور المستهدف قبل بدء المونتاج أو التصميم."
            },
            {
                num: "02 · مونتاج وتصميم",
                title: "البناء والإيقاع",
                desc: "أبني القصة وإيقاعها البصري، وأؤسس العناصر الجرافيكية والتكوينات الفنية."
            },
            {
                num: "03 · تلوين وتحريك",
                title: "تدريج الألوان والموشن",
                desc: "أبتكر لغة لونية سينمائية ورسوماً متحركة تتوافق مع أجواء العمل."
            },
            {
                num: "04 · تسليم",
                title: "التصدير النهائي",
                desc: "أُصدّر العمل وأراجعه وأُسلّمه بجميع الصيغ والمقاسات التي يتطلبها المشروع."
            }
        ]
    },

    // 9. قسم العملاء وشبكة الـ Bento (Clients Scatter Grid)
    clients: {
        kicker: "06 / العملاء",
        headingWords: ["ثقتهم", "في", "النسخة", "النهائية."],
        watermarkText: "FINAL CUT",   // الكلمة المائية الكبيرة المتحركة مع التمرير
        items: [
            { type: "shot", wave: 2, span: "", title: "فيديو إعلاني تشويقي", img: "https://uhgrnuhkpprkgagewtwr.supabase.co/storage/v1/object/public/work-media/poster/293b3c3a-dc16-4c45-a1c5-2cdd28b92f6a.jpg", link: "https://www.instagram.com/p/DcWRDg6A-bf/" },
            { type: "logo", wave: 2, span: "", title: "الشعار 1", scale: 1, img: "https://uhgrnuhkpprkgagewtwr.supabase.co/storage/v1/object/public/work-media/poster/1f3138b6-732e-47c6-bee8-988bbc54e77e.avif", link: "#work" },
            { type: "shot", wave: 1, span: "", title: "فيديو إعلاني لعطور match", img: "https://uhgrnuhkpprkgagewtwr.supabase.co/storage/v1/object/public/work-media/poster/e03be3b1-dba9-4e7a-9651-8087f9fa44a0.jpg", link: "https://www.instagram.com/p/Db_KZadgdpK/" },
            { type: "logo", wave: 0, span: "", title: "match", scale: 1, img: "https://uhgrnuhkpprkgagewtwr.supabase.co/storage/v1/object/public/work-media/poster/e871bf1a-136d-4a5b-a38e-bfaae6161ef9.webp", link: "https://matchperfumesiq.com/ar" },
            { type: "shot", wave: 1, span: "", title: "الكيمياء من أكثر المواد التي يجد الطلاب صعوبة فيها.", img: "https://uhgrnuhkpprkgagewtwr.supabase.co/storage/v1/object/public/work-media/poster/c32a7d4d-ea10-4f21-b91d-c074a14b8ba8.jpg", link: "https://www.instagram.com/p/DZ4cY1bgykS/" },
            { type: "logo", wave: 2, span: "", title: "ARUM", scale: 0.86, img: "https://uhgrnuhkpprkgagewtwr.supabase.co/storage/v1/object/public/work-media/poster/e86b6188-65a5-4ef1-9a48-9fa31ee8c2f5.png", link: "https://arumdentistry.com/eng/" },
            { type: "shot", wave: 2, span: "", title: "حملة تسويقية لشركة DD7", img: "https://uhgrnuhkpprkgagewtwr.supabase.co/storage/v1/object/public/work-media/poster/d2120bcb-fcdb-4271-b837-5c1688e0d711.jpg", link: "https://www.instagram.com/p/DZVfTtAgqiB/" },
            { type: "logo", wave: 2, span: "tall", title: "القسور للمقاولات", scale: 0.88, img: "https://uhgrnuhkpprkgagewtwr.supabase.co/storage/v1/object/public/work-media/poster/84ef18ea-0073-4445-8790-36f1260ee306.png", link: "#work" },
            { type: "shot", wave: 1, span: "tall", title: "حملة إعلانية", img: "https://uhgrnuhkpprkgagewtwr.supabase.co/storage/v1/object/public/work-media/poster/557d0022-3fd7-4b8b-b493-80175b1b9c3e.jpg", link: "https://www.instagram.com/p/DUlr0iPAC3G/" },
            {
                type: "bento",
                wave: 0,
                cards: [
                    { num: "01", title: "ترقّب النتيجة 🔥", sub: "تصحيح الألوان وتدريجها", img: "https://uhgrnuhkpprkgagewtwr.supabase.co/storage/v1/object/public/work-media/poster/d2066c55-a3c8-41cb-bf5c-56f3804c1330.jpg", link: "https://www.instagram.com/p/DcZEN4fA3Ep/" },
                    { num: "02", title: "مشروعك يحتاج إلى خطة تسويقية", sub: "المونتاج والتصوير", img: "https://uhgrnuhkpprkgagewtwr.supabase.co/storage/v1/object/public/work-media/poster/33776acc-d9dc-4a89-ab13-a710b3dffaf9.jpg", link: "https://www.instagram.com/p/DXZ-GiwgH2k/" },
                    { num: "03", title: "تصوير فعالية", sub: "المونتاج والتصوير", img: "https://uhgrnuhkpprkgagewtwr.supabase.co/storage/v1/object/public/work-media/poster/e5a1a00c-6482-4897-b725-28961c6f86a7.jpg", link: "https://www.instagram.com/p/DZKc9XJgbeX/" }
                ]
            },
            { type: "shot", wave: 1, span: "tall", title: "حملة تسويقية", img: "https://uhgrnuhkpprkgagewtwr.supabase.co/storage/v1/object/public/work-media/poster/97b87d2c-c18b-4e3a-a3ae-207749e9660d.jpg", link: "https://www.instagram.com/p/DYsIktAAj1m/" },
            { type: "logo", wave: 2, span: "tall", title: "323", scale: 1, img: "https://uhgrnuhkpprkgagewtwr.supabase.co/storage/v1/object/public/work-media/poster/99d57655-bf65-4eeb-a9c4-ce1abedb4f89.png", link: "#work" },
            { type: "logo", wave: 2, span: "", title: "مركز التعليم المستمر", scale: 1, img: "https://uhgrnuhkpprkgagewtwr.supabase.co/storage/v1/object/public/work-media/poster/9c32437a-a8c0-4e67-a69d-f96b94023c1c.png", link: "https://www.instagram.com/reel/C846KKosmnK/?hl=ar" },
            { type: "shot", wave: 2, span: "wide", title: "الفرق قبل المونتاج وبعده", img: "https://uhgrnuhkpprkgagewtwr.supabase.co/storage/v1/object/public/work-media/poster/7f0af310-8c18-4a2e-a200-b5fed84852b8.jpg", link: "https://www.instagram.com/p/DX41XR-AlQf/" },
            { type: "logo", wave: 1, span: "", title: "مطعم نابو", scale: 1, img: "https://uhgrnuhkpprkgagewtwr.supabase.co/storage/v1/object/public/work-media/poster/d9bfcd18-6bae-4a63-b636-78817e187b1a.png", link: "https://www.instagram.com/p/DXUq3xgjLjO/?hl=ar" },
            { type: "cta",  wave: 0, span: "", title: "هل تكون علامتك التالية؟", sub: "ابدأ مشروعًا", link: "#contact" },
            { type: "logo", wave: 1, span: "", title: "UGC", scale: 1, img: "https://uhgrnuhkpprkgagewtwr.supabase.co/storage/v1/object/public/work-media/poster/fa6bb89e-10c3-48b2-a4f4-3680a5780712.png", link: "#work" },
            { type: "shot", wave: 2, span: "wide", title: "إعلان عطر T17", img: "https://uhgrnuhkpprkgagewtwr.supabase.co/storage/v1/object/public/work-media/poster/d69a71d5-471a-422d-89dd-8b00f1f02108.jpg", link: "https://www.instagram.com/p/DcB6Q1jgq62/" },
            { type: "logo", wave: 2, span: "", title: "الشعار 1", scale: 1, img: "https://uhgrnuhkpprkgagewtwr.supabase.co/storage/v1/object/public/work-media/poster/1f3138b6-732e-47c6-bee8-988bbc54e77e.avif", link: "#work" }
        ]
    },

    // 10. المتجر الرقمي (Digital Store & Products)
    store: {
        kicker: "متجر PROSIDE · الرقمي",
        heading: "SyncCore يزامن الصورة والصوت، مع حزم LUTs وقوالب التصميم.",
        description: "تطبيق لمزامنة الصوت والفيديو على macOS، إلى جانب جداول LUTs السينمائية وحزم الفيكتور وقوالب الجرافيك التي أستخدمها في أعمالي.",
        track1Label: "CAM A · 4K RAW",
        track2Label: "MASTER AUDIO",
        products: [
            { name: "SyncCore + Master LUTs Pack", buttonText: "أضف الحزمة الكاملة للسلة ($75)", price: 75, primary: true },
            { name: "Graphic Design Brand Kit",    buttonText: "حقيبة المصمم الجرافيكي ($39)",  price: 39, primary: false }
        ]
    },

    // 11. قسم نبذة عني (About Section)
    about: {
        kicker: "03 / نبذة عني",
        heading: "الرؤية وراء المونتاج والتصميم.",
        bio: "أحوّل اللقطات الخام والأفكار إلى قصص ذات إيقاع وأجواء بصرية وهويات جرافيكية تجذب الانتباه، من خلال سرد محكم وألوان مدروسة تواكب أساليب المشاهدة اليوم.",
        quote: "«أمنح كل لقطة وتصميم ألوانًا تعبّر عن إحساسها وتخدم رسالتها.»",
        portraitImage: "https://uhgrnuhkpprkgagewtwr.supabase.co/storage/v1/object/public/work-media/poster/6d93d83c-cf58-46a8-ac2a-816a381bb428.jpg",
        captionLeft: "PORTRAIT / 01",
        captionRight: "BAGHDAD"
    },

    // 12. بيانات التواصل ونموذج طلب المشروع (Contact & Social Links)
    contact: {
        kicker: "07 / ابدأ مشروعًا",
        heading: "أخبرني عن مشروعك.",
        subheading: "أرسل لي التفاصيل الأساسية، وسأقترح الاتجاه البصري المناسب وخطة العمل والخطوة التالية.",
        whatsappNumber: "9647724358166",       // رقم واتساب لاستقبال الطلبات والسلة بدون + أو أصفار دولية
        whatsappDisplay: "+964 772 435 8166",
        instagramHandle: "@ma.11_11",
        instagramUrl: "https://www.instagram.com/ma.11_11/",
        email: "elieahdesiner@gmail.com",
        defaultSelectedServices: ["تصحيح الألوان وتدريجها", "المونتاج السينمائي"]
    },

    // 13. قوالب هويات بصرية جاهزة للمعاينة السريعة في لوحة التخصيص (Presets)
    presets: [
        {
            id: "cinema-orange",
            name: "برتقالي سينمائي (الافتراضي)",
            accentColor: "#ff7530",
            accentSecondary: "#ff985a",
            pageBgDark: "#292929",
            pageBgDeepDark: "#1c1c1c"
        },
        {
            id: "cyber-emerald",
            name: "زمردي رقمي (Tech / Motion)",
            accentColor: "#10b981",
            accentSecondary: "#34d399",
            pageBgDark: "#141d1a",
            pageBgDeepDark: "#0d1311"
        },
        {
            id: "royal-gold",
            name: "ذهبي فاخر (Luxury Branding)",
            accentColor: "#f59e0b",
            accentSecondary: "#fbbf24",
            pageBgDark: "#1f1d18",
            pageBgDeepDark: "#141310"
        },
        {
            id: "electric-violet",
            name: "بنفسجي إبداعي (AI & VFX Studio)",
            accentColor: "#8b5cf6",
            accentSecondary: "#a78bfa",
            pageBgDark: "#1a1726",
            pageBgDeepDark: "#110f1a"
        },
        {
            id: "crimson-red",
            name: "أحمر درامي (RED Cinema)",
            accentColor: "#ef4444",
            accentSecondary: "#f87171",
            pageBgDark: "#221818",
            pageBgDeepDark: "#171010"
        },
        {
            id: "cyan-studio",
            name: "سماوي استوديو (Colorist Cyan)",
            accentColor: "#06b6d4",
            accentSecondary: "#22d3ee",
            pageBgDark: "#152026",
            pageBgDeepDark: "#0e151a"
        }
    ]
};
