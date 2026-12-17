// Everything brand-specific lives here. Tabun Hatzoani (Tel Mond, Tzoran, Kadima): Uriya's neighbour, name and
// details used at his request (2026-12-13). Facts come from the bakery's own site, tabunhatzoani.com.
// The admin's "Site settings" (tabun_hatzoani.settings) override name / phone / whatsapp / email / branches / hours.
window.BRAND = {
  id: "tabun-hatzoani",
  schema: "tabun_hatzoani",
  bucket: "tabun-hatzoani",
  lang: "he",                 // default language; the switcher offers he/en/ru/ar
  phone: "09-7968968",
  showPhone: false,           // the bakery asked for no phone numbers on the site for now (2026-12-17); data kept for later
  whatsapp: "",               // digits with country code, e.g. 972501234567; empty = call the phone
  email: "tabunhatzoani@gmail.com",
  // [city key, street in Hebrew, street per language]. Keys are translated in i18n.js (city.*).
  branches: [
    ["telmond", "השקד 1, תל מונד", { en: "1 HaShaked St, Tel Mond", ru: "ул. ха-Шакед 1, Тель-Монд", ar: "شارع هشاكيد 1، تل موند" }],
    ["tzoran", "מרכז רוטשטיין, צורן", { en: "Rothstein Center, Tzoran", ru: "Центр Ротштейн, Цоран", ar: "مركز روتشتاين، تسوران" }],
    ["kadima", "החשמל 21, אזור התעשייה קדימה", { en: "21 HaHashmal St, Kadima industrial zone", ru: "ул. ха-Хашмаль 21, промзона Кадимы", ar: "شارع هحشمال 21، المنطقة الصناعية في كاديما" }],
  ],
  hours: [["Sun – Fri", "from 06:00"], ["Sat", "Closed"]],
  instagram: "https://www.instagram.com/tabunhatzoani/",
  facebook: "https://www.facebook.com/tabunhatzoani/",
};
