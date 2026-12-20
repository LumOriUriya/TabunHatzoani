// "LumOU DB" (Supabase). The anon key is public by design; writes are blocked by RLS except for LumOriUriya@gmail.com.
window.DB = {
  url: "https://hjlxuihsfsmnypzvrpwr.supabase.co",
  key: "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImhqbHh1aWhzZnNtbnlwenZycHdyIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTYzMTUwMjMsImV4cCI6MjExMTg5MTAyM30.Y1mDdNGX3MtqXDED7kO2zLrP9juIHU2zxB2YaG1a4V4",
};

// menu categories (labels per language in i18n.js → cat.*)
window.CATEGORIES = ["sambusak", "pastries", "breads", "cakes", "platters"];

// The hero film (2026-12-20, "וידאו נקודה"): the client's full 20 s cookie film plays as one ordinary muted looping
// <video> from page open (film/hero/hero-d|m.mp4, poster = frame 0). Nothing depends on scrolling. at = the second each
// chapter's text takes over; bg/ink = that chapter's studio colour (the page samples the live frame for the exact tone).
window.HERO = [
  { key: "m1", at: 0, bg: "#F4E6D2", ink: "#2A1A10", soft: "#6A5140", go: "#menu", cat: "cakes" },
  { key: "m2", at: 3.4, bg: "#3A2418", ink: "#F4EADB", soft: "#D8C3A8", go: "#menu", cat: "cakes" },
  { key: "m3", at: 6.6, bg: "#C7864C", ink: "#1E0E04", soft: "#2A1408", go: "#menu", cat: "cakes" },
  { key: "m4", at: 11.6, bg: "#F2E4D0", ink: "#2A1A10", soft: "#6A5140", go: "#menu", cat: "cakes" },
  { key: "m5", at: 17.5, bg: "#3A2418", ink: "#F4EADB", soft: "#D8C3A8", go: "#menu", cat: "cakes" },
];

// The pastry chapters: ordinary full-screen sections, one product each on its studio colour.
// img = the bakery's own photo with the background removed (bgremove.js); the food itself is untouched.
// clip = a real-footage loop (AI video image-to-video from this very cut-out on its chapter colour, film/clip/<key>-d|m.mp4)
// placed over the photo: l/t/w/h in % of the photo box (steam room above). It plays as a normal muted looping video while
// the section is on screen. w = how wide the product sits on desktop (vw); text = i18n keys c<n>_*.
window.STORY = [
  { key: "c2", clip: { l: -12.00, t: -60.16, w: 124.00, h: 182.22 }, img: "img/film/sambusak.webp", bg: "#EFDFC5", ink: "#2A1A10", soft: "#6A5140", w: 42, tilt: -6, go: "#menu", cat: "sambusak", split: true, puff: 0.5, size3d: 3.9 },
  { key: "c3", clip: { l: -12.00, t: -65.34, w: 124.00, h: 189.62 }, img: "img/film/bourekas.webp", bg: "#E3C79F", ink: "#2A1A10", soft: "#5A4231", w: 38, tilt: 5, go: "#menu", cat: "pastries", puff: 0.5, size3d: 3.4 },
  { key: "c4", clip: { l: -62.65, t: -60.00, w: 225.30, h: 182.00 }, img: "img/film/rolls.webp", bg: "#D2A46F", ink: "#24160C", soft: "#47301E", w: 17, tilt: -3, go: "#menu", cat: "breads", bounce: true, puff: 0.7, size3d: 1.7 },
  // cut: the photo's own cropped end faces the screen edge and fades into the backdrop, so the bread sits whole inside the
  // frame (no longer cut off by the edge, 2026-12-18); imgM = mirrored for RTL layouts. bg: the cut-out holds deepen from
  // cream (c2) through sand and golden to a deep toast crust (c5) as the items bake.
  { key: "c5", clip: { l: -12.00, t: -70.85, w: 124.00, h: 197.50 }, img: "img/film/sambusak2-c.webp", imgM: "img/film/sambusak2-cm.webp", cut: true, bg: "#5E3A20", ink: "#F4EADB", soft: "#E6D3BB", w: 44, tilt: -3, go: "#branches", embers: true, split: true, puff: 0.55, size3d: 5.2 },
];

// Built-in menu: shown until the products table exists in the DB (and if the DB cannot be reached).
// Hebrew is the source text; translations are in PRODUCT_TR. Photos: the bakery's own (tabunhatzoani.com).
window.PRODUCTS = [
  { id: 1, sort: 1, category: "sambusak", name: "סמבוסק בולגרית", desc: "בצק סמבוסק אמיתי, רך ואוורירי, במילוי גבינה בולגרית. בעבודת יד, כל יום מחדש.", images: ["img/menu/sambusak-bulgarit.webp"] },
  { id: 2, sort: 2, category: "sambusak", name: "סמבוסק פיצה", desc: "נאפה על הלבנים, מול האש של הטאבון.", images: ["img/menu/sambusak-pizza.webp"] },
  { id: 3, sort: 3, category: "sambusak", name: "סמבוסק צהובה, בולגרית וזיתים", desc: "גבינה צהובה, גבינה בולגרית וזיתים ירוקים. אפשר גם קפוא לאפייה בבית: 6 דקות ב-250 מעלות.", images: ["img/menu/sambusak-house.webp"] },
  { id: 4, sort: 4, category: "pastries", name: "מאפי הבית", desc: "מתוקים ומלוחים: קרואסונים, רוגעלך, בורקס גבינה ובורקס תפוחי אדמה. נאפים במקום לאורך כל היום.", images: ["img/menu/pastries.webp"] },
  { id: 5, sort: 5, category: "pastries", name: "בורקס פינוקים", desc: "בורקס פרימיום, פריך ומלא עד הסוף.", images: ["img/menu/bourekas.webp"] },
  { id: 6, sort: 6, category: "breads", name: "חלות לשבת", desc: "בעבודת יד, אווריריות וקלועות. גם כוסמין, חיטה מלאה וסובין.", images: ["img/menu/challot.webp"] },
  { id: 7, sort: 7, category: "breads", name: "חלת כוסמין", desc: "חלה קלועה מקמח כוסמין.", images: ["img/menu/challah-spelt.webp"] },
  { id: 8, sort: 8, category: "breads", name: "לחמי מחמצת", desc: "כוסמין, קמח מלא, שיפון, שיפון אגוזים, דגנים, אפריקאי וצרפתי.", images: ["img/menu/sourdough.webp"] },
  { id: 9, sort: 9, category: "breads", name: "בייגל רומני קלוי", desc: "בייגל רומני עם שומשום, קלוי בתנור.", images: ["img/menu/bagel.webp"] },
  { id: 10, sort: 10, category: "breads", name: "פיתה זעתר על לבנים", desc: "פיתה בעבודת יד עם זעתר, אפויה על לבנים.", images: ["img/menu/zaatar.webp"] },
  { id: 11, sort: 11, category: "cakes", name: "עוגות יום הולדת", desc: "קטנות וגדולות, חלביות ופרווה.", images: ["img/menu/cake-birthday.webp"] },
  { id: 12, sort: 12, category: "cakes", name: "עוגות אישיות", desc: "עוגה אישית ליד הקפה.", images: ["img/menu/cake-personal.webp"] },
  { id: 13, sort: 13, category: "cakes", name: "קינוחים", desc: "מקרונים, כדורי שוקולד, דונאטס וקאפקייקס.", images: ["img/menu/desserts.webp"] },
  { id: 14, sort: 14, category: "platters", name: "מגש כריכים", desc: "לחמניות הבית במילויים חלביים, לישיבות, לארוחות צוות ולאירועים.", images: ["img/menu/platter.webp"] },
  { id: 15, sort: 15, category: "platters", name: "מגש קרואסונים ממולאים", desc: "קרואסוני חמאה ממולאים, מוכנים להגשה.", images: ["img/menu/platter-croissant.webp"] },
];

// Menu translations by product id: [name, description]. Items added later in the admin show in Hebrew
// (marked lang="he") until translated. Russian and Arabic need a native-speaker pass before a real launch.
window.PRODUCT_TR = {
  en: {
    1: ["Bulgarian cheese sambusak", "Real sambusak dough, soft and airy, filled with Bulgarian cheese. Made by hand, fresh every day."],
    2: ["Pizza sambusak", "Baked on the bricks, in front of the tabun's fire."],
    3: ["Yellow cheese, Bulgarian cheese and olive sambusak", "Yellow cheese, Bulgarian cheese and green olives. Also sold frozen to bake at home: 6 minutes at 250°C."],
    4: ["House pastries", "Sweet and savoury: croissants, rugelach, cheese bourekas and potato bourekas. Baked on site all day."],
    5: ["Premium bourekas", "Flaky and filled to the edge."],
    6: ["Shabbat challot", "Handmade, airy and braided. Also spelt, wholewheat and bran."],
    7: ["Spelt challah", "A braided challah made with spelt flour."],
    8: ["Sourdough breads", "Spelt, wholewheat, rye, rye and walnut, multigrain, African and French."],
    9: ["Toasted Romanian bagel", "A Romanian sesame bagel, toasted in the oven."],
    10: ["Za'atar pita on the bricks", "A handmade pita with za'atar, baked on bricks."],
    11: ["Birthday cakes", "Small and large, dairy and non-dairy (parve)."],
    12: ["Individual cakes", "A cake for one, next to your coffee."],
    13: ["Desserts", "Macarons, chocolate balls, doughnuts and cupcakes."],
    14: ["Sandwich platter", "Our rolls with dairy fillings, for meetings, team lunches and events."],
    15: ["Filled croissant platter", "Filled butter croissants, ready to serve."],
  },
  ru: {
    1: ["Самбусак с болгарской брынзой", "Настоящее тесто для самбусака, мягкое и воздушное, с начинкой из болгарской брынзы. Ручная работа, свежий каждый день."],
    2: ["Самбусак «Пицца»", "Выпекается на кирпичах, перед огнём табуна."],
    3: ["Самбусак с жёлтым сыром, брынзой и оливками", "Жёлтый сыр, болгарская брынза и зелёные оливки. Есть замороженный для выпечки дома: 6 минут при 250°C."],
    4: ["Домашняя выпечка", "Сладкая и солёная: круассаны, рогалики, бурекасы с сыром и с картофелем. Печём на месте весь день."],
    5: ["Бурекасы премиум", "Хрустящие и с начинкой до самого края."],
    6: ["Халы к шабату", "Ручной работы, воздушные и плетёные. Также из полбы, цельнозерновые и с отрубями."],
    7: ["Хала из полбы", "Плетёная хала из полбяной муки."],
    8: ["Хлеб на закваске", "Полба, цельное зерно, рожь, рожь с орехами, злаки, африканский и французский."],
    9: ["Румынский бейгл", "Румынский бейгл с кунжутом, подрумяненный в печи."],
    10: ["Пита с заатаром на кирпичах", "Пита ручной работы с заатаром, выпеченная на кирпичах."],
    11: ["Торты на день рождения", "Маленькие и большие, молочные и парве."],
    12: ["Порционные пирожные", "Пирожное к вашему кофе."],
    13: ["Десерты", "Макаруны, шоколадные шарики, пончики и капкейки."],
    14: ["Поднос с сэндвичами", "Наши булочки с молочными начинками: для встреч, обедов команды и праздников."],
    15: ["Поднос круассанов с начинкой", "Сливочные круассаны с начинкой, готовые к подаче."],
  },
  ar: {
    1: ["سمبوسك بالجبنة البلغارية", "عجينة سمبوسك حقيقية، طرية وهشّة، محشوة بالجبنة البلغارية. صنع يدوي، طازج كل يوم."],
    2: ["سمبوسك بيتزا", "يُخبز على الطوب، أمام نار الطابون."],
    3: ["سمبوسك بالجبنة الصفراء والبلغارية والزيتون", "جبنة صفراء، جبنة بلغارية وزيتون أخضر. متوفر أيضًا مجمّدًا للخبز في البيت: 6 دقائق على 250 درجة."],
    4: ["معجنات البيت", "حلوة ومالحة: كرواسون، روغلاخ، بوريكاس بالجبنة وبالبطاطا. تُخبز في المكان طوال اليوم."],
    5: ["بوريكاس فاخر", "مقرمش ومحشو حتى الأطراف."],
    6: ["خبز الحلا للسبت", "صنع يدوي، هشّ ومجدول. يتوفر أيضًا من الحنطة والقمح الكامل والنخالة."],
    7: ["حلا من الحنطة", "حلا مجدولة من طحين الحنطة."],
    8: ["خبز العجين المخمّر", "حنطة، قمح كامل، جاودار، جاودار بالجوز، حبوب، أفريقي وفرنسي."],
    9: ["بيغل روماني محمّص", "بيغل روماني بالسمسم، محمّص في الفرن."],
    10: ["فطيرة زعتر على الطوب", "فطيرة صنع يدوي بالزعتر، مخبوزة على الطوب."],
    11: ["كعكات عيد الميلاد", "صغيرة وكبيرة، بالحليب وبدون حليب."],
    12: ["كعكات فردية", "كعكة لشخص واحد بجانب قهوتك."],
    13: ["حلويات", "ماكرون، كرات شوكولاتة، دونات وكب كيك."],
    14: ["صينية سندويشات", "خبزنا بحشوات الأجبان، للاجتماعات ووجبات الفريق والمناسبات."],
    15: ["صينية كرواسون محشو", "كرواسون بالزبدة محشو، جاهز للتقديم."],
  },
};
