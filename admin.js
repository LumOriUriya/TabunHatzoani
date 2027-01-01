(function () {
  const ADMIN_EMAIL = "lumgateuriya@gmail.com";
  const ADMINS = [ADMIN_EMAIL, "lumoriuriya@gmail.com"];
  const B = window.BRAND;
  const sb = window.supabase.createClient(window.DB.url, window.DB.key);
  const $ = (id) => document.getElementById(id);
  const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const ils = (n) => (n == null ? "" : "₪" + Number(n).toLocaleString("he-IL"));
  const table = () => sb.schema(B.schema).from("products");
  let rows = [], editing = null;
  // photos in the edit dialog: { url } already stored, or { file, clean, useClean, busy } new
  let photos = [];
  let bg = null; // lazily imported bgremove.js

  const CAT = { sambusak: "סמבוסקים", pastries: "מאפים", breads: "חלות ולחמים", cakes: "עוגות וקינוחים", platters: "מגשי אירוח" };
  $("f_category").innerHTML = window.CATEGORIES.map((k) => `<option value="${k}">${esc(CAT[k])}</option>`).join("");

  function toast(t) {
    const el = $("toast"); el.textContent = t; el.classList.add("show");
    clearTimeout(toast.t); toast.t = setTimeout(() => el.classList.remove("show"), 2400);
  }

  // ---------- auth ----------
  async function route() {
    const { data } = await sb.auth.getSession();
    const email = data.session?.user?.email?.toLowerCase();
    if (email && !ADMINS.includes(email)) {
      await sb.auth.signOut();
      $("loginMsg").textContent = `${email} לא מורשה. הכניסה רק עם LumGateUriya@gmail.com.`;
      return route();
    }
    $("loginView").hidden = !!email;
    $("appView").hidden = !email;
    if (email) load();
  }
  $("googleBtn").onclick = async () => {
    $("loginMsg").textContent = "";
    const { error } = await sb.auth.signInWithOAuth({
      provider: "google",
      options: { redirectTo: location.origin + location.pathname, queryParams: { login_hint: ADMIN_EMAIL, prompt: "select_account" } },
    });
    if (error) $("loginMsg").textContent = error.message;
  };
  $("logoutBtn").onclick = async () => { await sb.auth.signOut(); route(); };

  // ---------- list ----------
  async function load() {
    $("list").innerHTML = `<p class="empty">טוען…</p>`;
    const { data, error } = await table().select("*").order("sort").order("id");
    if (error) { $("list").innerHTML = `<p class="empty">שגיאה בטעינה: ${esc(error.message)}<br>אם הטבלה עוד לא קיימת, צריך להריץ את supabase/setup.sql</p>`; return; }
    rows = data;
    $("countLine").textContent = `${rows.length} מוצרים · ${rows.filter((r) => r.active).length} מוצגים באתר`;
    $("list").innerHTML = rows.length ? rows.map((r) => `
      <div class="row" data-id="${r.id}" tabindex="0" role="button" aria-label="עריכת ${esc(r.name)}">
        <img src="${esc(r.images?.[0] || "")}" alt="" loading="lazy" />
        <div><b>${esc(r.name)}</b><small>${esc((r.desc || "").slice(0, 70))}</small></div>
        <span class="hide-sm muted">${esc(CAT[r.category] || "")}</span>
        <span class="price">${ils(r.price)}</span>
        <span class="hide-sm muted">${r.name_en ? "EN" : ""} ${r.name_ru ? "RU" : ""} ${r.name_ar ? "AR" : ""}</span>
        <span class="pill ${r.active ? "on" : "off"}">${r.active ? "מוצג" : "מוסתר"}</span>
      </div>`).join("") : `<p class="empty">אין עדיין מוצרים בבסיס הנתונים; האתר מציג את התפריט המובנה. לחצו על "מוצר חדש".</p>`;
  }
  const openRow = (e) => { const row = e.target.closest(".row"); if (row) openEdit(rows.find((r) => r.id === +row.dataset.id)); };
  $("list").onclick = openRow;
  $("list").onkeydown = (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); openRow(e); } };

  // ---------- photos ----------
  function renderPhotos() {
    $("photos").innerHTML = photos.map((p, i) => {
      const src = p.url || (p.useClean && p.clean ? p.cleanUrl : p.origUrl);
      const toggle = p.file && p.clean ? `<button type="button" data-act="toggle" data-i="${i}">${p.useClean ? "למקור" : "לרקע נקי"}</button>` : "";
      return `<div class="ph${i === 0 ? " main" : ""}">
        <img src="${esc(src)}" alt="תמונה ${i + 1}" />
        ${p.busy ? `<div class="busy">${esc(p.busy)}</div>` : ""}
        <div class="bar2">
          ${i > 0 ? `<button type="button" data-act="main" data-i="${i}">ראשית</button>` : `<span class="muted">ראשית</span>`}
          ${toggle}
          <button type="button" data-act="del" data-i="${i}" aria-label="הסרת תמונה ${i + 1}">✕</button>
        </div></div>`;
    }).join("");
  }
  $("photos").onclick = (e) => {
    const b = e.target.closest("button[data-act]"); if (!b) return;
    const i = +b.dataset.i, p = photos[i];
    if (b.dataset.act === "del") photos.splice(i, 1);
    if (b.dataset.act === "main") photos.unshift(photos.splice(i, 1)[0]);
    if (b.dataset.act === "toggle") p.useClean = !p.useClean;
    renderPhotos();
  };

  async function clean(p) {
    p.busy = "מנקה רקע…"; renderPhotos();
    try {
      bg = bg || await import("./bgremove.js");
      const canvas = await bg.cleanPhoto(p.file, { bg: "#F1E6D3", onStatus: (s) => { $("cleanStatus").textContent = s; } });
      p.clean = await bg.toBlob(canvas, "image/webp", 0.92);
      p.cleanUrl = URL.createObjectURL(p.clean);
      p.useClean = true;
      $("cleanStatus").textContent = "הרקע הוחלף. אם משהו מהמאפה נחתך, לחצו \"למקור\".";
    } catch (err) {
      $("cleanStatus").textContent = "לא הצלחתי לנקות את הרקע בתמונה הזו, היא תישמר כמו שהיא. (" + (err.message || err) + ")";
    } finally { p.busy = ""; renderPhotos(); }
  }

  $("imgFile").onchange = async (e) => {
    const files = [...e.target.files]; e.target.value = "";
    const added = files.map((file) => ({ file, origUrl: URL.createObjectURL(file), useClean: false }));
    photos.push(...added); renderPhotos();
    if ($("autoClean").checked) for (const p of added) await clean(p); // one at a time: keeps memory low
  };

  async function upload(blob, ext) {
    const path = `products/${Date.now()}-${Math.random().toString(36).slice(2, 8)}.${ext}`;
    const { error } = await sb.storage.from(B.bucket).upload(path, blob, { contentType: blob.type, upsert: false });
    if (error) throw error;
    return sb.storage.from(B.bucket).getPublicUrl(path).data.publicUrl;
  }

  // ---------- edit ----------
  const TRF = ["name_en", "desc_en", "name_ru", "desc_ru", "name_ar", "desc_ar"];
  const F = ["name", "category", "price", "desc", "sort", ...TRF];
  function openEdit(r) {
    editing = r || null;
    $("editTitle").textContent = r ? "עריכת מוצר" : "מוצר חדש";
    const d = r || { name: "", category: "sambusak", price: "", desc: "", sort: (rows.at(-1)?.sort || 0) + 1, active: true, images: [] };
    F.forEach((k) => ($("f_" + k).value = d[k] ?? ""));
    $("f_active").checked = d.active;
    photos = (d.images || []).map((url) => ({ url }));
    renderPhotos();
    $("deleteBtn").hidden = !r;
    $("editMsg").textContent = "";
    $("editDlg").showModal();
  }
  $("addBtn").onclick = () => openEdit(null);
  $("cancelBtn").onclick = () => $("editDlg").close();

  $("editForm").onsubmit = async (e) => {
    e.preventDefault();
    if (photos.some((p) => p.busy)) { $("editMsg").textContent = "רגע, עוד מנקה רקע בתמונות."; return; }
    if (!photos.length) { $("editMsg").textContent = "צריך לפחות תמונה אחת."; return; }
    const btn = $("saveBtn"); btn.disabled = true; $("editMsg").textContent = "";
    try {
      const images = [];
      for (const p of photos) {
        if (p.url) images.push(p.url);
        else if (p.useClean && p.clean) images.push(await upload(p.clean, "webp"));
        else images.push(await upload(p.file, (p.file.name.split(".").pop() || "jpg").toLowerCase().replace(/[^a-z0-9]/g, "")));
      }
      const price = $("f_price").value.trim();
      const rec = {
        name: $("f_name").value.trim(), category: $("f_category").value, price: price === "" ? null : Math.round(+price),
        desc: $("f_desc").value.trim(), sort: Math.round(+$("f_sort").value || 0),
        ...Object.fromEntries(TRF.map((k) => [k, $("f_" + k).value.trim()])),
        active: $("f_active").checked, images, updated_at: new Date().toISOString(),
      };
      const { error } = editing ? await table().update(rec).eq("id", editing.id) : await table().insert(rec);
      if (error) throw error;
      $("editDlg").close(); toast("נשמר, מופיע באתר"); load();
    } catch (err) {
      $("editMsg").textContent = err.message || String(err);
    } finally { btn.disabled = false; }
  };

  $("deleteBtn").onclick = async () => {
    if (!editing || !confirm(`למחוק את "${editing.name}"?`)) return;
    const { error } = await table().delete().eq("id", editing.id);
    if (error) { $("editMsg").textContent = error.message; return; }
    $("editDlg").close(); toast("נמחק"); load();
  };

  // ---------- site settings (no logo upload on purpose) ----------
  const settingsTable = () => sb.schema(B.schema).from("settings");
  let sData = {};
  $("settingsBtn").onclick = async () => {
    $("setMsg").textContent = "טוען…";
    const { data, error } = await settingsTable().select("data").eq("id", 1).maybeSingle();
    $("setMsg").textContent = error ? "טבלת ההגדרות עוד לא קיימת: צריך להריץ את supabase/setup.sql" : "";
    sData = data?.data || {};
    const v = { ...B, ...sData };
    ["phone", "whatsapp", "email"].forEach((k) => ($("s_" + k).value = v[k] || ""));
    $("s_branches").value = (v.branches || []).map((h) => h.join(" | ")).join("\n");
    $("s_hours").value = (v.hours || []).map((h) => h.join(" | ")).join("\n");
    $("setDlg").showModal();
  };
  $("setCancel").onclick = () => $("setDlg").close();
  $("setForm").onsubmit = async (e) => {
    e.preventDefault();
    const btn = $("setSave"); btn.disabled = true; $("setMsg").textContent = "";
    try {
      const d = {
        ...sData, phone: $("s_phone").value.trim(), whatsapp: $("s_whatsapp").value.replace(/\D/g, ""), email: $("s_email").value.trim(),
        branches: $("s_branches").value.split("\n").map((l) => l.split("|").map((x) => x.trim())).filter((h) => h[0]).map((h) => [h[0], h[1] || ""]),
        hours: $("s_hours").value.split("\n").map((l) => l.split("|").map((x) => x.trim())).filter((h) => h[0]).map((h) => [h[0], h[1] || ""]),
      };
      const { error } = await settingsTable().upsert({ id: 1, data: d, updated_at: new Date().toISOString() });
      if (error) throw error;
      $("setDlg").close(); toast("נשמר, מופיע באתר");
    } catch (err) {
      $("setMsg").textContent = err.message || String(err);
    } finally { btn.disabled = false; }
  };

  sb.auth.onAuthStateChange(() => {});
  route();
})();
