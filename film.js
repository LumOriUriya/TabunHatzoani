// Scroll film of the pastry chapters (below the hero video, hero.js): a sticky 100vh stage inside a tall section. Scroll progress picks the chapter; each chapter's product
// rises in, floats, and leaves up and fades while the seamless backdrop colour morphs into the next chapter's.
// Everything stops (and the chapters become plain blocks) when html[data-motion="off"].
window.Film = (function () {
  const S = window.STORY, n = S.length, t = window.t;
  const $ = (id) => document.getElementById(id);
  const root = document.documentElement, film = $("film"), stage = $("stage");
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  const smooth = (a, b, x) => { const k = clamp((x - a) / (b - a), 0, 1); return k * k * (3 - 2 * k); };
  const hex = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
  const mix = (a, b, k) => "rgb(" + hex(a).map((v, i) => Math.round(v + (hex(b)[i] - v) * k)).join(",") + ")";
  const isMobile = () => innerWidth <= 900;
  const K = (i) => S[i].key || `c${i + 1}`;                     // text key prefix of a chapter
  film.style.setProperty("--n", n);

  // ---------- build ----------
  const lum = (h) => hex(h).reduce((a, v, i) => a + v * [0.299, 0.587, 0.114][i], 0) / 255;
  const dark = (c) => lum(c.bg) < 0.4;                         // dark stage: text in #F3E6D3
  const src = (c) => (c.imgM && root.dir === "rtl" ? c.imgM : c.img);
  const CV = "1";                                              // cache version of the pastry clips (film/clip)
  function build() {
    $("prods").innerHTML = S.map((c, i) =>
      `<div class="prod${c.bleed ? " bleed" : ""}${c.cut ? " cut" : ""}" style="--w:${c.w}vw;--wm:${c.bleed ? 100 : Math.min(86, c.w * 1.9)}vw"><img src="${src(c)}" alt="" ${i ? 'loading="lazy"' : 'fetchpriority="high"'} />` +
      (c.clip ? `<video class="clip" muted playsinline loop preload="none" aria-hidden="true" tabindex="-1" style="left:${c.clip.l}%;top:${c.clip.t}%;width:${c.clip.w}%;height:${c.clip.h}%;-webkit-mask-image:url(film/clip/${K(i)}-mask.png?v=${CV});mask-image:url(film/clip/${K(i)}-mask.png?v=${CV})"></video>` : "") +
      `<span class="floor"></span></div>`).join("");
    $("copies").innerHTML = S.map((c, i) =>
      `<div class="copy${dark(c) ? " on-dark" : ""}" style="--cink:${dark(c) ? "#F3E6D3" : c.ink};--csoft:${dark(c) ? "#F3E6D3" : c.soft}"><p class="kicker">${t(`${K(i)}_k`)}</p><p class="t">${t(`${K(i)}_t`)}</p><p class="p">${t(`${K(i)}_p`)}</p></div>`).join("");
    $("chapters").innerHTML = S.map((c, i) =>
      `<li style="background:${c.bg};color:${c.ink}"><img src="${src(c)}" alt="" loading="lazy" />
        <div><p class="kicker" style="color:${c.soft}">${t(`${K(i)}_k`)}</p>
        <h2>${t(`${K(i)}_t`)}</h2><p style="color:${c.soft}">${t(`${K(i)}_p`)}</p>
        <a class="pill" href="${c.go}" data-cat="${c.cat || ""}">${t(`${K(i)}_cta`)}</a></div></li>`).join("");
    $("rail").innerHTML = S.map((c, i) => `<button type="button" aria-label="${t(`${K(i)}_t`)}"></button>`).join("");
    $("rail").onclick = (e) => {
      const b = e.target.closest("button"); if (!b) return;
      const i = [...$("rail").children].indexOf(b);
      const r = film.getBoundingClientRect(), H = film.offsetHeight - innerHeight;
      scrollTo({ top: scrollY + r.top + H * ((i + 0.3) / n), behavior: root.dataset.motion === "on" ? "smooth" : "auto" });
    };
  }
  build();

  const prods = [...$("prods").children], copies = [...$("copies").children], rails = [...$("rail").children];
  const floors = prods.map((el) => el.querySelector(".floor"));

  // ---------- pastry clips (2026-12-20): each cut-out chapter holds on a real-footage loop of that same pastry (AI video
  // image-to-video from the cut-out on its chapter colour: steam rising, the pastry floating and turning a little; eased
  // back to frame 0 = the photo, so the crossfade over the photo is invisible). One plays at a time; the photo stays as the
  // poster and the fallback when autoplay is refused; motion off never downloads them.
  const clips = prods.map((el, j) => { const v = el.querySelector("video.clip"); if (!v) return null;
    v.muted = true; v.defaultMuted = true; const C = { v, j, set: "", go: false, a: 0 };
    v.addEventListener("playing", () => { C.go = true; }); return C; });
  const clipSrc = (C) => { if (root.dataset.motion !== "on") return; const st = isMobile() ? "m" : "d"; if (C.set === st) return;
    C.set = st; C.go = false; C.v.src = `film/clip/${K(C.j)}-${st}.mp4?v=${CV}`; };
  let clipWd = 0;
  function clipTick(j, u, now, dt) {                           // fade alpha of chapter j's clip at chapter offset u
    const C = clips[j]; if (!C) return 0;
    const want = u > 0.06 && (j === n - 1 || u < 0.8) && root.dataset.motion === "on";   // the last chapter is pinned to the end
    if (want) {
      clipSrc(C);
      if (C.v.paused && now - clipWd > 700) { clipWd = now; if (C.a === 0) { try { C.v.currentTime = 0; } catch (e) {} } const pr = C.v.play(); if (pr && pr.catch) pr.catch(() => {}); }
      if (!C.go && !C.v.paused && C.v.readyState >= 3 && C.v.currentTime > 0) C.go = true;
    }
    const on = want && C.go && C.v.readyState >= 2;
    C.a = clamp(C.a + (on ? 1 : -1) * dt / 450, 0, 1);
    if (!want && C.a === 0 && !C.v.paused) { C.v.pause(); C.go = false; }
    C.v.style.opacity = C.a; C.v.style.visibility = C.a > 0 ? "visible" : "hidden";
    return C.a;
  }
  const preloadClips = () => { if (root.dataset.motion === "on") clips.forEach((C) => { if (C) { C.v.preload = "auto"; clipSrc(C); } }); };
  addEventListener("load", () => setTimeout(preloadClips, 1500));
  new MutationObserver(preloadClips).observe(root, { attributes: true, attributeFilter: ["data-motion"] });
  addEventListener("resize", () => clips.forEach((C) => { if (C && C.set) clipSrc(C); }));
  const cta = $("filmCta");

  // ---------- particles: sesame on the light chapters, embers on the dark one ----------
  const cv = $("dust"), g = cv.getContext("2d");
  let W = 0, H = 0, DPR = 1;
  const parts = []; let glowT = 0;
  function size() {
    DPR = Math.min(devicePixelRatio || 1, 2);
    W = stage.clientWidth; H = stage.clientHeight; cv.width = W * DPR; cv.height = H * DPR;
  }
  for (let i = 0; i < 36; i++) parts.push({ x: Math.random(), y: Math.random(), r: 1 + Math.random() * 2.2, s: 0.2 + Math.random() * 0.8, a: Math.random() * 6.28, ember: true });  // embers only: no flakes drifting over food
  function drawParts(f, dt, vel) {
    g.setTransform(DPR, 0, 0, DPR, 0, 0); g.clearRect(0, 0, W, H);
    const dark = S.reduce((acc, c, i) => acc + (c.embers ? Math.max(0, 1 - Math.abs(f - i - 0.35) * 1.6) : 0), 0);
    // dark chapter: a soft oven glow rising from the bottom edge — no floating dots near the food (2026-12-17)
    if (dark >= 0.02) {
      glowT += dt * 0.0012; const br = 0.8 + Math.sin(glowT) * 0.2;
      const gl = g.createRadialGradient(W / 2, H * 1.08, 0, W / 2, H * 1.08, Math.max(W, H) * 0.62);
      gl.addColorStop(0, `rgba(255,150,60,${0.34 * dark * br})`); gl.addColorStop(0.55, `rgba(200,90,30,${0.12 * dark * br})`); gl.addColorStop(1, "rgba(120,50,20,0)");
      g.fillStyle = gl; g.fillRect(0, 0, W, H);
    }
    for (const p of parts) {
      if (p.ember) {
        continue;
        p.y -= (0.0006 + p.s * 0.0012) * dt + vel * 0.4; p.x += Math.sin(p.a += 0.02) * 0.0004;
        if (p.y < -0.05) { p.y = 1.05; p.x = Math.random(); }
        const x = p.x * W, y = p.y * H, gl = g.createRadialGradient(x, y, 0, x, y, p.r * 4);
        gl.addColorStop(0, `rgba(255,170,80,${0.85 * dark})`); gl.addColorStop(1, "rgba(255,120,40,0)");
        g.fillStyle = gl; g.beginPath(); g.arc(x, y, p.r * 4, 0, 6.29); g.fill();
      } else {
        if (dark > 0.98) continue;
        p.y += (0.00025 + p.s * 0.0005) * dt + vel * 0.25; p.a += 0.01;
        if (p.y > 1.05) { p.y = -0.05; p.x = Math.random(); }
        if (p.y < -0.06) p.y = 1.04;
        g.save(); g.translate(p.x * W, p.y * H); g.rotate(p.a);
        g.fillStyle = `rgba(250,238,214,${0.75 * (1 - dark)})`; g.strokeStyle = `rgba(150,110,60,${0.35 * (1 - dark)})`;
        g.beginPath(); g.ellipse(0, 0, p.r * 1.5, p.r * 0.7, 0, 0, 6.29); g.fill(); g.stroke(); g.restore();
      }
    }
  }

  // ---------- video chapter: a frame sequence scrubbed by scroll (the cookie breaking) ----------
  const mv = $("melt"), mg = mv.getContext("2d");
  const px1c = document.createElement("canvas"); px1c.width = px1c.height = 1; const px1 = px1c.getContext("2d", { willReadFrequently: true });
  const vids = S.map((c) => c.video ? { ...c.video, frames: [], set: "" } : null);
  function loadFrames(v) {
    const set = innerWidth <= 900 ? "m" : "d"; if (v.set === set) return; v.set = set; v.frames = new Array(v.n);
    const order = []; for (const step of [16, 8, 4, 2, 1]) for (let k = 0; k < v.n; k += step) if (!order.includes(k)) order.push(k);
    order.forEach((k) => { const im = new Image(); im.decoding = "async"; im.src = `${v.dir}/${set}/${String(k + 1).padStart(3, "0")}.webp`; im.onload = () => { v.frames[k] = im; }; });
  }
  vids.forEach((v) => v && loadFrames(v));
  addEventListener("resize", () => vids.forEach((v) => v && loadFrames(v)));
  let mvLast = -1;
  // ---------- living holds (2026-12-20, "אין כאן וידאו"): at every hold of the filmed chapters a muted loop of the
  // same real footage (eased ping-pong that opens on the exact scrub frame) is drawn over the still. The still stays
  // the fallback when autoplay is blocked; motion off never reaches here.
  const CA = 0.75, CW = 0.45;                                  // clip k plays at chapter offset u in [k+CA, k+CA+CW]: shorter holds
  const LV = "1", loops = [];
  const vset = () => (innerWidth <= 900 ? "m" : "d");
  function mkLoop(h) {
    const el = document.createElement("video");
    el.muted = true; el.defaultMuted = true; el.loop = true; el.playsInline = true;
    el.setAttribute("muted", ""); el.setAttribute("playsinline", ""); el.setAttribute("aria-hidden", "true"); el.tabIndex = -1;
    el.preload = h ? "none" : "auto";
    el.style.cssText = "position:fixed;left:0;top:0;width:1px;height:1px;opacity:0;pointer-events:none";
    const L = { el, h, set: "", go: false };
    el.addEventListener("playing", () => { L.go = true; });
    document.body.appendChild(el); return L;
  }
  const motionOn = () => root.dataset.motion === "on";       // motion off: no loop is ever downloaded
  function loopSrc(L) { if (!motionOn()) return; const st = vset(); if (L.set === st) return; L.set = st; L.go = false; L.el.src = `film/loop/h${L.h + 1}-${st}.mp4?v=${LV}`; }
  const holds = vids.find((v) => v) ? (vids.find((v) => v).span || 1) : 0;
  for (let h = 0; h < holds; h++) { const L = mkLoop(h); loops.push(L); if (!h) loopSrc(L); }
  let pageLoaded = false;
  const preloadAll = () => { if (pageLoaded && motionOn()) loops.forEach((L) => { L.el.preload = "auto"; loopSrc(L); }); };
  addEventListener("load", () => { pageLoaded = true; preloadAll(); });
  new MutationObserver(() => { if (motionOn()) { if (loops[0]) loopSrc(loops[0]); preloadAll(); } })
    .observe(root, { attributes: true, attributeFilter: ["data-motion"] });
  addEventListener("resize", () => loops.forEach((L) => { if (L.set) loopSrc(L); }));
  let hold = -1, holdAt = 0, wd = 0;
  function setHold(h, now) {
    if (h === hold) return;
    const prev = loops[hold]; hold = h; holdAt = now;
    if (prev) setTimeout(() => { if (loops[hold] !== prev) prev.el.pause(); }, 400);
    const L = loops[h]; if (!L) return;
    loopSrc(L); L.go = false;
    try { L.el.currentTime = 0; } catch (e) {}
    const pr = L.el.play(); if (pr && pr.catch) pr.catch(() => {});
  }
  function liveLoop(now) {                                     // the loop to draw now, and its fade-in alpha
    const L = loops[hold]; if (!L) return null;
    if (L.el.paused && now - wd > 700) { wd = now; const pr = L.el.play(); if (pr && pr.catch) pr.catch(() => {}); }
    if (!L.go && !L.el.paused && L.el.readyState >= 3 && L.el.currentTime > 0) L.go = true;
    if (!L.go || L.el.readyState < 2 || !L.el.videoWidth) { holdAt = now; return null; }
    return { el: L.el, a: clamp((now - holdAt) / 450, 0, 1) };
  }
  function stopLoops() { if (hold !== -1) { loops.forEach((L) => L.el.pause()); hold = -1; } }
  function paint(src, sw, sh, cw, ch, alpha) {
    mg.globalAlpha = alpha;
    const cover = Math.max(cw / sw, ch / sh);
    if (isMobile()) {
      const w = sw * cover, h = sh * cover;
      mg.drawImage(src, clamp(cw / 2 - w * 0.62, cw - w, 0), (ch - h) / 2, w, h);
    } else {
      // desktop: the product at about a third of the width, like the reference; the studio colour fills the rest
      px1.drawImage(src, 4 * sw / 1600, 4 * sh / 900, 1, 1, 0, 0, 1, 1); const d = px1.getImageData(0, 0, 1, 1).data, bgc = `rgb(${d[0]},${d[1]},${d[2]})`;
      mg.fillStyle = bgc; mg.fillRect(0, 0, cw, ch);
      const sc = cover * 0.84, w = sw * sc, h = sh * sc, x = cw * 0.68 - w * 0.6, y = (ch - h) / 2 + ch * 0.03;
      mg.drawImage(src, x, y, w, h);
      const fe = 90 * DPR;                                    // feather the frame's edges into the fill
      [[x, 0, x + fe, 0, x, y, fe, h], [x + w, 0, x + w - fe, 0, x + w - fe, y, fe, h], [0, y, 0, y + fe, x, y, w, fe], [0, y + h, 0, y + h - fe, x, y + h - fe, w, fe]].forEach(([x0, y0, x1, y1, rx, ry, rw, rh]) => {
        const gr = mg.createLinearGradient(x0, y0, x1, y1); gr.addColorStop(0, bgc); gr.addColorStop(1, bgc.replace("rgb", "rgba").replace(")", ",0)"));
        mg.fillStyle = gr; mg.fillRect(rx, ry, rw, rh);
      });
    }
    mg.globalAlpha = 1;
  }
  function drawVideo(f, now) {
    const j = vids.findIndex((v) => v), v = vids[j];
    if (!v) return;
    const span = v.span || 1, u = f - j;
    const o = 1 - smooth(span - 1 + 0.72, span - 1 + 0.98, u);
    mv.style.opacity = o; mv.style.visibility = o < 0.01 ? "hidden" : "visible";
    const glc = window.Film3D && window.Film3D.canvas;      // the 3D layer has nothing to show over the filmed stages
    if (glc) glc.style.visibility = o > 0.02 ? "hidden" : "visible";
    if (o < 0.01) { stopLoops(); return; }
    // each clip plays while its chapter takes over, then the new stage holds (and lives) until the next one
    let q, h = -1;
    if (span > 1) {
      const x = u - CA, c = Math.floor(x);
      if (x < 0) { q = 0; h = 0; }
      else if (c >= span - 1) { q = 1; h = span - 1; }
      else { const fr = (x - c) / CW; q = (c + clamp(fr, 0, 1)) / (span - 1); if (fr >= 1) h = c + 1; }
    } else q = clamp(u / 0.78, 0, 1);
    if (h >= 0) setHold(h, now); else stopLoops();
    let k = Math.round(q * (v.n - 1));
    // trim: the first frames of clip 1 show only a corner of the chocolate block at the frame's top edge (a lone
    // grey wedge under the header); clip 1 starts at frame v.trim instead, already beside the cookie
    const c0 = (v.n - 1) / Math.max(1, span - 1);
    if (v.trim && k > 0 && k < c0) k = Math.round(v.trim + (k / c0) * (c0 - v.trim));
    while (k > 0 && !v.frames[k]) k--;
    if (v.trim && k > 0 && k < v.trim) k = 0;
    const im = v.frames[k];
    const cw = Math.round(mv.clientWidth * DPR), ch = Math.round(mv.clientHeight * DPR);
    const lv = h >= 0 ? liveLoop(now) : null;
    if (lv && lv.a >= 1) {                                     // the loop alone: redraw on every new video frame
      if (mv.width !== cw || mv.height !== ch) { mv.width = cw; mv.height = ch; }
      const vt = lv.el.currentTime; if (vt === mvLast && mv.dataset.live === "1") return;
      mvLast = vt; mv.dataset.live = "1";
      paint(lv.el, lv.el.videoWidth, lv.el.videoHeight, cw, ch, 1); return;
    }
    if (!im) return;
    if (!lv && mv.dataset.live !== "1" && k === mvLast && mv.width === cw && mv.height === ch) return;
    mvLast = k; mv.dataset.live = lv ? "1" : "0";
    if (mv.width !== cw || mv.height !== ch) { mv.width = cw; mv.height = ch; }
    paint(im, im.naturalWidth, im.naturalHeight, cw, ch, 1);
    if (lv) paint(lv.el, lv.el.videoWidth, lv.el.videoHeight, cw, ch, lv.a);   // crossfade in over the last scrub frame
  }


  // ---------- frame ----------
  const firstCut = S.findIndex((c) => !c.video && !c.inVideo);   // the first cut-out after the filmed chapters
  let cur = 0, last = performance.now(), active = -1, px = 0, py = 0, tpx = 0, tpy = 0;
  addEventListener("pointermove", (e) => { tpx = e.clientX / innerWidth - 0.5; tpy = e.clientY / innerHeight - 0.5; }, { passive: true });

  function target() {
    const r = film.getBoundingClientRect(), span = film.offsetHeight - innerHeight;
    return clamp(-r.top / span, 0, 1) * n;
  }
  function setActive(i) {
    if (i === active) return; active = i;
    const c = S[i];
    cta.textContent = t(`${K(i)}_cta`); cta.href = c.go; cta.dataset.cat = c.cat || "";
    $("index").textContent = `0${i + 1} — 0${n}`;
  }
  function render(f, now, dt) {
    const mob = isMobile(), on = root.dataset.motion === "on";
    const i = clamp(Math.floor(f), 0, n - 1), k = i < n - 1 ? smooth(0.8, 1, f - i) : 0;
    const bg = k ? mix(S[i].bg, S[i + 1].bg, k) : S[i].bg;
    const lead = k > 0.5 ? S[i + 1] : S[i];
    stage.style.setProperty("--film-bg", bg);
    stage.style.setProperty("--ink", lead.ink); stage.style.setProperty("--soft", lead.soft);
    const inFilm = film.getBoundingClientRect().bottom > 80;
    if (!(window.Hero && window.Hero.inView())) {               // the hero (hero.js) colours the header while it is under it
      root.style.setProperty("--ink", inFilm ? lead.ink : "#2A1A10"); root.style.setProperty("--soft", lead.soft);
      root.style.setProperty("--hbg", inFilm ? bg : "#F7F1E7");
      $("top").classList.toggle("solid", !inFilm);
    }
    setActive(clamp(Math.round(f - 0.18), 0, n - 1));
    px += (tpx - px) * 0.05; py += (tpy - py) * 0.05;
    const bob = on ? Math.sin(now / 900) : 0;

    const gl = window.Film3D;
    if (gl && on) { gl.update(f, px, py, now, dt); stage.classList.add("has3d"); } else stage.classList.remove("has3d");
    prods.forEach((el, j) => {
      const u = f - j, c = S[j];
      if (c.video || c.inVideo) { el.style.visibility = "hidden"; return; }
      if (u < (j === firstCut ? -0.32 : -0.1) || u > 1.1 && j < n - 1) { clipTick(j, u, now, dt); el.style.opacity = 0; el.style.visibility = "hidden"; return; }
      const ca = clipTick(j, u, now, dt);                        // the real footage takes over the hold; the photo hides under it
      el.style.visibility = "visible";
      const lastJ = j === n - 1;
      // rise in; the first cut-out comes up while the film fades, so the stage never shows only background
      const e = j === 0 ? 1 : j === firstCut ? smooth(-0.3, 0.05, u) : smooth(-0.1, 0.12, u);
      const x = lastJ ? 0 : smooth(0.85, 1.08, u);              // leave together with the headline (copy fades 0.85 → 1)
      const hold = lastJ ? 0 : clamp(u, 0, 0.7);                // the last chapter is pinned: no drift under the header
      let y = (1 - e) * 65 - hold * 7 - x * 55;                  // vh
      const rot = c.bleed ? 0 : c.tilt + (1 - e) * -22 + hold * 8 + x * 14;
      const sc = (0.78 + 0.22 * e) * (1 + x * 0.35);
      const tx = c.bleed ? `${mob ? 0 : px * -12}px` : mob ? "-50%" : `${px * -18}px`;
      const wob = lastJ ? 0 : bob * 8 * (1 - ca) + py * -14;     // no code bob while the clip moves the pastry itself
      el.style.transform = `translate(${tx}, calc(-50% + ${y}vh + ${wob}px)) rotate(${rot}deg) scale(${sc})`;
      el.style.opacity = Math.min(e, 1 - x);                      // food is never blurred: it leaves with opacity + movement only
      floors[j].style.opacity = 1 - (1 - e) * 0.8 - hold * 0.6 - x;   // floor shadow
      el.firstElementChild.style.opacity = ca >= 1 ? 0 : 1;      // the photo (under the clip)
    });
    copies.forEach((el, j) => {
      const u = f - j;
      const o = (j === 0 ? 1 : smooth(0, 0.12, u)) * (j === n - 1 ? 1 : 1 - smooth(0.85, 1, u));   // full by 15%, held to 85%
      el.style.opacity = o;
      el.style.visibility = o < 0.01 ? "hidden" : "visible";
      const dy = (1 - o) * (u < 0.3 ? 30 : -30);
      el.style.transform = mob ? `translateY(${dy}px)` : `translateY(calc(-50% + ${dy}px))`;
    });
    const co = copies[active] ? +copies[active].style.opacity : 1;
    cta.classList.toggle("fade", co < 0.5);
    rails.forEach((b, j) => b.style.setProperty("--fill", clamp(f - j, 0, 1).toFixed(3)));
    const end = f / n >= 0.98;                                  // last 2%: no stranded counter / bars below the film
    stage.classList.toggle("ended", end);
    $("hint").style.opacity = 1 - smooth(0, 0.2, f);
    if (on) drawParts(f, dt, 0); else g.clearRect(0, 0, cv.width, cv.height);
    if (on) drawVideo(f, now); else { mv.style.visibility = "hidden"; stopLoops(); }
    if (!inFilm) clips.forEach((C) => { if (C && !C.v.paused) { C.v.pause(); C.go = false; C.a = 0; C.v.style.opacity = 0; } });
  }

  // CTA height below the active text block (desktop)
  function placeCta() {
    const c = copies[active]; if (!c || isMobile()) return;
    stage.style.setProperty("--cta-y", c.offsetHeight / 2 + 24 + "px");
  }

  function loop(now) {
    const dt = Math.min(64, now - last); last = now;
    if (root.dataset.motion === "on") {
      const tg = target();
      cur += (tg - cur) * (1 - Math.exp(-dt / 140));          // time-based glide
      if (Math.abs(tg - cur) < 0.0005) cur = tg;
      render(cur, now, dt);
      placeCta();
    } else { stopLoops(); clips.forEach((C) => { if (C && !C.v.paused) C.v.pause(); }); }
    requestAnimationFrame(loop);
  }
  size(); addEventListener("resize", size);
  cur = target(); render(cur, performance.now(), 16); placeCta();
  requestAnimationFrame(loop);

  // header colour when motion is off: plain cream
  function still() {
    if (root.dataset.motion === "off") { root.style.setProperty("--hbg", "#F7F1E7"); root.style.setProperty("--ink", "#2A1A10"); $("top").classList.add("solid"); }
  }
  still();
  return { still, jump: (cat) => cat,
    clip: () => clips.filter(Boolean).map((C) => ({ key: K(C.j), a: +C.a.toFixed(2), t: +C.v.currentTime.toFixed(2), playing: !C.v.paused && C.go })),
    loop: () => ({ hold, t: loops[hold] ? +loops[hold].el.currentTime.toFixed(2) : 0, playing: !!(loops[hold] && !loops[hold].el.paused && loops[hold].go) }) };
})();
