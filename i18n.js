// Site wording in four languages (Lumou standard). Hebrew is the default (BRAND.lang).
// Russian and Arabic were written by Claude and need a native-speaker pass before a real launch.
// Language order: ?lang= → saved choice (siteLang) → the brand's default. The <head> script sets lang/dir before paint.
window.LANGS = { he: "עברית", en: "English", ru: "Русский", ar: "العربية" };
window.RTL = ["he", "ar"];
window.I18N = {
  he: {
    skip: "דילוג לתוכן", nav_label: "ראשי", nav_menu: "התפריט", nav_platters: "מגשי אירוח", nav_branches: "הסניפים", signin: "כניסה", menu_open: "תפריט האתר",
    lang_label: "שפה", motion_stop: "עצירת תנועה", motion_play: "הפעלת תנועה",
    brand_name: "טאבון הצועני", tagline: "בית מאפה וקפה",
    film_label: "הסיפור של הטאבון", scroll: "גללו",
    m1_k: "עוגיות הבית", m1_t: "נוצרה להימס.", m1_p: "בצק חמאה זהוב שנאפה כל בוקר בטאבון. רכה מבפנים, פריכה בשוליים.", m1_cta: "לעוגיות",
    m2_k: "שוקולד מריר", m2_t: "לב כהה.", m2_p: "קוביית שוקולד מריר נוחתת על עוגייה חמה ומתחילה להימס.", m2_cta: "לעוגיות",
    m3_k: "מרשמלו", m3_t: "קלוי בדיוק.", m3_p: "מרשמלו רך שנצלה עד שהקצה מתקרמל.", m3_cta: "לעוגיות",
    m4_k: "שכבה על שכבה", m4_t: "סגורה בין שתי עוגיות.", m4_p: "עוגייה, שוקולד, מרשמלו, ועוד עוגייה שסוגרת מלמעלה.", m4_cta: "לעוגיות",
    m5_k: "ביס אחד", m5_t: "להרגיש את הנמס.", m5_p: "הכול נלחץ, השוקולד נוזל והמרשמלו נמתח. ככה זה כשזה חם.", m5_cta: "לעוגיות",
    c1_k: "מהתנור, הרגע", c1_t: "עוגייה שנשברת נכון.", c1_p: "בצק חמאה אפוי זהוב, שוקולד צ׳יפס שעוד נמס. מגוון עוגיות מתוקות ומלוחות, כל יום מחדש.", c1_cta: "לעוגיות",
    c2_k: "מנת הדגל שלנו", c2_t: "סמבוסק בעבודת יד.", c2_p: "בצק סמבוסק אמיתי, רך ואוורירי, גבינות עשירות ותיבול מדויק. נעשה ביד, כל יום מחדש.", c2_cta: "לסמבוסקים",
    c3_k: "נאפה במקום", c3_t: "שכבות של פריכות.", c3_p: "בורקס, קרואסונים ורוגעלך יוצאים מהתנור לאורך כל היום, חמים ופריכים.", c3_cta: "למאפים",
    c4_k: "אחת אחת, ביד", c4_t: "לחמניות שכולם אוהבים.", c4_p: "קשר, אצבע, כוסמין, סובין וחיטה מלאה. גדולות, אווריריות ועשויות בעבודת יד.", c4_cta: "ללחמים ולחמניות",
    c5_k: "מהטאבון אליכם", c5_t: "יוצא חם מהאש.", c5_p: "מעל 20 שנות ניסיון באפייה מהלב, בתל מונד, בצורן ובקדימה.", c5_cta: "לסניפים",
    tabun_k: "מאז ועד היום", tabun_t: "20 שנה מול האש.", tabun_p: "זה מה שאנחנו יודעים ועושים הכי טוב: חומרי הגלם הטובים ביותר, אנשים מוכשרים ונתינה אינסופית. כל מה שיוצא מהטאבון נאפה במקום, כל בוקר מ-6:00.",
    plat_k: "למשרד ולאירועים", plat_t: "מגשי אירוח.", plat_p: "כריכים, מאפים, קרואסונים ממולאים וסלטים, חלביים ומוכנים להגשה. לישיבות, לארוחות צוות, לאורחים במשרד ולהרמת כוסית.", plat_cta: "להזמנת מגש",
    menu_title: "התפריט", menu_lead: "הכל נאפה במקום, לאורך כל היום.", filter_label: "סינון לפי קטגוריה", all: "הכל",
    cat: { sambusak: "סמבוסקים", pastries: "מאפים", breads: "חלות ולחמים", cakes: "עוגות וקינוחים", platters: "מגשי אירוח" },
    order_call: "להזמנה בטלפון", order_wa: "להזמנה בוואטסאפ", close: "סגירה", empty: "התפריט מתעדכן.",
    wa_msg: "שלום, אשמח להזמין: {item}",
    values_title: "בטאבון הצועני מתחייבים",
    v1_t: "מטבח נקי, כל יום", v1_p: "המטבח והדלפקים מנוקים בכל יום, בכל שלושת הסניפים.",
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
    skip: "Skip to content", nav_label: "Main", nav_menu: "Menu", nav_platters: "Platters", nav_branches: "Branches", signin: "Sign in", menu_open: "Site menu",
    lang_label: "Language", motion_stop: "Stop motion", motion_play: "Play motion",
    brand_name: "Tabun Hatzoani", tagline: "Bakery & café",
    film_label: "The tabun's story", scroll: "Scroll",
    m1_k: "House cookies", m1_t: "Made to melt.", m1_p: "Golden butter dough baked every morning in the tabun. Soft inside, crisp at the edges.", m1_cta: "See the cookies",
    m2_k: "Dark chocolate", m2_t: "Dark at heart.", m2_p: "A block of dark chocolate lands on a warm cookie and starts to melt.", m2_cta: "See the cookies",
    m3_k: "Marshmallow", m3_t: "Toasted to perfection.", m3_p: "A soft marshmallow, torched until the top caramelises.", m3_cta: "See the cookies",
    m4_k: "Layer on layer", m4_t: "Sealed between two cookies.", m4_p: "Cookie, chocolate, marshmallow, and one more cookie to close it.", m4_cta: "See the cookies",
    m5_k: "One bite", m5_t: "Feel the melt.", m5_p: "Pressed together, the chocolate runs and the marshmallow stretches. That is how it should be, warm.", m5_cta: "See the cookies",
    c1_k: "Out of the oven, just now", c1_t: "A cookie that breaks right.", c1_p: "Golden butter dough, chocolate chips still melting. Sweet and savoury cookies, fresh every day.", c1_cta: "See the cookies",
    c2_k: "Our signature", c2_t: "Sambusak, made by hand.", c2_p: "Real sambusak dough, soft and airy, rich cheeses and careful seasoning. Made by hand, fresh every day.", c2_cta: "See the sambusak",
    c3_k: "Baked on site", c3_t: "Layer upon flaky layer.", c3_p: "Bourekas, croissants and rugelach come out of the oven all day long, warm and crisp.", c3_cta: "See the pastries",
    c4_k: "One by one, by hand", c4_t: "Rolls everyone loves.", c4_p: "Knot, finger, spelt, bran and wholewheat. Big, airy and shaped by hand.", c4_cta: "See breads and rolls",
    c5_k: "From the tabun to you", c5_t: "Hot from the fire.", c5_p: "More than 20 years of baking from the heart, in Tel Mond, Tzoran and Kadima.", c5_cta: "Find a branch",
    tabun_k: "Then and now", tabun_t: "20 years at the fire.", tabun_p: "This is what we know and do best: the finest ingredients, talented people and endless giving. Everything from the tabun is baked on site, every morning from 6:00.",
    plat_k: "For the office and events", plat_t: "Party platters.", plat_p: "Sandwiches, pastries, filled croissants and salads, dairy and ready to serve. For meetings, team lunches, office guests and toasts.", plat_cta: "Order a platter",
    menu_title: "The menu", menu_lead: "Everything is baked on site, all day long.", filter_label: "Filter by category", all: "All",
    cat: { sambusak: "Sambusak", pastries: "Pastries", breads: "Challah & bread", cakes: "Cakes & desserts", platters: "Platters" },
    order_call: "Order by phone", order_wa: "Order on WhatsApp", close: "Close", empty: "The menu is being updated.",
    wa_msg: "Hello, I would like to order: {item}",
    values_title: "Our promise",
    v1_t: "A clean kitchen, every day", v1_p: "Kitchen and counters are cleaned every day, in all three branches.",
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
    skip: "Перейти к содержимому", nav_label: "Главное меню", nav_menu: "Меню", nav_platters: "Подносы", nav_branches: "Филиалы", signin: "Вход", menu_open: "Меню сайта",
    lang_label: "Язык", motion_stop: "Остановить анимацию", motion_play: "Включить анимацию",
    brand_name: "Табун ха-Цоани", tagline: "Пекарня и кафе",
    film_label: "История табуна", scroll: "Листайте",
    m1_k: "Домашнее печенье", m1_t: "Создано, чтобы таять.", m1_p: "Золотистое сливочное тесто, каждое утро из табуна. Мягкое внутри, хрустящее по краям.", m1_cta: "К печенью",
    m2_k: "Тёмный шоколад", m2_t: "Тёмное сердце.", m2_p: "Кусок тёмного шоколада ложится на тёплое печенье и начинает таять.", m2_cta: "К печенью",
    m3_k: "Маршмеллоу", m3_t: "Обжарено идеально.", m3_p: "Мягкий маршмеллоу, обжаренный до карамельной корочки.", m3_cta: "К печенью",
    m4_k: "Слой за слоем", m4_t: "Между двумя печеньями.", m4_p: "Печенье, шоколад, маршмеллоу и ещё одно печенье сверху.", m4_cta: "К печенью",
    m5_k: "Один укус", m5_t: "Почувствуй, как тает.", m5_p: "Всё сжимается, шоколад течёт, маршмеллоу тянется. Так и должно быть, пока тёплое.", m5_cta: "К печенью",
    c1_k: "Только из печи", c1_t: "Печенье, которое ломается правильно.", c1_p: "Золотистое сливочное тесто, шоколадные капли ещё тают. Сладкое и солёное печенье, свежее каждый день.", c1_cta: "К печенью",
    c2_k: "Наше фирменное блюдо", c2_t: "Самбусак ручной работы.", c2_p: "Настоящее тесто, мягкое и воздушное, сытные сыры и точные специи. Ручная работа, свежий каждый день.", c2_cta: "К самбусакам",
    c3_k: "Печём на месте", c3_t: "Слой за хрустящим слоем.", c3_p: "Бурекасы, круассаны и рогалики выходят из печи весь день, тёплые и хрустящие.", c3_cta: "К выпечке",
    c4_k: "Одна за другой, руками", c4_t: "Булочки, которые любят все.", c4_p: "Узелок, пальчик, полба, отруби и цельное зерно. Большие, воздушные, слепленные вручную.", c4_cta: "К хлебу и булочкам",
    c5_k: "Из табуна к вам", c5_t: "Горячее, прямо с огня.", c5_p: "Более 20 лет выпечки от души в Тель-Монде, Цоране и Кадиме.", c5_cta: "К филиалам",
    tabun_k: "Тогда и сейчас", tabun_t: "20 лет у огня.", tabun_p: "Это то, что мы умеем лучше всего: лучшие продукты, талантливые люди и бесконечная отдача. Всё из табуна печётся на месте, каждое утро с 6:00.",
    plat_k: "Для офиса и праздников", plat_t: "Подносы для гостей.", plat_p: "Сэндвичи, выпечка, круассаны с начинкой и салаты, молочные и готовые к подаче. Для встреч, обедов команды, гостей и тостов.", plat_cta: "Заказать поднос",
    menu_title: "Меню", menu_lead: "Всё печётся на месте, весь день.", filter_label: "Фильтр по категории", all: "Всё",
    cat: { sambusak: "Самбусак", pastries: "Выпечка", breads: "Халы и хлеб", cakes: "Торты и десерты", platters: "Подносы" },
    order_call: "Заказать по телефону", order_wa: "Заказать в WhatsApp", close: "Закрыть", empty: "Меню обновляется.",
    wa_msg: "Здравствуйте, хочу заказать: {item}",
    values_title: "Наши обязательства",
    v1_t: "Чистая кухня каждый день", v1_p: "Кухню и прилавки моют каждый день во всех трёх точках.",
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
    skip: "تخطَّ إلى المحتوى", nav_label: "القائمة الرئيسية", nav_menu: "القائمة", nav_platters: "صواني الضيافة", nav_branches: "الفروع", signin: "دخول", menu_open: "قائمة الموقع",
    lang_label: "اللغة", motion_stop: "إيقاف الحركة", motion_play: "تشغيل الحركة",
    brand_name: "طابون هتسوعاني", tagline: "مخبز ومقهى",
    film_label: "حكاية الطابون", scroll: "مرّروا",
    m1_k: "كوكيز البيت", m1_t: "صُنعت لتذوب.", m1_p: "عجينة زبدة ذهبية تُخبز كل صباح في الطابون. طرية من الداخل، مقرمشة على الأطراف.", m1_cta: "إلى الكوكيز",
    m2_k: "شوكولاتة داكنة", m2_t: "قلب داكن.", m2_p: "قطعة شوكولاتة داكنة تهبط على كوكيز دافئة وتبدأ بالذوبان.", m2_cta: "إلى الكوكيز",
    m3_k: "مارشميلو", m3_t: "محمّص بإتقان.", m3_p: "مارشميلو طري يُحمّص حتى يتكرمل سطحه.", m3_cta: "إلى الكوكيز",
    m4_k: "طبقة فوق طبقة", m4_t: "بين قطعتَي كوكيز.", m4_p: "كوكيز، شوكولاتة، مارشميلو، وكوكيز أخرى تغلقها من الأعلى.", m4_cta: "إلى الكوكيز",
    m5_k: "قضمة واحدة", m5_t: "اشعر بالذوبان.", m5_p: "يُضغط كل شيء، تسيل الشوكولاتة ويتمدد المارشميلو. هكذا تكون وهي دافئة.", m5_cta: "إلى الكوكيز",
    c1_k: "من الفرن، الآن", c1_t: "كوكيز تنكسر كما يجب.", c1_p: "عجينة زبدة ذهبية، ورقائق شوكولاتة ما زالت تذوب. كوكيز حلوة ومالحة، طازجة كل يوم.", c1_cta: "إلى الكوكيز",
    c2_k: "طبقنا المميز", c2_t: "سمبوسك صنع يدوي.", c2_p: "عجينة سمبوسك حقيقية، طرية وهشّة، أجبان غنية وتتبيل دقيق. صنع يدوي، طازج كل يوم.", c2_cta: "إلى السمبوسك",
    c3_k: "يُخبز في المكان", c3_t: "طبقات من القرمشة.", c3_p: "بوريكاس وكرواسون وروغلاخ تخرج من الفرن طوال اليوم، ساخنة ومقرمشة.", c3_cta: "إلى المعجنات",
    c4_k: "واحدة تلو الأخرى، باليد", c4_t: "خبز يحبه الجميع.", c4_p: "عقدة، إصبع، حنطة، نخالة وقمح كامل. كبيرة وهشّة ومشكّلة باليد.", c4_cta: "إلى الخبز",
    c5_k: "من الطابون إليكم", c5_t: "ساخن من النار.", c5_p: "أكثر من 20 عامًا من الخَبز من القلب، في تل موند وتسوران وكديما.", c5_cta: "إلى الفروع",
    tabun_k: "منذ ذلك الحين", tabun_t: "20 عامًا أمام النار.", tabun_p: "هذا ما نعرفه ونتقنه: أفضل المكونات، أناس موهوبون وعطاء بلا حدود. كل ما يخرج من الطابون يُخبز في المكان، كل صباح من الساعة 6:00.",
    plat_k: "للمكتب والمناسبات", plat_t: "صواني الضيافة.", plat_p: "سندويشات، معجنات، كرواسون محشو وسلطات، بالأجبان وجاهزة للتقديم. للاجتماعات ووجبات الفريق وضيوف المكتب.", plat_cta: "اطلبوا صينية",
    menu_title: "القائمة", menu_lead: "كل شيء يُخبز في المكان طوال اليوم.", filter_label: "التصفية حسب الفئة", all: "الكل",
    cat: { sambusak: "سمبوسك", pastries: "معجنات", breads: "حلا وخبز", cakes: "كعك وحلويات", platters: "صواني ضيافة" },
    order_call: "اطلبوا بالهاتف", order_wa: "اطلبوا عبر واتساب", close: "إغلاق", empty: "القائمة قيد التحديث.",
    wa_msg: "مرحبًا، أود أن أطلب: {item}",
    values_title: "التزامنا",
    v1_t: "مطبخ نظيف كل يوم", v1_p: "يُنظَّف المطبخ والواجهات كل يوم في الفروع الثلاثة.",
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
