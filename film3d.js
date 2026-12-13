// 3D product film: each chapter's product is the bakery's real photo turned into a lit, puffed 3D object
// (colour texture + height map from the cut-out), which rotates, lifts, splits open and sheds sesame as you scroll.
// Built with three.js (vendor/three.module.min.js). Film.js drives it: window.Film3D.update(f, px, py, now, dt).
import * as THREE from "./vendor/three.module.min.js";

const S = window.STORY, n = S.length;
const stage = document.getElementById("stage");
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const smooth = (a, b, x) => { const k = clamp((x - a) / (b - a), 0, 1); return k * k * (3 - 2 * k); };
const mob = () => innerWidth <= 900;

let renderer;
try { renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: "high-performance" }); }
catch (e) { renderer = null; }
if (!renderer) { window.Film3D = null; } else {
renderer.setPixelRatio(Math.min(devicePixelRatio || 1, 2));
renderer.outputColorSpace = THREE.SRGBColorSpace;
renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.toneMappingExposure = 1.05;
renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFSoftShadowMap;
const cv = renderer.domElement; cv.className = "gl"; cv.setAttribute("aria-hidden", "true");
stage.querySelector(".visual").insertBefore(cv, document.getElementById("prods"));

const scene = new THREE.Scene();
const cam = new THREE.PerspectiveCamera(30, 1, 0.1, 100);
cam.position.set(0, 0.2, 9);

// light: soft studio key from top-left, warm rim, hemisphere fill
const hemi = new THREE.HemisphereLight(0xfff4e6, 0x8a6a4a, 0.9); scene.add(hemi);
const key = new THREE.DirectionalLight(0xfff1dc, 2.2); key.position.set(-1.5, 9, 2.5);
key.castShadow = true; key.shadow.mapSize.set(1024, 1024); key.shadow.radius = 14; key.shadow.bias = -0.0005;
key.shadow.camera.left = key.shadow.camera.bottom = -4; key.shadow.camera.right = key.shadow.camera.top = 4;
scene.add(key);
const rim = new THREE.DirectionalLight(0xffc48a, 1.1); rim.position.set(3, 2, -3); scene.add(rim);
const fill = new THREE.DirectionalLight(0xdfe8ff, 0.35); fill.position.set(3, -1, 4); scene.add(fill);

// floor that only receives the contact shadow
const floor = new THREE.Mesh(new THREE.PlaneGeometry(30, 30), new THREE.ShadowMaterial({ opacity: 0.12 }));
floor.rotation.x = -Math.PI / 2; floor.position.y = -1.9; floor.receiveShadow = true; scene.add(floor);

const loader = new THREE.TextureLoader();
const tex = (u, srgb) => new Promise((res) => loader.load(u, (t) => { if (srgb) t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; res(t); }));

// ---------- pillow: a photo puffed into a solid, front and back, with a soft crust rim ----------
function pillow(colorT, heightT, hData, w, h, puff, side) {
  // side: "all" | "left" | "right": a real half geometry (texture-space), so the seam is at the product's own centre
  const half = side !== "all", segX = (mob() ? 110 : 190) >> (half ? 1 : 0), segY = Math.round(segX * h / w * (half ? 2 : 1));
  const geo = new THREE.PlaneGeometry(half ? w / 2 : w, h, segX, segY);
  const pos = geo.attributes.position, uv = geo.attributes.uv;
  const H = hData.height, W = hData.width, d = hData.data;
  const hAt = (u, v) => { const x = clamp(Math.round(u * (W - 1)), 0, W - 1), y = clamp(Math.round((1 - v) * (H - 1)), 0, H - 1); return d[(y * W + x) * 4] / 255; };
  for (let i = 0; i < pos.count; i++) {
    let u = uv.getX(i); const v = uv.getY(i);
    if (half) { u = side === "left" ? u * 0.5 : 0.5 + u * 0.5; uv.setX(i, u); }
    pos.setZ(i, hAt(u, v) * puff);
  }
  if (half) geo.translate(side === "left" ? -w / 4 : w / 4, 0, 0);
  const back = geo.clone(); const bp = back.attributes.position;
  for (let i = 0; i < bp.count; i++) bp.setZ(i, -bp.getZ(i) * 0.9);
  back.computeVertexNormals(); geo.computeVertexNormals();
  // alpha comes from the photo's own cut-out (the webp has an alpha channel); the height map only bumps the surface
  const mat = new THREE.MeshStandardMaterial({ map: colorT, transparent: true, alphaTest: 0.5, roughness: 0.7, metalness: 0.0, side: THREE.FrontSide, bumpMap: heightT, bumpScale: -0.025 });
  const front = new THREE.Mesh(geo, mat), rear = new THREE.Mesh(back, mat.clone());
  rear.material.side = THREE.BackSide; rear.material.color.setScalar(0.62);
  front.castShadow = rear.castShadow = true;
  const g = new THREE.Group(); g.add(front, rear);
  return g;
}
function cheese(h, puff, kind) {
  const g = new THREE.Group();
  const mat = kind === "chocolate"
    ? new THREE.MeshStandardMaterial({ color: 0x4a2412, roughness: 0.4, metalness: 0, emissive: 0x1a0a03, emissiveIntensity: 0.5 })
    : new THREE.MeshStandardMaterial({ color: 0xffe3a6, roughness: 0.45, metalness: 0, emissive: 0x7a4e0c, emissiveIntensity: 0.45 });
  // strands: tubes along a sagging curve, rebuilt as the gap changes
  const choc = kind === "chocolate";
  for (let i = 0; i < (choc ? 5 : 7); i++) {
    const m = new THREE.Mesh(new THREE.BufferGeometry(), mat);
    m.userData = { y: (Math.random() - 0.5) * h * (choc ? 0.3 : 0.5), z: (Math.random() - 0.5) * puff * 0.9, r: (choc ? 0.011 : 0.008) + Math.random() * (choc ? 0.014 : 0.014), sag: (choc ? 0.16 : 0.08) + Math.random() * 0.16, ph: Math.random() * 6 };
    g.add(m);
  }
  // the core: a soft cheese slab that fills the seam so the halves never look hollow
  const blob = new THREE.Mesh(new THREE.SphereGeometry(1, 28, 18), mat); blob.userData.blob = true; g.add(blob);
  return g;
}
function strand(m, gap, now) {
  const u = m.userData, w = gap + 0.05;
  const pts = [];
  for (let k = 0; k <= 8; k++) {
    const t = k / 8, sag = Math.sin(t * Math.PI) * u.sag * gap * 2.2 + Math.sin(now / 600 + u.ph + t * 4) * 0.01 * gap;
    pts.push(new THREE.Vector3(-w + t * 2 * w, u.y - sag, u.z + Math.sin(t * Math.PI) * gap * 0.1));
  }
  m.geometry.dispose();
  m.geometry = new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 16, u.r * (1 - gap * 0.45), 7, false);
}
// sesame seeds: instanced, fall from the product when it moves
const seedGeo = new THREE.SphereGeometry(0.035, 8, 6); seedGeo.scale(1, 0.55, 1.6);
const seedMat = new THREE.MeshStandardMaterial({ color: 0xe8c48c, roughness: 0.8 });
const SEEDS = 140, seeds = new THREE.InstancedMesh(seedGeo, seedMat, SEEDS); seeds.castShadow = true; scene.add(seeds);
const sd = Array.from({ length: SEEDS }, () => ({ x: 0, y: -99, z: 0, vx: 0, vy: 0, vz: 0, rx: Math.random() * 6, ry: Math.random() * 6, life: 0 }));
const dummy = new THREE.Object3D();
function burst(cx, cy, cz, count, spread) {
  let k = 0;
  for (const s of sd) { if (s.life > 0) continue; s.x = cx + (Math.random() - 0.5) * spread; s.y = cy + (Math.random() - 0.5) * 0.4; s.z = cz + (Math.random() - 0.5) * 0.6; s.vx = (Math.random() - 0.5) * 0.9; s.vy = 0.4 + Math.random() * 0.8; s.vz = (Math.random() - 0.5) * 0.9; s.life = 1; if (++k >= count) break; }
}
function stepSeeds(dt) {
  const t = dt / 1000;
  sd.forEach((s, i) => {
    if (s.life > 0) { s.vy -= 3.2 * t; s.x += s.vx * t; s.y += s.vy * t; s.z += s.vz * t; s.rx += t * 4; s.ry += t * 3; if (s.y < -1.52) { s.y = -1.52; s.vy = 0; s.vx *= 0.9; s.vz *= 0.9; s.life -= t * 0.6; } }
    dummy.position.set(s.x, s.life > 0 ? s.y : -99, s.z); dummy.rotation.set(s.rx, s.ry, 0); dummy.scale.setScalar(s.life > 0 ? Math.min(1, s.life * 3) : 0.001);
    dummy.updateMatrix(); seeds.setMatrixAt(i, dummy.matrix);
  });
  seeds.instanceMatrix.needsUpdate = true;
}
// embers for the dark chapter
const emGeo = new THREE.SphereGeometry(0.02, 6, 4), emMat = new THREE.MeshBasicMaterial({ color: 0xffa040, transparent: true, opacity: 0.9 });
const EM = 90, embers = new THREE.InstancedMesh(emGeo, emMat, EM); scene.add(embers);
const ed = Array.from({ length: EM }, () => ({ x: (Math.random() - 0.5) * 10, y: -2 + Math.random() * 6, z: -2 + Math.random() * 3, s: 0.4 + Math.random() * 0.9, a: Math.random() * 6 }));
function stepEmbers(dt, amt) {
  const t = dt / 1000;
  ed.forEach((e, i) => { e.y += (0.25 + e.s * 0.4) * t; e.a += t; e.x += Math.sin(e.a) * 0.003; if (e.y > 4) { e.y = -2.2; e.x = (Math.random() - 0.5) * 10; }
    dummy.position.set(e.x, e.y, e.z); dummy.rotation.set(0, 0, 0); dummy.scale.setScalar(amt > 0.02 ? amt * (0.6 + 0.6 * Math.sin(e.a * 3) ** 2) : 0.001); dummy.updateMatrix(); embers.setMatrixAt(i, dummy.matrix); });
  embers.instanceMatrix.needsUpdate = true;
}

// ---------- chapters ----------
const objs = [];
async function buildChapter(c, i) {
  if (c.video || c.inVideo) return;                        // this chapter is a real filmed (AI video) frame sequence, drawn by film.js
  const base = c.img.replace(".webp", "");
  const [col, hgt] = await Promise.all([tex(base + "-t.webp", true), tex(base + "-h.png", false)]);
  const img = hgt.image, cnv = document.createElement("canvas"); cnv.width = img.width; cnv.height = img.height;
  const g2 = cnv.getContext("2d"); g2.drawImage(img, 0, 0); const hData = g2.getImageData(0, 0, img.width, img.height);
  const ratio = img.height / img.width, W = c.size3d || 3.6, H = W * ratio, puff = c.puff || 0.55;
  const root = new THREE.Group(); root.visible = false; scene.add(root);
  const o = { root, c, W, H, puff, split: null };
  if (c.split) {
    const L = pillow(col, hgt, hData, W, H, puff, "left"), R = pillow(col, hgt, hData, W, H, puff, "right");
    const ch = cheese(H, puff, c.melt); root.add(L, R, ch);
    // real chocolate chunks sitting in the dough, each on its own half
    if (c.crumb) {
      const hAt = (u, v) => { const x = clamp(Math.round(u * (img.width - 1)), 0, img.width - 1), y = clamp(Math.round(v * (img.height - 1)), 0, img.height - 1); return hData.data[(y * img.width + x) * 4] / 255; };
      const cm = new THREE.MeshPhysicalMaterial({ color: 0x3a1c0c, roughness: 0.55, clearcoat: 0.2, clearcoatRoughness: 0.5 });
      // the inside of the break: a crumb face on each half so the cookie is solid, not a shell
      // crumb: the product's own texture, lightened, so the inside reads as baked dough rather than a painted wall
      const crumb = new THREE.MeshStandardMaterial({ color: new THREE.Color(c.crumb), roughness: 1, bumpMap: hgt, bumpScale: 0.12 });
      const face = (sign) => {
        const g = new THREE.PlaneGeometry(2, H, 1, 48), p = g.attributes.position, uv = g.attributes.uv;
        for (let i = 0; i < p.count; i++) { const v = 1 - uv.getY(i), t = hAt(0.5, v) * puff; p.setX(i, (p.getX(i) > 0 ? 1 : -0.9) * t); }
        g.computeVertexNormals();
        const f = new THREE.Mesh(g, crumb); f.rotation.y = sign * Math.PI / 2; f.position.x = -sign * 0.005; return f;
      };
      L.add(face(1)); R.add(face(-1));
      (c.chips || []).forEach(([u, v, r, rot]) => {
        const m = new THREE.Mesh(new THREE.SphereGeometry(1, 14, 10), cm);
        m.scale.set(r * W * 1.0, r * W * 0.72, r * W * 0.38); m.rotation.set((Math.random() - 0.5) * 0.5, (Math.random() - 0.5) * 0.5, rot); m.castShadow = true;
        m.position.set((u - 0.5) * W, (0.5 - v) * H, hAt(u, v) * puff - r * W * 0.15);
        (u < 0.5 ? L : R).add(m);
      });
    }
    o.split = { L, R, ch };
  } else {
    root.add(pillow(col, hgt, hData, W, H, puff, "all"));
  }
  objs[i] = o;
}
const ready = Promise.all(S.map(buildChapter));

// ---------- per-frame ----------
let w = 0, h = 0;
function size() {
  w = stage.clientWidth; h = stage.clientHeight; renderer.setSize(w, h, false); cam.aspect = w / h; cam.updateProjectionMatrix();
  cam.position.z = mob() ? 11.5 : 9;
}
size(); addEventListener("resize", size);
const rtl = () => document.documentElement.dir === "rtl";

function update(f, px, py, now, dt) {
  const m = mob();
  // product sits on the opposite side of the text on desktop; centred-high on mobile
  const sideX = m ? 0 : (rtl() ? -1 : 1) * 1.75;
  const baseY = m ? 1.1 : 0.05;
  let emberAmt = 0;
  objs.forEach((o, j) => {
    if (!o) return;
    const u = f - j, c = o.c, r = o.root;
    if (u < -0.45 || (u > 1.12 && j < n - 1)) { r.visible = false; return; }
    r.visible = true;
    const e = j === 0 ? smooth(-0.05, 0.1, u + 0.1) : smooth(-0.45, 0.12, u);   // rise in
    const x = j === n - 1 ? 0 : smooth(0.72, 1.1, u);                             // leave
    const hold = clamp(u, 0, 0.72) / 0.72;                                        // 0..1 through the chapter
    const bob = Math.sin(now / 900) * 0.08;
    r.position.set(sideX + px * -0.6 + (1 - e) * (m ? 0 : sideX * 0.4), baseY + (1 - e) * -6 + x * 5 + bob + hold * 0.25 + py * -0.3, x * 2);
    // turn: a slow spin as you scroll, pointer tilt, the "present" tilt of the chapter
    r.rotation.set(0.35 + py * 0.25 + (1 - e) * 0.2 + hold * -0.15, (rtl() ? -1 : 1) * (hold * 1.15 - 0.55) + px * 0.5 + (1 - e) * -0.3, (c.tilt || 0) * 0.02);
    const sc = (0.7 + 0.3 * e) * (1 + x * 0.3); r.scale.setScalar(sc * (m ? 0.78 : 1));
    if (c.embers) emberAmt = Math.max(emberAmt, e * (1 - x));
    if (o.split) {
      // open along the seam in the middle of the hold, strands stretch, then it settles
      const op = smooth(0.42, 0.78, hold) * (1 - smooth(0.9, 1, hold) * 0.35);
      const gap = op * 0.75;
      o.split.L.position.x = -gap; o.split.R.position.x = gap;
      o.split.L.rotation.y = -op * 0.1; o.split.R.rotation.y = op * 0.1;
      o.split.L.rotation.z = op * 0.05; o.split.R.rotation.z = -op * 0.05;
      o.split.ch.visible = op > 0.02;
      if (o.split.ch.visible) o.split.ch.children.forEach((s) => {
        if (s.userData.blob) { s.position.set(0, -o.H * 0.08, 0); s.scale.set(Math.max(0.001, gap * 0.85), o.H * (o.c.melt === "chocolate" ? 0.05 : 0.11), o.puff * 0.42); return; }
        strand(s, gap, now);
      });
      if (op > 0.05 && op < 0.6 && Math.random() < 0.4) { const wp = new THREE.Vector3(); r.getWorldPosition(wp); burst(wp.x, wp.y - 0.2, wp.z, 2, 1.2); }
    }
    // seeds shed while the product moves fast
    if (e > 0.1 && e < 0.9 && Math.random() < 0.5) { const wp = new THREE.Vector3(); r.getWorldPosition(wp); burst(wp.x, wp.y, wp.z, 3, o.W); }
    if (c.bounce && hold > 0.05 && Math.random() < 0.08) { const wp = new THREE.Vector3(); r.getWorldPosition(wp); burst(wp.x, wp.y + 0.3, wp.z, 1, o.W * 0.5); }
  });
  stepSeeds(dt); stepEmbers(dt, emberAmt);
  // the light warms up on the dark chapter
  key.intensity = 2.2 - emberAmt * 0.6; rim.intensity = 1.1 + emberAmt * 1.8; rim.color.setHex(emberAmt > 0.5 ? 0xff8a3a : 0xffc48a);
  renderer.render(scene, cam);
}
function clear() { renderer.clear(); }
window.Film3D = { update, ready, clear, canvas: cv };
}
