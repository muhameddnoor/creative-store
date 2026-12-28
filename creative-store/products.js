/* ============================================================
   CREATIVE® — Store Configuration & Product Catalog
   All 27 Egyptian Governorates · Profit-Smart Bundles · M–2XL
   ============================================================ */

window.CREATIVE_CONFIG = {
  brandName: 'CREATIVE',
  instagramHandle: '@creativestore_eg',
  instagramUrl: 'https://www.instagram.com/creativestore_eg/?hl=ar',
  followersCount: '58.6K+',
  estYear: '2022',

  // Real contact & payment numbers (NO deposit required!)
  whatsappNumber: '201027078745',
  instapayHandle: '01027078745',
  instapayPhone: '01027078745',
  instapayPayUrl: 'https://ipn.eg/',
  vodafoneCashNumber: '01027078745',
  depositPercent: 0, // Deposit removed — COD default + optional full prepaid

  // Unit economics (used by Admin profit dashboard)
  costPerUnit: 600,
  retailPrice: 950,

  // Currency & shipping rules
  currency: 'EGP',
  freeShippingThreshold: 2400, // 3-Pack (2,500) & 4-Pack (3,200) unlock FREE Egypt shipping!
  defaultShippingFee: 85,

  // Profit-smart Bundle Deals (Unit cost = LE 600, Single = LE 950)
  // 2-Pack: LE 1,750 (Save 150 | Cost 1,200 | Profit 550)
  // 3-Pack: LE 2,500 (Save 350 + FREE ship | Cost 1,800 | Profit 700)
  // 4-Pack: LE 3,200 (Save 600 + FREE ship | Cost 2,400 | Profit 800)
  bundleDeals: {
    2: { price: 1750, save: 150, perItem: 875, freeShip: false, labelEn: 'DUO PACK · 2 CREWNECKS', labelAr: 'باكدج 2 كرونيك' },
    3: { price: 2500, save: 350, perItem: 833, freeShip: true, labelEn: 'TRIO BOX · 3 CREWNECKS', labelAr: 'باكدج 3 كرونيك + شحن مجاني' },
    4: { price: 3200, save: 600, perItem: 800, freeShip: true, labelEn: 'SQUAD PACK · 4 CREWNECKS', labelAr: 'باكدج 4 كرونيك + شحن مجاني' },
  },

  nextDropDate: '2027-01-10T20:00:00+02:00',

  // ALL 27 Egyptian Governorates
  governorates: [
    { id: 'cairo', nameEn: 'Cairo', nameAr: 'القاهرة', fee: 70 },
    { id: 'giza', nameEn: 'Giza', nameAr: 'الجيزة', fee: 70 },
    { id: 'qalyubia', nameEn: 'Qalyubia', nameAr: 'القليوبية', fee: 80 },
    { id: 'alex', nameEn: 'Alexandria', nameAr: 'الإسكندرية', fee: 85 },
    { id: 'dakahlia', nameEn: 'Dakahlia (Mansoura)', nameAr: 'الدقهلية', fee: 90 },
    { id: 'sharqia', nameEn: 'Sharqia (Zagazig)', nameAr: 'الشرقية', fee: 90 },
    { id: 'gharbia', nameEn: 'Gharbia (Tanta)', nameAr: 'الغربية', fee: 90 },
    { id: 'menoufia', nameEn: 'Menoufia', nameAr: 'المنوفية', fee: 90 },
    { id: 'beheira', nameEn: 'Beheira (Damanhour)', nameAr: 'البحيرة', fee: 95 },
    { id: 'kafrelsheikh', nameEn: 'Kafr El Sheikh', nameAr: 'كفر الشيخ', fee: 95 },
    { id: 'damietta', nameEn: 'Damietta', nameAr: 'دمياط', fee: 95 },
    { id: 'portsaid', nameEn: 'Port Said', nameAr: 'بورسعيد', fee: 95 },
    { id: 'ismailia', nameEn: 'Ismailia', nameAr: 'الإسماعيلية', fee: 95 },
    { id: 'suez', nameEn: 'Suez', nameAr: 'السويس', fee: 95 },
    { id: 'fayoum', nameEn: 'Fayoum', nameAr: 'الفيوم', fee: 100 },
    { id: 'benisuef', nameEn: 'Beni Suef', nameAr: 'بني سويف', fee: 100 },
    { id: 'minya', nameEn: 'Minya', nameAr: 'المنيا', fee: 110 },
    { id: 'asyut', nameEn: 'Asyut', nameAr: 'أسيوط', fee: 110 },
    { id: 'sohag', nameEn: 'Sohag', nameAr: 'سوهاج', fee: 110 },
    { id: 'qena', nameEn: 'Qena', nameAr: 'قنا', fee: 120 },
    { id: 'luxor', nameEn: 'Luxor', nameAr: 'الأقصر', fee: 120 },
    { id: 'aswan', nameEn: 'Aswan', nameAr: 'أسوان', fee: 120 },
    { id: 'redsea', nameEn: 'Red Sea (Hurghada)', nameAr: 'البحر الأحمر', fee: 125 },
    { id: 'matrouh', nameEn: 'Matrouh', nameAr: 'مطروح', fee: 125 },
    { id: 'southsinai', nameEn: 'South Sinai (Sharm)', nameAr: 'جنوب سيناء', fee: 130 },
    { id: 'northsinai', nameEn: 'North Sinai', nameAr: 'شمال سيناء', fee: 130 },
    { id: 'newvalley', nameEn: 'New Valley', nameAr: 'الوادي الجديد', fee: 135 },
  ],
};

// Exact Crewneck Catalog — Sizes: M, L, XL, 2XL
window.CREATIVE_PRODUCTS = [
  {
    id: 'melting-chrome',
    sku: 'CR-01',
    nameEn: 'Melting Chrome Crewneck',
    nameAr: 'كرونيك Melting Chrome',
    price: 950,
    compareAt: 1250,
    cost: 600,
    category: ['front-back', 'graphic'],
    badgeEn: 'NEW',
    badgeAr: 'جديد',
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
    stock: { M: 6, L: 3, XL: 4, '2XL': 2 },
    featured: 1,
    isNew: true,
    active: true,
  },
  {
    id: 'project-self',
    sku: 'CR-02',
    nameEn: 'Project Self Destruction Crewneck',
    nameAr: 'كرونيك Project Self Destruction',
    price: 950,
    compareAt: 1200,
    cost: 600,
    category: ['front-back', 'graphic'],
    badgeEn: 'NEW',
    badgeAr: 'جديد',
    badgeType: 'default',
    gsm: '420 GSM',
    fitEn: 'Boxy Oversized',
    fitAr: 'بوكسي أوفرسايز',
    printEn: 'Front + Back + Dual Sleeves',
    printAr: 'أمام + خلف + الأكمام',
    frontImg: 'assets/products/project-self-front.webp',
    backImg: 'assets/products/project-self-back.webp',
    descEn: 'Four-way graphic statement featuring distressed silhouettes up front, script star emblem on the back, and raw numeric sleeve detailing.',
    descAr: 'طباعة متكاملة على 4 جهات: أمامية مع خلفية "I Mess My Self" ونجمة داكنة، وأكمام مطبوعة بأرقام وتفاصيل جرافيك.',
    stock: { M: 3, L: 2, XL: 2, '2XL': 1 },
    featured: 2,
    isNew: true,
    active: true,
  },
  {
    id: 'usa-army',
    sku: 'CR-03',
    nameEn: 'U.S.A. Army Crest Crewneck',
    nameAr: 'كرونيك U.S.A. Army',
    price: 950,
    compareAt: 1150,
    cost: 600,
    category: ['graphic'],
    badgeEn: 'NEW',
    badgeAr: 'جديد',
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
    stock: { M: 0, L: 2, XL: 2, '2XL': 1 },
    featured: 3,
    isNew: true,
    active: true,
  },
  {
    id: 'cyber-tribal',
    sku: 'CR-04',
    nameEn: 'Cyber Tribal Crewneck',
    nameAr: 'كرونيك Cyber Tribal',
    price: 950,
    compareAt: 1150,
    cost: 600,
    category: ['minimal', 'graphic'],
    badgeEn: 'NEW',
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
    stock: { M: 7, L: 6, XL: 5, '2XL': 3 },
    featured: 4,
    isNew: true,
    active: true,
  },
  {
    id: 'never-luck',
    sku: 'CR-05',
    nameEn: "It's Never Luck Crewneck",
    nameAr: "كرونيك It's Never Luck",
    price: 950,
    compareAt: 1150,
    cost: 600,
    category: ['graphic', 'minimal'],
    badgeEn: 'LIMITED',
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
    stock: { M: 4, L: 4, XL: 3, '2XL': 2 },
    featured: 5,
    isNew: false,
    active: true,
  },
  {
    id: 'lets-fight',
    sku: 'CR-06',
    nameEn: "No More Talk / Let's Fight",
    nameAr: "كرونيك Let's Fight",
    price: 950,
    compareAt: null,
    cost: 600,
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
    stock: { M: 6, L: 5, XL: 4, '2XL': 3 },
    featured: 6,
    isNew: false,
    active: true,
  },
  {
    id: 'num-786',
    sku: 'CR-07',
    nameEn: '7.86 Washed Crewneck',
    nameAr: 'كرونيك 7.86 مينيمال',
    price: 950,
    compareAt: null,
    cost: 600,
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
    stock: { M: 5, L: 5, XL: 4, '2XL': 2 },
    featured: 7,
    isNew: false,
    active: true,
  },
  {
    id: 'vco-310',
    sku: 'CR-08',
    nameEn: 'VCO 310 Seal (Back Print)',
    nameAr: 'كرونيك VCO 310',
    price: 950,
    compareAt: 1200,
    cost: 600,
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
    stock: { M: 3, L: 2, XL: 1, '2XL': 0 },
    featured: 8,
    isNew: false,
    active: true,
  },
  {
    id: 'apex-skull',
    sku: 'CR-09',
    nameEn: 'Department Skull Archive',
    nameAr: 'كرونيك Department Skull',
    price: 950,
    compareAt: null,
    cost: 600,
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
    descEn: 'Archive drop piece with distressed motorsport crest on the back and halftone skull graphics on both sleeves.',
    descAr: 'قطعة من الأرشيف بشعار رياضي متآكل على الظهر وتفاصيل جماجم على الكمين.',
    stock: { M: 0, L: 0, XL: 0, '2XL': 0 },
    featured: 9,
    isNew: false,
    active: true,
  },
];

// Official CREATIVE Crewneck Size Chart (from brand spec image)
// Measurements may vary by ± 1–2 cm
window.CREATIVE_SIZE_CHART = [
  { size: 'M', length: '64', width: '60', heightRange: '160–172 cm', weightRange: '55–70 kg' },
  { size: 'L', length: '66', width: '62', heightRange: '170–180 cm', weightRange: '68–82 kg' },
  { size: 'XL', length: '68', width: '64', heightRange: '178–188 cm', weightRange: '80–95 kg' },
  { size: '2XL', length: '70', width: '66', heightRange: '185–200 cm', weightRange: '92–115 kg' },
];

// Verified Egyptian customer feedback
window.CREATIVE_REVIEWS = [
  { name: 'Youssef Tarek', city: 'Cairo', rating: 5, item: 'Melting Chrome (L)', text: 'The 420 GSM weight genuinely surprised me. Boxy fit sits right at the waist and the chrome back print feels thick, not cheap vinyl.' },
  { name: 'Mariam Hassan', city: 'Alexandria', rating: 5, item: '2-Pack Bundle', text: 'Grabbed the DUO pack with my brother for LE 1,750. Arrived in 2 days, clean packaging, washed cold with zero fade.' },
  { name: 'Karim Adel', city: 'New Cairo', rating: 5, item: 'U.S.A. Army Crest (XL)', text: 'Been following since 20k on IG — every drop gets sharper. Ordered COD, checked the piece at the door, instant keep.' },
  { name: 'Omar Sherif', city: 'Giza', rating: 5, item: 'TRIO Box (3-Pack)', text: 'Best deal in Egyptian streetwear right now. 3 heavy crewnecks for LE 2,500 with free shipping — unbeatable quality.' },
];

/* Auto-merge Admin Panel local overrides (v2 schema: 27 governorates · M–2XL · 2/3/4 bundles) */
(function () {
  try {
    var savedCfg = localStorage.getItem('cr_store_config_v2');
    if (savedCfg) {
      var parsedCfg = JSON.parse(savedCfg);
      if (parsedCfg && typeof parsedCfg === 'object') {
        var merged = Object.assign({}, window.CREATIVE_CONFIG, parsedCfg);
        // Guard against stale governorate list or missing bundle tiers
        if (!Array.isArray(merged.governorates) || merged.governorates.length < 20) {
          merged.governorates = window.CREATIVE_CONFIG.governorates;
        }
        if (!merged.bundleDeals || !merged.bundleDeals[2] || !merged.bundleDeals[3] || !merged.bundleDeals[4]) {
          merged.bundleDeals = window.CREATIVE_CONFIG.bundleDeals;
        }
        window.CREATIVE_CONFIG = merged;
      }
    }
    var savedCat = localStorage.getItem('cr_catalog_v2');
    if (savedCat) {
      var parsedCat = JSON.parse(savedCat);
      if (Array.isArray(parsedCat) && parsedCat.length > 0 && parsedCat[0].stock && '2XL' in parsedCat[0].stock) {
        window.CREATIVE_PRODUCTS = parsedCat.filter(function (p) { return p && p.active !== false; });
      }
    }
  } catch (e) {}
})();
