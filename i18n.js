// Site wording in four languages (Lumou standard). Hebrew is the default (BRAND.lang).
// Russian and Arabic were written by Claude and need a native-speaker pass before a real launch.
// Language order: ?lang= → saved choice (siteLang) → the brand's default. The <head> script sets lang/dir before paint.
window.LANGS = { he: "עברית", en: "English", ru: "Русский", ar: "العربية" };
window.RTL = ["he", "ar"];
window.I18N = {
  he: {
    skip: "דילוג לתוכן", nav_label: "ראשי", nav_menu: "התפריט", nav_platters: "מגשי אירוח", nav_branches: "הסניפים", signin: "כניסה",
    lang_label: "שפה", motion_stop: "עצירת תנועה", motion_play: "הפעלת תנועה",
    brand_name: "טאבון הצועני", tagline: "בית מאפה וקפה",
    film_label: "הסיפור של הטאבון", scroll: "גללו",
    c1_k: "מנת הדגל שלנו", c1_t: "סמבוסק בעבודת יד.", c1_p: "בצק סמבוסק אמיתי, רך ואוורירי, גבינות עשירות ותיבול מדויק. נעשה ביד, כל יום מחדש.", c1_cta: "לסמבוסקים",
    c2_k: "נאפה במקום", c2_t: "שכבות של פריכות.", c2_p: "בורקס, קרואסונים ורוגעלך יוצאים מהתנור לאורך כל היום, חמים ופריכים.", c2_cta: "למאפים",
    c3_k: "אחת אחת, ביד", c3_t: "לחמניות שכולם אוהבים.", c3_p: "קשר, אצבע, כוסמין, סובין וחיטה מלאה. גדולות, אווריריות ועשויות בעבודת יד.", c3_cta: "ללחמים ולחמניות",
    c4_k: "מהטאבון אליכם", c4_t: "יוצא חם מהאש.", c4_p: "מעל 20 שנות ניסיון באפייה מהלב, בתל מונד, בצורן ובקדימה.", c4_cta: "לסניפים",
    tabun_k: "מאז ועד היום", tabun_t: "20 שנה מול האש.", tabun_p: "זה מה שאנחנו יודעים ועושים הכי טוב: חומרי הגלם הטובים ביותר, אנשים מוכשרים ונתינה אינסופית. כל מה שיוצא מהטאבון נאפה במקום, כל בוקר מ-6:00.",
    plat_k: "למשרד ולאירועים", plat_t: "מגשי אירוח.", plat_p: "כריכים, מאפים, קרואסונים ממולאים וסלטים, חלביים ומוכנים להגשה. לישיבות, לארוחות צוות, לאורחים במשרד ולהרמת כוסית.", plat_cta: "להזמנת מגש",
    menu_title: "התפריט", menu_lead: "הכל נאפה במקום, לאורך כל היום.", filter_label: "סינון לפי קטגוריה", all: "הכל",
    cat: { sambusak: "סמבוסקים", pastries: "מאפים", breads: "חלות ולחמים", cakes: "עוגות וקינוחים", platters: "מגשי אירוח" },
    order_call: "להזמנה בטלפון", order_wa: "להזמנה בוואטסאפ", close: "סגירה", empty: "התפריט מתעדכן.",
    wa_msg: "שלום, אשמח להזמין: {item}",
    values_title: "בטאבון הצועני מתחייבים",
    v1_t: "ניקיון ללא פשרות", v1_p: "הכי נקי, הכי טרי, הכי טעים.",
    v2_t: "שעות נוחות", v2_p: "פתוחים 6 ימים בשבוע מ-6:00 בבוקר.",
    v3_t: "מעשר וקהילה", v3_p: "חלק מרכזי בקהילות תל מונד, צורן וקדימה.",
    v4_t: "יושר ואמינות", v4_p: "משלמים על המוצר נטו, בלי משקל האריזה.",
    v5_t: "כשרות בד״צ", v5_p: "הסניפים והמפעל כשרים וסגורים בשבת.",
    v6_t: "איכות וטריות", v6_p: "חומרי הגלם הטובים ביותר בשוק.",
    branches_title: "הסניפים", branches_lead: "שלושה סניפים, מאפייה אחת.",
    city: { telmond: "תל מונד", tzoran: "צורן", kadima: "קדימה" },
    directions: "ניווט", new_tab: "(נפתח בכרטיסייה חדשה)", call: "התקשרו", email: "דוא״ל", hours: "שעות פתיחה",
    days: { "Sun – Fri": "א׳ – ו׳", Sat: "שבת", "from 06:00": "מ-06:00", Closed: "סגור" },
    foot_note: "כשר בהשגחת הבד״צ. סגור בשבת.", a11y_link: "הצהרת נגישות", admin_link: "ניהול האתר", credits: "הצילומים: טאבון הצועני",
    social: "רשתות חברתיות",
  },
  en: {
    skip: "Skip to content", nav_label: "Main", nav_menu: "Menu", nav_platters: "Platters", nav_branches: "Branches", signin: "Sign in",
    lang_label: "Language", motion_stop: "Stop motion", motion_play: "Play motion",
    brand_name: "Tabun Hatzoani", tagline: "Bakery & café",
    film_label: "The tabun's story", scroll: "Scroll",
    c1_k: "Our signature", c1_t: "Sambusak, made by hand.", c1_p: "Real sambusak dough, soft and airy, rich cheeses and careful seasoning. Made by hand, fresh every day.", c1_cta: "See the sambusak",
    c2_k: "Baked on site", c2_t: "Layer upon flaky layer.", c2_p: "Bourekas, croissants and rugelach come out of the oven all day long, warm and crisp.", c2_cta: "See the pastries",
    c3_k: "One by one, by hand", c3_t: "Rolls everyone loves.", c3_p: "Knot, finger, spelt, bran and wholewheat. Big, airy and shaped by hand.", c3_cta: "See breads and rolls",
    c4_k: "From the tabun to you", c4_t: "Hot from the fire.", c4_p: "More than 20 years of baking from the heart, in Tel Mond, Tzoran and Kadima.", c4_cta: "Find a branch",
    tabun_k: "Then and now", tabun_t: "20 years at the fire.", tabun_p: "This is what we know and do best: the finest ingredients, talented people and endless giving. Everything from the tabun is baked on site, every morning from 6:00.",
    plat_k: "For the office and events", plat_t: "Party platters.", plat_p: "Sandwiches, pastries, filled croissants and salads, dairy and ready to serve. For meetings, team lunches, office guests and toasts.", plat_cta: "Order a platter",
    menu_title: "The menu", menu_lead: "Everything is baked on site, all day long.", filter_label: "Filter by category", all: "All",
    cat: { sambusak: "Sambusak", pastries: "Pastries", breads: "Challah & bread", cakes: "Cakes & desserts", platters: "Platters" },
    order_call: "Order by phone", order_wa: "Order on WhatsApp", close: "Close", empty: "The menu is being updated.",
    wa_msg: "Hello, I would like to order: {item}",
    values_title: "Our promise",
    v1_t: "Spotless, always", v1_p: "The cleanest, the freshest, the tastiest.",
    v2_t: "Early hours", v2_p: "Open 6 days a week from 6:00 in the morning.",
    v3_t: "Community", v3_p: "A central part of Tel Mond, Tzoran and Kadima.",
    v4_t: "Honest pricing", v4_p: "You pay for the product only, never the packaging weight.",
    v5_t: "Badatz kosher", v5_p: "Branches and bakery are kosher and closed on Shabbat.",
    v6_t: "Quality and freshness", v6_p: "The best ingredients on the market.",
    branches_title: "Branches", branches_lead: "Three branches, one bakery.",
    city: { telmond: "Tel Mond", tzoran: "Tzoran", kadima: "Kadima" },
    directions: "Directions", new_tab: "(opens in a new tab)", call: "Call", email: "Email", hours: "Opening hours",
    days: { "Sun – Fri": "Sun – Fri", Sat: "Sat", "from 06:00": "from 06:00", Closed: "Closed" },
    foot_note: "Kosher under Badatz supervision. Closed on Shabbat.", a11y_link: "Accessibility statement", admin_link: "Site admin", credits: "Photos: Tabun Hatzoani",
    social: "Social media",
  },
  ru: {
    skip: "Перейти к содержимому", nav_label: "Главное меню", nav_menu: "Меню", nav_platters: "Подносы", nav_branches: "Филиалы", signin: "Вход",
    lang_label: "Язык", motion_stop: "Остановить анимацию", motion_play: "Включить анимацию",
    brand_name: "Табун ха-Цоани", tagline: "Пекарня и кафе",
    film_label: "История табуна", scroll: "Листайте",
    c1_k: "Наше фирменное блюдо", c1_t: "Самбусак ручной работы.", c1_p: "Настоящее тесто, мягкое и воздушное, сытные сыры и точные специи. Ручная работа, свежий каждый день.", c1_cta: "К самбусакам",
    c2_k: "Печём на месте", c2_t: "Слой за хрустящим слоем.", c2_p: "Бурекасы, круассаны и рогалики выходят из печи весь день, тёплые и хрустящие.", c2_cta: "К выпечке",
    c3_k: "Одна за другой, руками", c3_t: "Булочки, которые любят все.", c3_p: "Узелок, пальчик, полба, отруби и цельное зерно. Большие, воздушные, слепленные вручную.", c3_cta: "К хлебу и булочкам",
    c4_k: "Из табуна к вам", c4_t: "Горячее, прямо с огня.", c4_p: "Более 20 лет выпечки от души в Тель-Монде, Цоране и Кадиме.", c4_cta: "К филиалам",
    tabun_k: "Тогда и сейчас", tabun_t: "20 лет у огня.", tabun_p: "Это то, что мы умеем лучше всего: лучшие продукты, талантливые люди и бесконечная отдача. Всё из табуна печётся на месте, каждое утро с 6:00.",
    plat_k: "Для офиса и праздников", plat_t: "Подносы для гостей.", plat_p: "Сэндвичи, выпечка, круассаны с начинкой и салаты, молочные и готовые к подаче. Для встреч, обедов команды, гостей и тостов.", plat_cta: "Заказать поднос",
    menu_title: "Меню", menu_lead: "Всё печётся на месте, весь день.", filter_label: "Фильтр по категории", all: "Всё",
    cat: { sambusak: "Самбусак", pastries: "Выпечка", breads: "Халы и хлеб", cakes: "Торты и десерты", platters: "Подносы" },
    order_call: "Заказать по телефону", order_wa: "Заказать в WhatsApp", close: "Закрыть", empty: "Меню обновляется.",
    wa_msg: "Здравствуйте, хочу заказать: {item}",
    values_title: "Наши обязательства",
    v1_t: "Безупречная чистота", v1_p: "Самое чистое, самое свежее, самое вкусное.",
    v2_t: "Удобные часы", v2_p: "Открыты 6 дней в неделю с 6:00 утра.",
    v3_t: "Община", v3_p: "Важная часть Тель-Монда, Цорана и Кадимы.",
    v4_t: "Честность", v4_p: "Вы платите только за продукт, без веса упаковки.",
    v5_t: "Кашрут Бадац", v5_p: "Филиалы и пекарня кошерные и закрыты в шабат.",
    v6_t: "Качество и свежесть", v6_p: "Лучшие продукты на рынке.",
    branches_title: "Филиалы", branches_lead: "Три филиала, одна пекарня.",
    city: { telmond: "Тель-Монд", tzoran: "Цоран", kadima: "Кадима" },
    directions: "Маршрут", new_tab: "(откроется в новой вкладке)", call: "Позвонить", email: "Эл. почта", hours: "Часы работы",
    days: { "Sun – Fri": "Вс – Пт", Sat: "Сб", "from 06:00": "с 06:00", Closed: "Закрыто" },
    foot_note: "Кошерно под надзором Бадац. Закрыто в шабат.", a11y_link: "Заявление о доступности", admin_link: "Управление сайтом", credits: "Фото: Табун ха-Цоани",
    social: "Соцсети",
  },
  ar: {
    skip: "تخطَّ إلى المحتوى", nav_label: "القائمة الرئيسية", nav_menu: "القائمة", nav_platters: "صواني الضيافة", nav_branches: "الفروع", signin: "دخول",
    lang_label: "اللغة", motion_stop: "إيقاف الحركة", motion_play: "تشغيل الحركة",
    brand_name: "طابون هتسوعاني", tagline: "مخبز ومقهى",
    film_label: "حكاية الطابون", scroll: "مرّروا",
    c1_k: "طبقنا المميز", c1_t: "سمبوسك صنع يدوي.", c1_p: "عجينة سمبوسك حقيقية، طرية وهشّة، أجبان غنية وتتبيل دقيق. صنع يدوي، طازج كل يوم.", c1_cta: "إلى السمبوسك",
    c2_k: "يُخبز في المكان", c2_t: "طبقات من القرمشة.", c2_p: "بوريكاس وكرواسون وروغلاخ تخرج من الفرن طوال اليوم، ساخنة ومقرمشة.", c2_cta: "إلى المعجنات",
    c3_k: "واحدة تلو الأخرى، باليد", c3_t: "خبز يحبه الجميع.", c3_p: "عقدة، إصبع، حنطة، نخالة وقمح كامل. كبيرة وهشّة ومشكّلة باليد.", c3_cta: "إلى الخبز",
    c4_k: "من الطابون إليكم", c4_t: "ساخن من النار.", c4_p: "أكثر من 20 عامًا من الخَبز من القلب، في تل موند وتسوران وكديما.", c4_cta: "إلى الفروع",
    tabun_k: "منذ ذلك الحين", tabun_t: "20 عامًا أمام النار.", tabun_p: "هذا ما نعرفه ونتقنه: أفضل المكونات، أناس موهوبون وعطاء بلا حدود. كل ما يخرج من الطابون يُخبز في المكان، كل صباح من الساعة 6:00.",
    plat_k: "للمكتب والمناسبات", plat_t: "صواني الضيافة.", plat_p: "سندويشات، معجنات، كرواسون محشو وسلطات، بالأجبان وجاهزة للتقديم. للاجتماعات ووجبات الفريق وضيوف المكتب.", plat_cta: "اطلبوا صينية",
    menu_title: "القائمة", menu_lead: "كل شيء يُخبز في المكان طوال اليوم.", filter_label: "التصفية حسب الفئة", all: "الكل",
    cat: { sambusak: "سمبوسك", pastries: "معجنات", breads: "حلا وخبز", cakes: "كعك وحلويات", platters: "صواني ضيافة" },
    order_call: "اطلبوا بالهاتف", order_wa: "اطلبوا عبر واتساب", close: "إغلاق", empty: "القائمة قيد التحديث.",
    wa_msg: "مرحبًا، أود أن أطلب: {item}",
    values_title: "التزامنا",
    v1_t: "نظافة بلا مساومة", v1_p: "الأنظف، الأطزج، الألذّ.",
    v2_t: "ساعات مريحة", v2_p: "مفتوح 6 أيام في الأسبوع من 6:00 صباحًا.",
    v3_t: "المجتمع", v3_p: "جزء أساسي من تل موند وتسوران وكديما.",
    v4_t: "الصدق والأمانة", v4_p: "تدفعون ثمن المنتج فقط، دون وزن العبوة.",
    v5_t: "كشروت بداتس", v5_p: "الفروع والمخبز كوشير ومغلقة يوم السبت.",
    v6_t: "الجودة والطزاجة", v6_p: "أفضل المكونات في السوق.",
    branches_title: "الفروع", branches_lead: "ثلاثة فروع، مخبز واحد.",
    city: { telmond: "تل موند", tzoran: "تسوران", kadima: "كديما" },
    directions: "الاتجاهات", new_tab: "(يُفتح في علامة تبويب جديدة)", call: "اتصلوا", email: "البريد الإلكتروني", hours: "ساعات العمل",
    days: { "Sun – Fri": "الأحد – الجمعة", Sat: "السبت", "from 06:00": "من 06:00", Closed: "مغلق" },
    foot_note: "كوشير بإشراف بداتس. مغلق يوم السبت.", a11y_link: "بيان إمكانية الوصول", admin_link: "إدارة الموقع", credits: "الصور: طابون هتسوعاني",
    social: "شبكات التواصل",
  },
};

(function () {
  const q = new URLSearchParams(location.search).get("lang");
  let saved = null; try { saved = localStorage.getItem("siteLang"); } catch {}
  const pick = [q, saved, (window.BRAND && window.BRAND.lang) || "he"].find((l) => l && window.I18N[l]);
  window.LANG = pick;
  window.t = (key, vars) => {
    const get = (L) => key.split(".").reduce((o, k) => (o ? o[k] : undefined), window.I18N[L]);
    const v = get(window.LANG) ?? get("he") ?? key;
    return typeof v === "string" && vars ? v.replace(/\{(\w+)\}/g, (_, k) => vars[k] ?? "") : v;
  };
  window.setLang = (l) => {
    try { localStorage.setItem("siteLang", l); } catch {}
    const u = new URL(location.href); u.searchParams.delete("lang");
    location.replace(u.toString());
  };
  // apply text: data-t (text), data-ta="attr:key;attr:key"
  window.applyI18n = (root = document) => {
    document.documentElement.lang = window.LANG;
    document.documentElement.dir = window.RTL.includes(window.LANG) ? "rtl" : "ltr";
    root.querySelectorAll("[data-t]").forEach((el) => (el.textContent = window.t(el.dataset.t)));
    root.querySelectorAll("[data-ta]").forEach((el) => el.dataset.ta.split(";").forEach((p) => { const [a, k] = p.split(":"); el.setAttribute(a, window.t(k)); }));
    const sel = document.getElementById("langSel");
    if (sel && !sel.options.length) {
      sel.innerHTML = Object.entries(window.LANGS).map(([k, v]) => `<option value="${k}" lang="${k}">${v}</option>`).join("");
      sel.onchange = () => window.setLang(sel.value);
    }
    if (sel) sel.value = window.LANG;
  };
})();
