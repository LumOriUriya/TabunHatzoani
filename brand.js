// Everything brand-specific lives here. Tabun Hatzoani (Tel Mond, Tzoran, Kadima): Uriya's neighbour, name and
// details used at his request (2026-12-13). Facts come from the bakery's own site, tabunhatzoani.com.
// The admin's "Site settings" (tabun_hatzoani.settings) override name / phone / whatsapp / email / branches / hours.
window.BRAND = {
  id: "tabun-hatzoani",
  schema: "tabun_hatzoani",
  bucket: "tabun-hatzoani",
  lang: "he",                 // default language; the switcher offers he/en/ru/ar
  phone: "09-7968968",
  whatsapp: "",               // digits with country code, e.g. 972501234567; empty = call the phone
  email: "tabunhatzoani@gmail.com",
  // [city key, street]. Keys are translated in i18n.js (city.*); street text is shown as given.
  branches: [
    ["telmond", "השקד 1, תל מונד"],
    ["tzoran", "מרכז רוטשטיין, צורן"],
    ["kadima", "החשמל 21, אזור התעשייה קדימה"],
  ],
  hours: [["Sun – Fri", "from 06:00"], ["Sat", "Closed"]],
  instagram: "https://www.instagram.com/tabunhatzoani/",
  facebook: "https://www.facebook.com/tabunhatzoani/",
};
