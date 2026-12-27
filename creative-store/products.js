/* ============================================================
   CREATIVE® — Easy-to-Edit Store Configuration & Product Catalog
   عدّل الأسعار أو رقم الواتساب أو موعد الدروب أو المنتجات من هذا الملف فقط.
   ============================================================ */

window.CREATIVE_CONFIG = {
  brandName: 'CREATIVE',
  instagramHandle: '@creativestore_eg',
  instagramUrl: 'https://www.instagram.com/creativestore_eg/?hl=ar',
  followersCount: '58.6K+',
  estYear: '2022',

  // Real contact & payment numbers
  whatsappNumber: '201027078745',
  instapayHandle: '01027078745',
  instapayPhone: '01027078745',
  // Replace with your personal InstaPay link from inside the app (e.g. https://ipn.eg/S/yourname/instapay/...)
  instapayPayUrl: 'https://ipn.eg/',
  vodafoneCashNumber: '01027078745',
  depositPercent: 0.25, // 25% automatic confirmation deposit

  // Currency & shipping rules
  currency: 'EGP',
  freeShippingThreshold: 1800, // Free shipping over 1,800 EGP OR any prepaid order
  defaultShippingFee: 85,

  // Bundle deals (for Crewnecks-only store!)
  bundleDeals: {
    2: { price: 1750, save: 150, labelEn: '2 Crewnecks Pack', labelAr: 'باكدج 2 كرونيك' },
    3: { price: 2500, save: 350, labelEn: '3 Crewnecks Pack', labelAr: 'باكدج 3 كرونيك + شحن مجاني' },
  },

  // Early Access / Next Drop countdown target (auto-rolls forward if expired)
  nextDropDate: '2027-01-05T20:00:00+02:00',

  // Egyptian Governorates shipping fees
  governorates: [
    { id: 'cairo', nameEn: 'Cairo', nameAr: 'القاهرة', fee: 75 },
    { id: 'giza', nameEn: 'Giza', nameAr: 'الجيزة', fee: 75 },
    { id: 'alex', nameEn: 'Alexandria', nameAr: 'الإسكندرية', fee: 85 },
    { id: 'delta', nameEn: 'Delta Governorates', nameAr: 'محافظات الدلتا', fee: 95 },
    { id: 'canal', nameEn: 'Canal Cities (Ismailia / Suez / Port Said)', nameAr: 'مدن القناة', fee: 95 },
    { id: 'upper', nameEn: 'Upper Egypt', nameAr: 'الصعيد', fee: 115 },
    { id: 'redsea', nameEn: 'Red Sea / Sinai', nameAr: 'البحر الأحمر / سيناء', fee: 120 },
  ],
};

// All Crewnecks priced at 950 EGP (as requested)
window.CREATIVE_PRODUCTS = [
  {
    id: 'melting-chrome',
    sku: 'CR-01',
    nameEn: 'Melting Chrome Crewneck',
    nameAr: 'كرونيك Melting Chrome',
    price: 950,
    compareAt: 1250,
    category: ['front-back', 'graphic'],
    badgeEn: 'BEST SELLER',
    badgeAr: 'الأكثر مبيعاً',
    badgeType: 'default',
    gsm: '420 GSM',
    fitEn: 'Boxy Oversized',
    fitAr: 'بوكسي أوفرسايز',
    printEn: 'High-Density Puff + Back Graphic',
    printAr: 'طباعة بارزة أمام وخلف',
    frontImg: 'assets/products/melting-chrome-front.webp',
    backImg: 'assets/products/melting-chrome-back.webp',
    descEn: 'Signature liquid-chrome CREATIVE* wordmark on heavyweight washed-black cotton fleece. Double-layer back graphic print with drop-shoulder boxy drape.',
    descAr: 'تصميم CREATIVE* المميز بتأثير الكروم الذائب على قطن ثقيل أسود مغسول (420 GSM) مع طباعة خلفية كاملة وقصّة بوكسي أوفرسايز.',
    stock: { S: 4, M: 6, L: 3, XL: 2 },
    featured: 1,
    isNew: true,
  },
  {
    id: 'project-self',
    sku: 'CR-02',
    nameEn: 'Project Self Destruction',
    nameAr: 'كرونيك Project Self Destruction',
    price: 950,
    compareAt: 1200,
    category: ['front-back', 'graphic'],
    badgeEn: 'LIMITED DROP',
    badgeAr: 'إصدار محدود',
    badgeType: 'warn',
    gsm: '420 GSM',
    fitEn: 'Boxy Oversized',
    fitAr: 'بوكسي أوفرسايز',
    printEn: 'Front + Back + Dual Sleeves',
    printAr: 'أمام + خلف + الأكمام',
    frontImg: 'assets/products/project-self-front.webp',
    backImg: 'assets/products/project-self-back.webp',
    descEn: 'Four-way graphic statement featuring distressed silhouettes up front, script star emblem on the back, and raw numeric sleeve detailing.',
    descAr: 'طباعة متكاملة على 4 جهات: أمامية مع خلفية "I Mess My Self" ونجمة داكنة، وأكمام مطبوعة بأرقام وتفاصيل جرافيك.',
    stock: { S: 2, M: 3, L: 1, XL: 2 },
    featured: 2,
    isNew: true,
  },
  {
    id: 'usa-army',
    sku: 'CR-03',
    nameEn: 'U.S.A. Army Crest Crewneck',
    nameAr: 'كرونيك U.S.A. Army',
    price: 950,
    compareAt: null,
    category: ['graphic'],
    badgeEn: 'LOW IN STOCK',
    badgeAr: 'كمية محدودة جداً',
    badgeType: 'warn',
    gsm: '420 GSM',
    fitEn: 'Boxy Oversized',
    fitAr: 'بوكسي أوفرسايز',
    printEn: 'Distressed Seal + Flame Sleeves',
    printAr: 'ختم فينتج + أكمام لهب',
    frontImg: 'assets/products/usa-army-front.webp',
    backImg: null,
    descEn: 'Vintage cracked-ink crest paired with a barbed-wire flag panel and bold CREATIVE star flame prints down both cuffs.',
    descAr: 'قطعة ستريت وير جريئة بختم فينتج متشقّق وعلم متآكل وألسنة لهب بيضاء بشعار CREATIVE على الكمين.',
    stock: { S: 0, M: 2, L: 2, XL: 1 },
    featured: 3,
    isNew: true,
  },
  {
    id: 'cyber-tribal',
    sku: 'CR-04',
    nameEn: 'Cyber Tribal Crewneck',
    nameAr: 'كرونيك Cyber Tribal',
    price: 950,
    compareAt: null,
    category: ['minimal', 'graphic'],
    badgeEn: 'NEW IN',
    badgeAr: 'جديد',
    badgeType: 'default',
    gsm: '420 GSM',
    fitEn: 'Boxy Oversized',
    fitAr: 'بوكسي أوفرسايز',
    printEn: 'Chrome Chest + Tribal Sleeves',
    printAr: 'لوجو صدر + خطوط ترايبال',
    frontImg: 'assets/products/cyber-tribal-front.webp',
    backImg: null,
    descEn: 'Clean futuristic front logo anchored by sharp symmetrical tribal lines wrapping both oversized sleeves.',
    descAr: 'لوجو CREATIVE أبيض حاد على الصدر مع خطوط Cyber Tribal متناظرة بطول الأكمام لإطلالة بسيطة وجريئة.',
    stock: { S: 5, M: 7, L: 5, XL: 3 },
    featured: 4,
    isNew: true,
  },
  {
    id: 'never-luck',
    sku: 'CR-05',
    nameEn: "It's Never Luck Crewneck",
    nameAr: "كرونيك It's Never Luck",
    price: 950,
    compareAt: null,
    category: ['graphic', 'minimal'],
    badgeEn: 'LIMITED DROP',
    badgeAr: 'إصدار محدود',
    badgeType: 'default',
    gsm: '420 GSM',
    fitEn: 'Boxy Oversized',
    fitAr: 'بوكسي أوفرسايز',
    printEn: 'Chest Typography + Sleeve Print',
    printAr: 'تايبوجرافي أمامي + أكمام',
    frontImg: 'assets/products/never-luck-front.webp',
    backImg: null,
    descEn: 'Statement quote over tonal black-on-black line art, balanced with barbed-wire script on the right sleeve and stamped ® seal on the left.',
    descAr: 'عبارة ملهمة على الصدر مع رسم توني أسود، متوازنة بكتابة على الكم الأيمن وختم ® على الكم الأيسر.',
    stock: { S: 3, M: 4, L: 4, XL: 1 },
    featured: 5,
    isNew: false,
  },
  {
    id: 'lets-fight',
    sku: 'CR-06',
    nameEn: "No More Talk / Let's Fight",
    nameAr: "كرونيك Let's Fight",
    price: 950,
    compareAt: null,
    category: ['minimal'],
    badgeEn: 'ESSENTIAL',
    badgeAr: 'أساسي',
    badgeType: 'default',
    gsm: '420 GSM',
    fitEn: 'Boxy Oversized',
    fitAr: 'بوكسي أوفرسايز',
    printEn: 'Echo-Shadow Screen Print',
    printAr: 'طباعة ثلاثية الظل',
    frontImg: 'assets/products/lets-fight-front.webp',
    backImg: null,
    descEn: 'Unapologetic bold typography with fading monochrome echo layers across heavyweight brushed fleece.',
    descAr: 'تصميم جريء بكتابة "NO MORE TALK / LET\'S FIGHT" وتأثير ظل متدرج بالرمادي على قماش قطن ثقيل مبطن.',
    stock: { S: 4, M: 6, L: 5, XL: 3 },
    featured: 6,
    isNew: false,
  },
  {
    id: 'num-786',
    sku: 'CR-07',
    nameEn: '7.86 Washed Crewneck',
    nameAr: 'كرونيك 7.86 مينيمال',
    price: 950,
    compareAt: null,
    category: ['minimal'],
    badgeEn: 'MINIMAL',
    badgeAr: 'مينيمال',
    badgeType: 'default',
    gsm: '420 GSM',
    fitEn: 'Boxy Oversized',
    fitAr: 'بوكسي أوفرسايز',
    printEn: 'Cracked Vintage Numeral',
    printAr: 'أرقام فينتج متشقّقة',
    frontImg: 'assets/products/num-786-front.webp',
    backImg: null,
    descEn: 'Restrained everyday staple cut in the exact CREATIVE® boxy block with a subtle distressed 7.86 chest mark.',
    descAr: 'قطعة هادئة يومية بنفس القصّة البوكسي الأوفرسايز الخاصة بـ CREATIVE® مع رقم 7.86 بطابع فينتج.',
    stock: { S: 5, M: 5, L: 4, XL: 2 },
    featured: 7,
    isNew: false,
  },
  {
    id: 'vco-310',
    sku: 'CR-08',
    nameEn: 'VCO 310 Seal (Back Print)',
    nameAr: 'كرونيك VCO 310',
    price: 950,
    compareAt: null,
    category: ['graphic'],
    badgeEn: 'BACK PRINT',
    badgeAr: 'طباعة خلفية',
    badgeType: 'default',
    gsm: '420 GSM',
    fitEn: 'Boxy Oversized',
    fitAr: 'بوكسي أوفرسايز',
    printEn: 'Oversized Back Crest + 310 Cuff',
    printAr: 'شعار خلفي كبير + رقم 310',
    frontImg: 'assets/products/vco-310-back.webp',
    backImg: null,
    descEn: 'Full-back distressed cream emblem for Vicinity Conservation Organization paired with weathered 310 cuff numerals.',
    descAr: 'شعار دائري ضخم باللون الأوف وايت على الظهر مع رقم 310 بطابع متآكل على الكم.',
    stock: { S: 1, M: 3, L: 2, XL: 0 },
    featured: 8,
    isNew: false,
  },
  {
    id: 'apex-skull',
    sku: 'CR-09',
    nameEn: 'Department Skull Archive',
    nameAr: 'كرونيك Department Skull',
    price: 950,
    compareAt: null,
    category: ['graphic', 'archive'],
    badgeEn: 'SOLD OUT',
    badgeAr: 'نفذت الكمية',
    badgeType: 'out',
    gsm: '420 GSM',
    fitEn: 'Boxy Oversized',
    fitAr: 'بوكسي أوفرسايز',
    printEn: 'Distressed Back Crest + Halftone Skull',
    printAr: 'ختم خلفي + جمجمة هالفتون',
    frontImg: 'assets/products/apex-skull-back.webp',
    backImg: null,
    descEn: 'Archive drop piece with distressed motorsport crest on the back and halftone skull graphics on both sleeves. Join restock alert to catch the next batch.',
    descAr: 'قطعة من الأرشيف بشعار رياضي متآكل على الظهر وتفاصيل جماجم على الكمين. سجّل لتصلك رسالة فور إعادة التوفر.',
    stock: { S: 0, M: 0, L: 0, XL: 0 },
    featured: 9,
    isNew: false,
  },
];

// Size chart measurements (cm) — Boxy Oversized Fit
window.CREATIVE_SIZE_CHART = [
  { size: 'S', chest: '60', length: '65', shoulder: '58', sleeve: '57', range: '55–68 kg' },
  { size: 'M', chest: '63', length: '68', shoulder: '60', sleeve: '59', range: '68–79 kg' },
  { size: 'L', chest: '66', length: '71', shoulder: '62', sleeve: '61', range: '79–90 kg' },
  { size: 'XL', chest: '69', length: '74', shoulder: '64', sleeve: '63', range: '90–108 kg' },
];

// Real-style Egyptian community testimonials
window.CREATIVE_REVIEWS = [
  {
    name: 'Youssef Tarek',
    cityEn: 'Cairo · Verified Drop Buyer',
    cityAr: 'القاهرة · مشتري موثّق',
    item: 'Melting Chrome',
    en: 'The 420 GSM weight actually surprised me. Boxy fit sits right at the waist and the back print feels heavy, not cheap vinyl.',
    ar: 'تقل الخامة فعلاً فاجأني، القصّة البوكسي مظبوطة جداً على الخصر والطباعة الخلفية تقيلة وممتازة مقارنة بسعر 950.',
  },
  {
    name: 'Mariam Hassan',
    cityEn: 'Alexandria · Verified Drop Buyer',
    cityAr: 'الإسكندرية · مشترية موثّقة',
    item: 'Self Destruction',
    en: 'Grabbed the 2-pack with my brother. Arrived in 2 days, packaging felt super clean and washed cold with zero fade.',
    ar: 'طلبت باكدج قطعتين مع أخويا، وصلوا خلال يومين بتغليف شيك جداً وبعد الغسيل البارد مفيش أي بهتان في اللون أو الطباعة.',
  },
  {
    name: 'Karim Adel',
    cityEn: 'New Cairo · Verified Drop Buyer',
    cityAr: 'التجمع الخامس · مشتري موثّق',
    item: 'U.S.A. Army Crest',
    en: 'Been following since 20k on IG — every crewneck drop keeps getting sharper. Instant cop on the next restock.',
    ar: 'متابعكم من وقت ما كنتوا 20k على إنستجرام — كل دروب بيتطور أكتر عن اللي قبله. مستني الدروب الجاي فوراً.',
  },
];

/* Auto-merge Admin Panel local overrides (instant live preview on same browser) */
(function () {
  try {
    var savedCfg = localStorage.getItem('cr_store_config_v1');
    if (savedCfg) {
      var parsedCfg = JSON.parse(savedCfg);
      if (parsedCfg && typeof parsedCfg === 'object') {
        window.CREATIVE_CONFIG = Object.assign({}, window.CREATIVE_CONFIG, parsedCfg);
      }
    }
    var savedCat = localStorage.getItem('cr_catalog_v1');
    if (savedCat) {
      var parsedCat = JSON.parse(savedCat);
      if (Array.isArray(parsedCat) && parsedCat.length > 0) {
        window.CREATIVE_PRODUCTS = parsedCat.filter(function (p) { return p && p.active !== false; });
      }
    }
  } catch (e) {}
})();
