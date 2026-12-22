// The pastry chapters (2026-12-22, client: "למה זה לא וידאו רגיל פשוט"): ordinary sections one after another, never tied to
// the scroll position. Each chapter holds the bakery's cut-out photo with its real-footage loop over it (an ordinary muted
// looping <video>, poster = its first frame), and its text, CTA, counter and chapter bars beside it.
// Videos: one shared IntersectionObserver starts the download a screen ahead (preload="auto"), a second one plays on entry
// and pauses on exit. Phones get the 720 px files. Motion off (top-bar button or prefers-reduced-motion): posters only.
window.Film = (function () {
  const S = window.STORY, n = S.length, t = window.t;
  const $ = (id) => document.getElementById(id);
  const root = document.documentElement;
  const hex = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
  const lum = (h) => hex(h).reduce((a, v, i) => a + v * [0.299, 0.587, 0.114][i], 0) / 255;
  const dark = (c) => lum(c.bg) < 0.4;
  const K = (i) => S[i].key || `c${i + 1}`;
  const src = (c) => (c.imgM && root.dir === "rtl" ? c.imgM : c.img);
  const motionOn = () => root.dataset.motion === "on";
  const phone = matchMedia("(max-width: 900px)");
  const CV = "2";

  // ---------- build ----------
  $("chapters").innerHTML = S.map((c, i) => {
    const ink = dark(c) ? "#F3E6D3" : c.ink, soft = dark(c) ? "#F3E6D3" : c.soft;
    const bars = S.map((_, j) => `<i style="--fill:${j <= i ? 1 : 0}"></i>`).join("");
    const clip = c.clip ? `<video class="clip" muted loop playsinline preload="none" aria-hidden="true" tabindex="-1" disablepictureinpicture
        poster="film/clip/${K(i)}-poster.webp?v=${CV}" data-d="film/clip/${K(i)}-d.mp4?v=${CV}" data-m="film/clip/${K(i)}-m.mp4?v=${CV}"
        style="left:${c.clip.l}%;top:${c.clip.t}%;width:${c.clip.w}%;height:${c.clip.h}%;-webkit-mask-image:url(film/clip/${K(i)}-mask.png?v=1);mask-image:url(film/clip/${K(i)}-mask.png?v=1)"></video>` : "";
    return `<li class="chap${dark(c) ? " on-dark" : ""}${c.embers ? " embers" : ""}" id="ch-${K(i)}" data-i="${i}" style="--film-bg:${c.bg};--ink:${ink};--soft:${soft}">
      <div class="prod${c.cut ? " cut" : ""}" style="--tilt:${c.tilt || 0};--w:${c.w}vw;--wm:${Math.min(86, c.w * 1.9)}vw" aria-hidden="true"><img src="${src(c)}" alt="" loading="lazy" decoding="async" />${clip}<span class="floor"></span></div>
      <div class="copy"><p class="kicker">${t(`${K(i)}_k`)}</p><h2 class="t">${t(`${K(i)}_t`)}</h2><p class="p">${t(`${K(i)}_p`)}</p>
        <a class="pill cta" href="${c.go}" data-cat="${c.cat || ""}">${t(`${K(i)}_cta`)}</a></div>
      <p class="index" dir="ltr" aria-hidden="true">0${i + 1} — 0${n}</p>
      <p class="rail" aria-hidden="true">${bars}</p>
      ${i === 0 ? `<p class="hint" aria-hidden="true"><span>${t("scroll")}</span><i></i></p>` : ""}
    </li>`;
  }).join("");
  const chaps = [...$("chapters").children];

  // ---------- videos ----------
  const vids = [...$("chapters").querySelectorAll("video.clip")];
  vids.forEach((v) => { v.muted = true; v.defaultMuted = true; });
  const want = new Set();
  function setSrc(v) {
    const s = phone.matches ? v.dataset.m : v.dataset.d;
    if (v.dataset.on === s) return false;
    v.dataset.on = s; v.src = s; return true;
  }
  function start(v) {
    if (!motionOn() || !want.has(v)) return;
    if (v.readyState < 3) { if (!v._wait) { v._wait = 1; v.addEventListener("canplay", () => { v._wait = 0; start(v); }, { once: true }); } return; }
    const pr = v.play(); if (pr && pr.catch) pr.catch(() => {});
  }
  function warm(v) { if (!motionOn()) return; v.preload = "auto"; if (setSrc(v)) v.load(); }
  const near = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) warm(e.target); }), { rootMargin: "100% 0px" });
  const seen = new IntersectionObserver((es) => es.forEach((e) => {
    const v = e.target;
    if (e.isIntersecting) { want.add(v); warm(v); start(v); } else { want.delete(v); v.pause(); }
  }), { threshold: 0.1 });
  vids.forEach((v) => { near.observe(v); seen.observe(v); });
  phone.addEventListener("change", () => vids.forEach((v) => { if (v.dataset.on) { warm(v); start(v); } }));

  // ---------- header colour: the chapter under it ----------
  function header() {
    if (window.Hero && window.Hero.inView()) return;           // hero.js colours the header while the hero is under it
    const c = chaps.find((el) => { const r = el.getBoundingClientRect(); return r.top <= 40 && r.bottom > 40; });
    if (c && motionOn()) {
      const d = S[+c.dataset.i];
      root.style.setProperty("--hbg", d.bg); root.style.setProperty("--ink", dark(d) ? "#F3E6D3" : d.ink);
      $("top").classList.remove("solid");
    } else { root.style.setProperty("--hbg", "#F7F1E7"); root.style.setProperty("--ink", "#2A1A10"); $("top").classList.add("solid"); }
  }
  addEventListener("scroll", header, { passive: true });

  // ---------- motion switch ----------
  function still() {
    if (motionOn()) vids.forEach((v) => { if (want.has(v)) { warm(v); start(v); } });
    else vids.forEach((v) => v.pause());
    header();
  }
  still();
  return { still, jump: (cat) => cat,
    clip: () => vids.map((v) => ({ src: v.currentSrc, t: +v.currentTime.toFixed(2), playing: !v.paused })) };
})();
