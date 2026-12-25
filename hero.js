// Hero (2026-12-20, client: "הוידאו בהתחלה תמיד"): the client's full 20 s cookie film plays as one ordinary muted looping
// <video> from page open, with no scrolling. The chapter text, the progress bars and the page colour follow the video's own
// clock (requestVideoFrameCallback), never the scroll. The pastry chapters below are plain looping videos too (chapters.js).
// Motion off (top-bar button or prefers-reduced-motion): no autoplay; the poster shows with a play button.
window.Hero = (function () {
  const H = window.HERO, t = window.t, n = H.length;
  const $ = (id) => document.getElementById(id);
  const root = document.documentElement, rtl = () => root.dir === "rtl";
  const hero = $("hero"), stage = $("heroStage"), vid = $("heroVideo"), cta = $("heroCta");
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  const isMobile = () => innerWidth <= 900;
  const motionOn = () => root.dataset.motion === "on";
  const hex = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
  const lin = (c) => { c /= 255; return c <= 0.04045 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4); };
  const L = (rgb) => 0.2126 * lin(rgb[0]) + 0.7152 * lin(rgb[1]) + 0.0722 * lin(rgb[2]);
  const ratio = (a, b) => { const x = L(a), y = L(b); return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05); };
  const rgbStr = (c) => `rgb(${c.map(Math.round).join(",")})`;
  // text colours that keep WCAG AA on whatever colour the film is showing right now
  const INKS = { dark: ["#2A1A10", "#1E0E04"], light: "#F3E6D3", softs: ["#6A5140", "#47301E", "#2A1408"] };
  function inksFor(bg) {
    const darkInk = INKS.dark.find((c) => ratio(hex(c), bg) >= 4.5) || INKS.dark[1];
    if (ratio(hex(INKS.light), bg) > ratio(hex(darkInk), bg)) return { ink: INKS.light, soft: INKS.light, dark: true };
    return { ink: darkInk, soft: INKS.softs.find((c) => ratio(hex(c), bg) >= 4.5) || darkInk, dark: false };
  }

  // ---------- hero: build ----------
  $("heroCopies").innerHTML = H.map((c) => `<div class="hcopy"><p class="kicker">${t(`${c.key}_k`)}</p><p class="t">${t(`${c.key}_t`)}</p><p class="p">${t(`${c.key}_p`)}</p></div>`).join("");
  $("heroText").innerHTML = H.map((c) => `<li><p>${t(`${c.key}_k`)}</p><p>${t(`${c.key}_t`)}</p><p>${t(`${c.key}_p`)}</p></li>`).join("");
  $("heroRail").innerHTML = H.map((c) => `<button type="button" aria-label="${t(`${c.key}_t`)}"></button>`).join("");
  const copies = [...$("heroCopies").children], rails = [...$("heroRail").children];
  $("heroRail").onclick = (e) => {                                  // a bar jumps the film to that chapter
    const b = e.target.closest("button"); if (!b) return;
    const i = rails.indexOf(b); try { vid.currentTime = H[i].at + 0.05; } catch (err) {}
    frame(H[i].at + 0.05);
  };

  // ---------- hero: source (desktop 1920 cut or the phone's portrait-friendly crop) ----------
  let set = "";
  function source() {
    const st = isMobile() ? "m" : "d"; if (st === set) return; set = st;
    const tm = vid.currentTime || 0, wasOn = !vid.paused;
    vid.poster = `film/hero/hero-${st}.webp?v=2`;
    vid.preload = motionOn() ? "auto" : "metadata"; vid.autoplay = motionOn();
    vid.src = `film/hero/hero-${st}.mp4?v=2`;
    if (tm) vid.addEventListener("loadedmetadata", () => { try { vid.currentTime = tm; } catch (e) {} }, { once: true });
    if (wasOn) play();
  }
  vid.muted = true; vid.defaultMuted = true; vid.setAttribute("muted", "");
  source(); addEventListener("resize", source);

  // ---------- hero: play / pause ----------
  let inView = true, waiting = false;
  const kick = () => { if (!waiting) return; waiting = false; ["pointerdown", "touchstart", "scroll", "keydown", "wheel"].forEach((ev) => removeEventListener(ev, kick)); play(); };
  function play() {
    if (!motionOn() || !inView) return;
    // play() before the first frames are buffered fires "waiting" (a visible stall): start once the browser can play through
    if (vid.readyState < 3) { if (!vid._wait) { vid._wait = 1; vid.addEventListener("canplay", () => { vid._wait = 0; play(); }, { once: true }); } return; }
    const pr = vid.play();
    if (pr && pr.catch) pr.catch(() => {                        // autoplay refused: start on the first touch, scroll or key
      if (waiting) return; waiting = true;
      ["pointerdown", "touchstart", "scroll", "keydown", "wheel"].forEach((ev) => addEventListener(ev, kick, { passive: true }));
    });
  }
  new IntersectionObserver((es) => es.forEach((e) => { inView = e.isIntersecting; if (inView) play(); else vid.pause(); }), { threshold: 0.05 }).observe(hero);
  $("heroPlay").onclick = () => $("motionBtn").click();        // same switch as the top-bar button

  // ---------- hero: follow the video clock ----------
  const px = document.createElement("canvas"); px.width = px.height = 1;
  const pg = px.getContext("2d", { willReadFrequently: true });
  let bg = hex(H[0].bg), active = -1;
  function sample() {                                          // the studio colour at the film's outer edge, averaged
    if (vid.readyState < 2 || !vid.videoWidth) return null;
    try {
      const w = vid.videoWidth, h = vid.videoHeight;
      pg.drawImage(vid, 0, h * 0.1, w * 0.04, h * 0.8, 0, 0, 1, 1);
      const d = pg.getImageData(0, 0, 1, 1).data; return [d[0], d[1], d[2]];
    } catch (e) { return null; }
  }
  function chapterAt(tm) { let i = 0; for (let k = 0; k < n; k++) if (tm >= H[k].at) i = k; return i; }
  function frame(tm) {
    const s = sample(); if (s) bg = s;
    if (s && tm > 0) stage.classList.add("live");            // real film frames are on screen: drop the still behind them
    const col = rgbStr(bg), ink = inksFor(bg);
    stage.style.setProperty("--film-bg", col);
    stage.style.setProperty("--cink", ink.ink); stage.style.setProperty("--csoft", ink.soft);
    // grey moments (between chapters) give no ink 4.5:1: a soft scrim on the text side only lifts or deepens the colour
    // behind the text just enough (dark scrim under light text, cream scrim under dark text)
    const sc = ink.dark ? [20, 12, 6] : [255, 248, 236], need = hex(ink.soft);
    let a = 0; while (a < 0.75 && ratio(need, bg.map((v, k) => v + (sc[k] - v) * a)) < 4.7) a += 0.05;
    stage.style.setProperty("--scrim", `rgba(${sc.join(",")},${a.toFixed(2)})`);
    stage.dataset.hbg = rgbStr(bg.map((v, k) => v + (sc[k] - v) * a));   // the header sits on the same lifted colour
    hero.style.setProperty("--hero-bg", col);
    const i = chapterAt(tm);
    if (i !== active) {
      active = i;
      copies.forEach((el, j) => el.classList.toggle("on", j === i));
      cta.textContent = t(`${H[i].key}_cta`); cta.href = H[i].go; cta.dataset.cat = H[i].cat || "";
      $("heroIndex").textContent = `0${i + 1} — 0${n}`;
      if (!isMobile()) stage.style.setProperty("--cta-y", copies[i].offsetHeight / 2 + 28 + "px");
    }
    const D = vid.duration || 20.17;
    rails.forEach((b, j) => { const a = H[j].at, z = j < n - 1 ? H[j + 1].at : D; b.style.setProperty("--fill", clamp((tm - a) / (z - a), 0, 1).toFixed(3)); });
    header();
  }
  const rvfc = "requestVideoFrameCallback" in HTMLVideoElement.prototype;
  function onFrame(now, meta) { frame(meta && meta.mediaTime != null ? meta.mediaTime : vid.currentTime); vid.requestVideoFrameCallback(onFrame); }
  if (rvfc) vid.requestVideoFrameCallback(onFrame);
  else { const tick = () => { if (!vid.paused) frame(vid.currentTime); requestAnimationFrame(tick); }; requestAnimationFrame(tick); }
  ["timeupdate", "seeked", "loadeddata"].forEach((ev) => vid.addEventListener(ev, () => frame(vid.currentTime)));

  // ---------- header colour: the film's live colour while the hero is under it (chapters.js takes over below) ----------
  const heroIn = () => hero.getBoundingClientRect().bottom > 60;
  function header() {
    if (!heroIn()) { $("top").classList.remove("on-hero"); if (!motionOn()) { root.style.setProperty("--hbg", "#F7F1E7"); root.style.setProperty("--ink", "#2A1A10"); $("top").classList.add("solid"); } return; }
    root.style.setProperty("--hbg", stage.dataset.hbg || H[0].bg);
    root.style.setProperty("--ink", stage.style.getPropertyValue("--cink") || H[0].ink);
    $("top").classList.remove("solid"); $("top").classList.add("on-hero");
  }
  addEventListener("scroll", header, { passive: true });

  // ---------- motion switch (top-bar button / reduced motion) ----------
  function sync() {
    const on = motionOn();
    $("heroPlay").hidden = on;
    stage.classList.toggle("paused", !on);
    vid.autoplay = on;
    if (on) { vid.preload = "auto"; play(); } else vid.pause();
    frame(vid.currentTime || 0);
  }
  new MutationObserver(sync).observe(root, { attributes: true, attributeFilter: ["data-motion"] });
  sync();

  return { sync, inView: heroIn,
    state: () => ({ t: +vid.currentTime.toFixed(2), playing: !vid.paused, chapter: active, bg: rgbStr(bg), src: vid.currentSrc }) };
})();
