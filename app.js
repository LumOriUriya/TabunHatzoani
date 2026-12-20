(function () {
  const B = window.BRAND, L = window.LANG, t = window.t, root = document.documentElement;
  const $ = (id) => document.getElementById(id);
  const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const locale = { he: "he-IL", en: "en-US", ru: "ru-RU", ar: "en-US" }[L];
  const sb = window.supabase ? window.supabase.createClient(window.DB.url, window.DB.key) : null;
  let items = window.PRODUCTS.slice(), cat = "all", lastFocus = null;

  // name/description in the current language; untranslated Hebrew keeps lang="he" for screen readers
  function tr(p) {
    if (L === "he") return { name: p.name, desc: p.desc || "", lang: "" };
    const x = !p.tr_db && window.PRODUCT_TR[L]?.[p.id];
    const name = p["name_" + L] || (x && x[0]), desc = p["desc_" + L] || (x && x[1]);
    return { name: name || p.name, desc: desc || p.desc || "", lang: name ? "" : "he" };
  }
  const langAttr = (x) => (x.lang ? ` lang="he" dir="rtl"` : "");
  const tel = () => "tel:" + B.phone.replace(/[^\d+]/g, "").replace(/^0/, "+972");

  // ---------- brand + settings (DB settings override brand.js; cached for the next visit) ----------
  function applyBrand() {
    $("brList").innerHTML = (B.branches || []).map(([city, street, local]) => {
      const name = t("city." + city) !== "city." + city ? t("city." + city) : city;
      const shown = (L !== "he" && local && local[L]) || street, heb = L !== "he" && shown === street;
      return `<li><h3>${esc(name)}</h3><p${heb ? ' lang="he" dir="rtl"' : ""}>${esc(shown)}</p>
        <a class="pill light" href="https://www.google.com/maps/search/?api=1&query=${encodeURIComponent("טאבון הצועני " + street)}" target="_blank" rel="noopener">${esc(t("directions"))}<span class="sr"> ${esc(name)} ${esc(t("new_tab"))}</span></a></li>`;
    }).join("");
    const day = (d) => t("days." + d) !== "days." + d ? t("days." + d) : d;
    $("hours").innerHTML = (B.hours || []).map(([d, h]) => `<div><dt>${esc(day(d))}</dt><dd>${esc(day(h))}</dd></div>`).join("");
    // phone numbers stay in brand.js / settings but are not shown until the bakery asks (client, 2026-12-17)
    $("mailBtn").href = "mailto:" + B.email; $("mailBtn").innerHTML = `${esc(t("email"))}: <bdi dir="ltr">${esc(B.email)}</bdi>`;
    $("social").innerHTML = [["Instagram", B.instagram], ["Facebook", B.facebook]].filter(([, u]) => u)
      .map(([n, u]) => `<a href="${esc(u)}" target="_blank" rel="noopener" lang="en" dir="ltr">${n}<span class="sr"> ${esc(t("new_tab"))}</span></a>`).join("");
    setOrder($("platCta"), t("cat.platters"));
    document.title = `${t("brand_name")} · ${t("tagline")}`;
  }
  // order links: WhatsApp with the item named; without WhatsApp, the branches (no phone numbers on screen for now)
  function setOrder(a, item, label) {
    if (B.whatsapp) {
      a.href = `https://wa.me/${B.whatsapp}?text=${encodeURIComponent(t("wa_msg", { item }))}`; a.target = "_blank"; a.rel = "noopener";
      if (label) a.textContent = t("order_wa");
    } else if (B.showPhone && B.phone) { a.href = tel(); a.removeAttribute("target"); if (label) a.textContent = t("order_call"); }
    else { a.href = "#branches"; a.removeAttribute("target"); if (label) a.textContent = t("c5_cta"); }
  }
  const cacheKey = "brand:" + B.id;
  try { Object.assign(B, JSON.parse(localStorage.getItem(cacheKey) || "{}")); } catch {}
  window.applyI18n();
  applyBrand();
  $("year").textContent = new Date().getFullYear();

  // ---------- phones and tablets (<=900px): logo + menu link + one menu button; links, language, motion and sign-in live in the sheet ----------
  (function sheet() {
    const btn = $("menuBtn"), sh = $("sheet"), top = $("top"), tools = top.querySelector(".tools"), call = $("topCta");
    const nav = top.querySelector("nav"), mq = matchMedia("(max-width: 900px)");
    const parts = [nav, tools.querySelector('label[for="langSel"]'), $("langSel"), $("motionBtn"), tools.querySelector(".signin")];
    const row = document.createElement("div"); row.className = "sheet-row";
    const set = (open) => { btn.setAttribute("aria-expanded", String(open)); sh.hidden = !open; };
    function place() {
      if (mq.matches) { sh.insertBefore(nav, sh.firstChild); parts.slice(1).forEach((n) => row.appendChild(n)); sh.appendChild(row); }
      else { set(false); top.insertBefore(nav, tools); parts.slice(1).forEach((n) => tools.insertBefore(n, call)); }
    }
    btn.onclick = (e) => { e.stopPropagation(); const open = sh.hidden; set(open); if (open) sh.querySelector("a, button, select").focus(); };
    sh.addEventListener("click", (e) => { if (e.target.closest("nav a")) set(false); });
    document.addEventListener("click", (e) => { if (!sh.hidden && !sh.contains(e.target) && !btn.contains(e.target)) set(false); });
    document.addEventListener("keydown", (e) => { if (e.key === "Escape" && !sh.hidden) { set(false); btn.focus(); } });
    mq.addEventListener("change", place); place();
  })();

  // ---------- motion control (one button stops the film, particles and reveals) ----------
  function syncMotion() {
    const on = root.dataset.motion === "on";
    $("motionBtn").setAttribute("aria-pressed", String(!on));
    $("motionLbl").textContent = on ? t("motion_stop") : t("motion_play");
    $("motionBtn").title = $("motionLbl").textContent;
    window.Film?.still();
    document.querySelectorAll("#chapters a").forEach((a) => (on ? (a.tabIndex = -1) : a.removeAttribute("tabindex")));
    if (on) { root.style.removeProperty("--hbg"); $("top").classList.remove("solid"); }
    window.Hero?.sync();
  }
  $("motionBtn").onclick = () => {
    root.dataset.motion = root.dataset.motion === "on" ? "off" : "on";
    try { localStorage.setItem("siteMotion", root.dataset.motion); } catch {}
    syncMotion();
  };
  syncMotion();

  // reveal on scroll
  const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }), { rootMargin: "0px 0px -10% 0px" });
  document.querySelectorAll(".reveal").forEach((el) => io.observe(el));

  // ---------- menu ----------
  function renderFilters() {
    const present = window.CATEGORIES.filter((k) => items.some((p) => p.category === k));
    if (cat !== "all" && !present.includes(cat)) cat = "all";
    $("filters").innerHTML = [["all", t("all")], ...present.map((k) => [k, t("cat." + k)])]
      .map(([k, l]) => `<button type="button" data-cat="${k}" aria-pressed="${k === cat}">${esc(l)}</button>`).join("");
  }
  function renderGrid() {
    const list = items.filter((p) => cat === "all" || p.category === cat);
    $("grid").innerHTML = list.map((p) => {
      const x = tr(p);
      return `<li class="card"><div class="ph"><img src="${esc(p.images?.[0] || "")}" alt="" loading="lazy" /></div>
        <p class="cat">${esc(t("cat." + p.category))}</p>
        <h3><button type="button" class="card-link" data-id="${p.id}"${langAttr(x)}>${esc(x.name)}</button></h3>
        <p class="meta"${langAttr(x)}>${esc(x.desc)}</p></li>`;
    }).join("") || `<li class="empty">${esc(t("empty"))}</li>`;
  }
  function render() { renderFilters(); renderGrid(); }
  $("filters").onclick = (e) => {
    const b = e.target.closest("button[data-cat]"); if (!b) return;
    cat = b.dataset.cat; render(); $("filters").querySelector(`[data-cat="${cat}"]`).focus();
  };
  // film / chapter links that point at a category open the menu filtered
  document.addEventListener("click", (e) => {
    const a = e.target.closest("a[data-cat]"); if (!a || !a.dataset.cat) return;
    cat = a.dataset.cat; render();
  });

  // ---------- product dialog ----------
  const money = (n) => (n == null || n === "" ? "" : "₪" + Number(n).toLocaleString(locale));
  function open(p, from) {
    lastFocus = from;
    const x = tr(p);
    $("itemImg").src = p.images?.[0] || "";
    $("itemCat").textContent = t("cat." + p.category);
    $("itemName").textContent = x.name;
    $("itemDesc").textContent = x.desc;
    [$("itemName"), $("itemDesc")].forEach((el) => (x.lang ? (el.lang = "he", el.dir = "rtl") : (el.removeAttribute("lang"), el.removeAttribute("dir"))));
    $("itemPrice").textContent = money(p.price);
    setOrder($("orderBtn"), p.name, true);
    $("itemDlg").showModal();
  }
  $("grid").onclick = (e) => {
    const b = e.target.closest(".card-link"); if (!b) return;
    open(items.find((p) => String(p.id) === b.dataset.id), b);
  };
  $("itemClose").onclick = () => $("itemDlg").close();
  $("orderBtn").addEventListener("click", () => { if ($("orderBtn").getAttribute("href").startsWith("#")) { lastFocus = null; $("itemDlg").close(); } });
  $("itemDlg").addEventListener("click", (e) => { if (e.target === $("itemDlg")) $("itemDlg").close(); });
  $("itemDlg").addEventListener("close", () => lastFocus?.focus());
  render();

  // ---------- live data from the DB (falls back to the built-in menu) ----------
  if (sb) {
    sb.schema(B.schema).from("products").select("*").eq("active", true).order("sort").order("id").then(({ data, error }) => {
      if (error || !data?.length) return;
      items = data.map((r) => ({ ...r, images: r.images || [], tr_db: true })); render();
    });
    sb.schema(B.schema).from("settings").select("data").eq("id", 1).maybeSingle().then(({ data }) => {
      if (!data?.data) return;
      const d = Object.fromEntries(Object.entries(data.data).filter(([, v]) => v && (!Array.isArray(v) || v.length)));
      Object.assign(B, d); localStorage.setItem(cacheKey, JSON.stringify(d)); applyBrand();
    });
  }
})();
