(function () {
"use strict";
const R = window.RALLYE;
const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => Array.from(el.querySelectorAll(s));
const app = $("#app");
const esc = s => String(s == null ? "" : s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const nl2br = s => esc(s).replace(/\n/g, "<br>");
const uid = () => Math.random().toString(36).slice(2, 10) + Date.now().toString(36).slice(-4);
const now = () => Date.now();
const fmtT = t => new Date(t).toLocaleTimeString("de-DE", { hour: "2-digit", minute: "2-digit" });
const ago = t => { const m = Math.round((now() - t) / 60000); return m < 1 ? "gerade eben" : m < 60 ? `vor ${m} min` : `vor ${Math.floor(m / 60)} h ${m % 60} min`; };
const store = {
  get(k, d) { try { const v = localStorage.getItem(k); return v ? JSON.parse(v) : d; } catch (e) { return d; } },
  set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }
};
const haversine = (a, b) => { const r = Math.PI / 180, R0 = 6371000; const dLat = (b.lat - a.lat) * r, dLng = (b.lng - a.lng) * r; const x = Math.sin(dLat / 2) ** 2 + Math.cos(a.lat * r) * Math.cos(b.lat * r) * Math.sin(dLng / 2) ** 2; return 2 * R0 * Math.asin(Math.sqrt(x)); };
const fmtDist = m => m < 1000 ? `${Math.round(m / 10) * 10} m` : `${(m / 1000).toFixed(1).replace(".", ",")} km`;
const parseNum = v => { if (v == null) return NaN; const s = String(v).trim().replace(/\s/g, "").replace(",", "."); return s === "" ? NaN : Number(s); };

/* ───────── icons ───────── */
const P = {
  star: '<path d="M12 3l2.7 5.9 6.3.7-4.7 4.3 1.3 6.3L12 17l-5.6 3.2 1.3-6.3L3 9.6l6.3-.7z"/>',
  pin: '<path d="M12 21s-7-6.1-7-11a7 7 0 0 1 14 0c0 4.9-7 11-7 11z"/><circle cx="12" cy="10" r="2.5"/>',
  check: '<path d="M5 12.5l4.5 4.5L19 7.5"/>',
  camera: '<path d="M4 8h3.2l1.8-2.6h6l1.8 2.6H20v11H4z"/><circle cx="12" cy="13" r="3.4"/>',
  clock: '<circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/>',
  chat: '<path d="M4 5h16v11H9.5L5 20v-4H4z"/>',
  help: '<circle cx="12" cy="12" r="8.5"/><path d="M12 7.5v5.5"/><path d="M12 16.4v.2"/>',
  map: '<path d="M3 6.5l6-2.5 6 2.5 6-2.5v13.5L15 20l-6-2.5L3 20z"/><path d="M9 4v13.5M15 6.5V20"/>',
  arrow: '<path d="M5 12h14M13 6l6 6-6 6"/>',
  back: '<path d="M19 12H5M11 6l-6 6 6 6"/>',
  lock: '<rect x="5" y="11" width="14" height="9" rx="1.5"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/>',
  pen: '<path d="M4 20h4L19 9l-4-4L4 16z"/><path d="M13.5 6.5l4 4"/>',
  list: '<path d="M9.5 6.5H20M9.5 12H20M9.5 17.5H20"/><circle cx="5" cy="6.5" r="1"/><circle cx="5" cy="12" r="1"/><circle cx="5" cy="17.5" r="1"/>',
  gauge: '<path d="M4 17a8 8 0 0 1 16 0"/><path d="M12 17l4.5-5"/>',
  hash: '<path d="M5 9.5h14M5 14.5h14M10.5 4L8.5 20M15.5 4l-2 16"/>',
  timer: '<circle cx="12" cy="13.5" r="7.5"/><path d="M12 9.5v4l2.5 1.5M9.5 3h5"/>',
  steps: '<ellipse cx="8" cy="8" rx="2.4" ry="3.6"/><ellipse cx="16" cy="13" rx="2.4" ry="3.6"/><path d="M7 14.5l1.6.2M15 19.5l1.6.2"/>',
  form: '<rect x="4" y="4" width="16" height="16" rx="2"/><path d="M8 9h8M8 13h8M8 17h5"/>',
  image: '<rect x="3.5" y="5" width="17" height="14" rx="2"/><circle cx="9" cy="10" r="1.6"/><path d="M20.5 16l-5-5-8 8"/>',
  send: '<path d="M4 12l16-8-6 16-2.5-6.5z"/><path d="M11.5 13.5L20 4"/>',
  users: '<circle cx="9" cy="8.5" r="3.2"/><path d="M3.5 19c.6-3 2.8-4.8 5.5-4.8s4.9 1.8 5.5 4.8"/><path d="M16 5.5a3 3 0 0 1 0 6M17.5 14.5c1.6.6 2.7 2.2 3 4.5"/>',
  flag: '<path d="M5 21V4M5 4h11l-2 4 2 4H5"/>',
  x: '<path d="M6 6l12 12M18 6L6 18"/>',
  plus: '<path d="M12 5v14M5 12h14"/>',
  skip: '<path d="M5 5l9 7-9 7z"/><path d="M18 5v14"/>',
  trophy: '<path d="M8 4h8v5a4 4 0 0 1-8 0z"/><path d="M8 6H5a3 3 0 0 0 3 4M16 6h3a3 3 0 0 1-3 4M12 13v4M8.5 20h7"/>',
  download: '<path d="M12 4v11M7 10.5l5 4.5 5-4.5M5 20h14"/>',
  refresh: '<path d="M20 12a8 8 0 1 1-2.3-5.6M20 4v4.5h-4.5"/>',
  phone: '<path d="M6 3.5h3l1.5 4-2 1.3a10 10 0 0 0 4.7 4.7l1.3-2 4 1.5v3A2.5 2.5 0 0 1 16 18.5 13 13 0 0 1 3.5 6 2.5 2.5 0 0 1 6 3.5z"/>',
  bulb: '<path d="M9 18h6M10 21h4M12 3a6 6 0 0 0-3.5 10.9c.6.5 1 1.2 1 2V16h5v-.1c0-.8.4-1.5 1-2A6 6 0 0 0 12 3z"/>'
};
const I = (n, sw = 1.9) => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${P[n] || ""}</svg>`;
const STAR_FILL = '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="#E9E2CF" d="M12 2.5l2.8 6.1 6.7.7-5 4.5 1.4 6.6L12 17.1l-5.9 3.3 1.4-6.6-5-4.5 6.7-.7z"/></svg>';
const TYPE_ICON = { mc: "list", estimate: "gauge", number: "hash", text: "pen", photo: "camera", fields: "form", timer: "timer", walk: "steps" };
const TYPE_NAME = { mc: "Auswahl", estimate: "Schätzen", number: "Rechnen", text: "Schreiben", photo: "Foto", fields: "Notieren", timer: "Challenge", walk: "Messen" };

const SKYLINE = `<svg class="skyline" viewBox="0 0 520 120" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
<path d="M4 104h512"/>
<path d="M14 104V78h26v26M40 84h22v20M18 86h6M30 86h6M18 95h6M30 95h6"/>
<path d="M80 104V36l8-22 8 22v68M80 54h16M84 66v8M92 66v8M84 84v8M92 84v8"/>
<path d="M96 104V70h20v34"/>
<path d="M150 104V70h112v34M150 70l8-8h96l8 8M166 80v10M182 80v10M230 80v10M246 80v10M166 96v8M246 96v8"/>
<path d="M196 70V40h20v30M196 40l10-8 10 8M206 32V18M203 22h6M201 50h10M201 58h10"/>
<path d="M206 104v-10a6 6 0 0 1 12 0"/>
<path d="M300 104V48l9-30 9 30v56M300 64h18M305 74v10M313 74v10"/>
<path d="M318 104V82h30v22"/>
<path d="M378 104V58h16v46M378 58l8-6 8 6M386 52V6M382 30l8 0"/>
<path d="M394 104V86h20v18M420 104V92h40v12M466 104V84h34v20M472 92h6M488 92h6"/>
<path d="M4 112c18-3 30 3 48 0s30-3 48 0 30 3 48 0 30-3 48 0 30 3 48 0 30-3 48 0 30 3 48 0 30-3 48 0 30 3 48 0 30-3 48 0 30 3 48 0" opacity=".45"/>
<circle cx="440" cy="26" r="1.4" fill="currentColor"/><circle cx="252" cy="16" r="1.2" fill="currentColor"/><circle cx="130" cy="30" r="1.2" fill="currentColor"/><circle cx="486" cy="44" r="1.2" fill="currentColor"/><circle cx="40" cy="40" r="1.4" fill="currentColor"/>
</svg>`;

/* ───────── config ───────── */
const qs = new URLSearchParams(location.search);
const SRV = (qs.get("srv") || store.get("wr_srv", "") || "https://ntfy.sh").replace(/\/$/, "");
if (qs.get("srv")) store.set("wr_srv", qs.get("srv"));
const TOPIC = code => "wrhh-" + String(code).toLowerCase().replace(/[^a-z0-9]/g, "");
const groupById = id => R.groups.find(g => g.id === Number(id));
const parseEnd = e => { if (!e || !/^\d{3,4}$/.test(e)) return null; const s = e.padStart(4, "0"); const d = new Date(); d.setHours(+s.slice(0, 2), +s.slice(2), 0, 0); return d.getTime(); };
const allTasks = g => g.route.flatMap((st, si) => st.tasks.map(t => ({ ...t, si })));
const findTask = (g, q) => allTasks(g).find(t => t.id === q);

/* ───────── sync via ntfy ───────── */
const Sync = {
  topic: null, lastId: "all", timer: null, online: true, handlers: [], busy: false, interval: 8000,
  outboxKey() { return "wr_out_" + this.topic; },
  start(topic, interval, cursorKey) {
    this.topic = topic; this.interval = interval; this.cursorKey = cursorKey;
    this.lastId = cursorKey ? store.get(cursorKey, "all") : "all";
    this.tick(); clearInterval(this.timer); this.timer = setInterval(() => this.tick(), interval);
    document.addEventListener("visibilitychange", () => { if (!document.hidden) this.tick(); });
    window.addEventListener("online", () => this.tick());
  },
  on(fn) { this.handlers.push(fn); },
  async send(evt) {
    evt.e = evt.e || uid(); evt.ts = evt.ts || now(); evt.v = 1;
    const out = store.get(this.outboxKey(), []); out.push(evt); store.set(this.outboxKey(), out);
    this.flush(); return evt;
  },
  async flush() {
    let out = store.get(this.outboxKey(), []);
    while (out.length) {
      const evt = out[0];
      try {
        const body = JSON.stringify(evt);
        let r = null;
        try { r = await fetch(`${SRV}/${this.topic}/publish?message=${encodeURIComponent(body)}`, { cache: "no-store" }); } catch (e) { r = null; }
        if (!r || !r.ok) r = await fetch(`${SRV}/${this.topic}`, { method: "POST", body });
        if (!r.ok) throw new Error(r.status);
        out = store.get(this.outboxKey(), []); out.shift(); store.set(this.outboxKey(), out);
        this.setOnline(true);
      } catch (e) { this.setOnline(false); return false; }
    }
    return true;
  },
  async upload(blob, name, evt) {
    evt.e = evt.e || uid(); evt.ts = evt.ts || now(); evt.v = 1;
    const ascii = JSON.stringify(evt).replace(/[\u007f-￿]/g, c => "\\u" + c.charCodeAt(0).toString(16).padStart(4, "0"));
    const r = await fetch(`${SRV}/${this.topic}`, { method: "PUT", body: blob, headers: { "Filename": name, "Message": ascii } });
    if (!r.ok) throw new Error("upload " + r.status);
    const j = await r.json().catch(() => ({}));
    this.setOnline(true);
    return j && j.attachment ? j.attachment.url : null;
  },
  async tick() {
    if (!this.topic || this.busy) return; this.busy = true;
    try {
      await this.flush();
      const r = await fetch(`${SRV}/${this.topic}/json?poll=1&since=${encodeURIComponent(this.lastId)}`);
      if (!r.ok) throw new Error(r.status);
      const txt = await r.text();
      const evts = [];
      for (const line of txt.split("\n")) {
        if (!line.trim()) continue;
        let m; try { m = JSON.parse(line); } catch (e) { continue; }
        if (m.event !== "message") continue;
        this.lastId = m.id;
        let d; try { d = JSON.parse(m.message); } catch (e) { continue; }
        if (!d || d.v !== 1) continue;
        if (m.attachment && m.attachment.url) d.photo = m.attachment.url;
        d._t = m.time * 1000; evts.push(d);
      }
      if (this.cursorKey) store.set(this.cursorKey, this.lastId);
      this.setOnline(!store.get(this.outboxKey(), []).length);
      if (evts.length) this.handlers.forEach(h => h(evts));
    } catch (e) { this.setOnline(false); }
    this.busy = false;
  },
  setOnline(v) { if (this.online !== v) { this.online = v; $$(".conn").forEach(c => { c.classList.toggle("off", !v); const s = c.querySelector("span"); if (s) s.textContent = v ? "verbunden" : "offline, wird nachgesendet"; }); } }
};

/* ───────── photo store (IndexedDB) ───────── */
const Photos = {
  db: null,
  open() { if (this.db) return Promise.resolve(this.db); return new Promise((res, rej) => { const r = indexedDB.open("wr_photos", 1); r.onupgradeneeded = () => r.result.createObjectStore("p"); r.onsuccess = () => { this.db = r.result; res(this.db); }; r.onerror = () => rej(r.error); }); },
  async put(k, blob) { const db = await this.open(); return new Promise((res, rej) => { const tx = db.transaction("p", "readwrite"); tx.objectStore("p").put(blob, k); tx.oncomplete = res; tx.onerror = () => rej(tx.error); }); },
  async get(k) { const db = await this.open(); return new Promise(res => { const tx = db.transaction("p"); const q = tx.objectStore("p").get(k); q.onsuccess = () => res(q.result || null); q.onerror = () => res(null); }); }
};
async function compress(file, max = 1280, q = 0.72) {
  const url = URL.createObjectURL(file);
  try {
    const img = await new Promise((res, rej) => { const i = new Image(); i.onload = () => res(i); i.onerror = rej; i.src = url; });
    const s = Math.min(1, max / Math.max(img.naturalWidth, img.naturalHeight));
    const c = document.createElement("canvas"); c.width = Math.round(img.naturalWidth * s); c.height = Math.round(img.naturalHeight * s);
    c.getContext("2d").drawImage(img, 0, 0, c.width, c.height);
    return await new Promise(res => c.toBlob(b => res(b), "image/jpeg", q));
  } finally { URL.revokeObjectURL(url); }
}

/* ───────── UI helpers ───────── */
let toastT;
function toast(html, ms = 4200) {
  let t = $(".toast"); if (!t) { t = document.createElement("div"); t.className = "toast"; t.setAttribute("role", "status"); t.onclick = () => t.classList.remove("in"); document.body.appendChild(t); }
  t.innerHTML = html; requestAnimationFrame(() => t.classList.add("in"));
  clearTimeout(toastT); toastT = setTimeout(() => t.classList.remove("in"), ms);
}
function sheet(html, onOpen) {
  closeSheet();
  const bg = document.createElement("div"); bg.className = "sheet-bg";
  const sh = document.createElement("div"); sh.className = "sheet"; sh.setAttribute("role", "dialog"); sh.innerHTML = `<div class="grab"></div>${html}`;
  document.body.append(bg, sh);
  bg.onclick = closeSheet;
  requestAnimationFrame(() => { bg.classList.add("in"); sh.classList.add("in"); });
  if (onOpen) setTimeout(() => onOpen(sh), 60);
  return sh;
}
function closeSheet() { $$(".sheet-bg,.sheet").forEach(e => { e.classList.remove("in"); setTimeout(() => e.remove(), 300); }); }
function vibrate(p) { try { navigator.vibrate && navigator.vibrate(p); } catch (e) {} }
function getPos(opts = {}) {
  return new Promise((res, rej) => {
    if (!navigator.geolocation) return rej(new Error("nogeo"));
    navigator.geolocation.getCurrentPosition(p => res({ lat: p.coords.latitude, lng: p.coords.longitude, acc: p.coords.accuracy }), rej, { enableHighAccuracy: true, timeout: 15000, maximumAge: 10000, ...opts });
  });
}
function leafletMap(el, center, zoom = 16) {
  if (!window.L) { el.innerHTML = `<div style="padding:20px" class="muted small">Karte nicht verfügbar (kein Netz).</div>`; return null; }
  const m = L.map(el, { zoomControl: false, attributionControl: true }).setView([center.lat, center.lng], zoom);
  L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", { maxZoom: 19, attribution: "© OpenStreetMap" }).addTo(m);
  L.control.zoom({ position: "bottomright" }).addTo(m);
  return m;
}
const mk = (cls, label) => L.divIcon({ className: "", html: `<div class="mk ${cls}">${label}</div>`, iconSize: [30, 30], iconAnchor: [15, 15] });
const mapsLink = p => `https://www.google.com/maps/dir/?api=1&travelmode=walking&destination=${p.lat},${p.lng}`;
function downloadFile(name, data, type) { const b = new Blob([data], { type }); const a = document.createElement("a"); a.href = URL.createObjectURL(b); a.download = name; document.body.appendChild(a); a.click(); setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 500); }

/* ═════════════════════════ STUDENT ═════════════════════════ */
const S = { st: null, g: null, key: null, code: null, end: null, tel: null, view: "home", task: null, pos: null, watch: null };

function sKey(code, g) { return `wr_s_${TOPIC(code)}_${g}`; }
function sSave() { store.set(S.key, S.st); }
function sPoints(st = S.st) {
  let p = 0;
  Object.values(st.checkins || {}).forEach(c => { if (c.mode === "gps") p += R.checkinPoints; else if (c.mode === "manual") p -= R.manualCheckinPenalty; });
  Object.values(st.answers || {}).forEach(a => { if (!a.rejected) p += a.pts || 0; });
  p -= Object.keys(st.hints || {}).length * R.hintCost;
  (st.adj || []).forEach(a => p += a.d);
  return p;
}
function sStation() { return S.g.route[S.st.si] || null; }
function sStationDone(si) { const st = S.g.route[si]; return st && st.tasks.every(t => S.st.answers[t.id] && !S.st.answers[t.id].rejected); }
function send(t, extra = {}) { return Sync.send({ t, g: S.g.id, s: S.st.si, ...extra }); }

function studentBoot() {
  const code = qs.get("r"), gid = qs.get("g");
  const last = store.get("wr_last", null);
  if (code && gid && groupById(gid)) {
    S.code = code.toUpperCase(); S.g = groupById(gid); S.end = parseEnd(qs.get("e")); S.tel = qs.get("t") || "";
    store.set("wr_last", { code: S.code, g: S.g.id, end: S.end, tel: S.tel });
    if (location.search) history.replaceState(null, "", location.pathname + location.hash);
  } else if (code && !(last && last.code === code.toUpperCase())) {
    return renderJoinManual(code.toUpperCase());
  } else if (last) {
    S.code = last.code; S.g = groupById(last.g); S.end = last.end; S.tel = last.tel;
  }
  if (!S.code || !S.g) return renderJoinManual();
  S.key = sKey(S.code, S.g.id);
  S.st = store.get(S.key, null);
  if (!S.st || !S.st.joined) return renderJoin();
  startStudentSync(); render();
}

function startStudentSync() {
  Sync.start(TOPIC(S.code), 8000, S.key + "_cur");
  Sync.on(onStudentEvents);
  clearInterval(S.pingT); S.pingT = setInterval(() => send("ping", { pts: sPoints() }), 120000);
  setInterval(() => { if (S.view === "home") updateClock(); }, 30000);
}

function onStudentEvents(evts) {
  const st = S.st; st.seen = st.seen || {};
  let changed = false;
  for (const ev of evts) {
    if (ev.from !== "lk" || st.seen[ev.e]) continue;
    if (ev.to !== undefined && ev.to !== "all" && Number(ev.to) !== S.g.id) continue;
    st.seen[ev.e] = 1; changed = true;
    if (ev.t === "msg") { st.msgs.unshift({ id: ev.e, text: ev.text, at: ev.ts, read: false }); toast(`${I("chat")}<div><b>Nachricht von eurer Lehrkraft</b><br>${esc(ev.text)}</div>`, 9000); vibrate([80, 60, 80]); }
    if (ev.t === "pts") { st.adj.push({ id: ev.e, d: ev.d, reason: ev.reason }); toast(`${I("star")}<div><b>${ev.d > 0 ? "+" : ""}${ev.d} Punkte</b><br>${esc(ev.reason || "")}</div>`, 6000); bumpPts(); }
    if (ev.t === "reject") {
      const a = st.answers[ev.q]; if (a && a.at < ev.ts) a.rejected = true;
      const t = findTask(S.g, ev.q);
      st.msgs.unshift({ id: ev.e, text: `Bitte nochmal: „${t ? t.title : ev.q}“. ${ev.reason || ""}`, at: ev.ts, read: false });
      toast(`${I("refresh")}<div><b>Bitte nochmal: ${esc(t ? t.title : "")}</b><br>${esc(ev.reason || "Eure Lehrkraft hat die Aufgabe zurückgegeben.")}</div>`, 9000); vibrate([120, 80, 120]);
    }
    if (ev.t === "skip" && ev.s === st.si) { advance(true); }
    if (ev.t === "hint") { st.msgs.unshift({ id: ev.e, text: "Tipp: " + ev.text, at: ev.ts, read: false }); toast(`${I("bulb")}<div><b>Tipp</b><br>${esc(ev.text)}</div>`, 10000); }
    if (ev.t === "check") { st.pendingCheck = ev.e; }
    if (ev.t === "end" && ev.hm) { S.end = parseEnd(ev.hm); const l = store.get("wr_last", null); if (l) { l.end = S.end; store.set("wr_last", l); } }
    if (ev.t === "phase") { st.phase = ev.p; if (ev.ranking) st.ranking = ev.ranking; if (ev.p === "final") vibrate([200, 100, 200]); }
  }
  if (changed) { sSave(); render(); }
}
function bumpPts() { const p = $(".pts"); if (p) { p.classList.remove("bump"); void p.offsetWidth; p.classList.add("bump"); } }

function advance(bySkip) {
  const st = S.st;
  if (st.si < S.g.route.length) {
    st.si++;
    if (st.si >= S.g.route.length) { st.finished = true; send("done", { pts: sPoints() }); }
    else send("adv", { by: bySkip ? "skip" : "done" });
    sSave();
  }
  S.view = "home"; S.task = null;
}

/* ── join ── */
function renderJoinManual(pre) {
  app.className = "";
  app.innerHTML = `
  <div class="hero in-up">
    <div class="eyebrow">${esc(R.sub)}</div>
    <h1 class="serif" style="margin-top:10px">${esc(R.title)}</h1>
    ${SKYLINE}
  </div>
  <div class="card stack in-up" style="--i:1">
    <p>${pre ? "Wählt eure Gruppennummer. Eure Lehrkraft sagt euch, welche ihr habt." : "Scannt den QR-Code eurer Gruppe. Oder gebt hier den Rallye-Code ein und wählt eure Gruppe."}</p>
    <div><label class="f" for="jc">Rallye-Code</label><input class="inp mono" id="jc" autocomplete="off" autocapitalize="characters" placeholder="z. B. STERN-4KQ2" value="${esc(pre || "")}"></div>
    <div><label class="f">Gruppe</label><div class="seg" id="jg">${R.groups.map(g => `<button data-g="${g.id}">${g.id}</button>`).join("")}</div>${pre ? `<div class="stack small" style="margin-top:10px">${R.groups.map(g => `<div><b>${g.id}</b> · ${esc(g.team)} <span class="muted">(${esc(g.genre)})</span></div>`).join("")}</div>` : ""}</div>
    <button class="btn" id="jgo" disabled>Weiter ${I("arrow")}</button>
  </div>
`;
  let gsel = null;
  const upd = () => { $("#jgo").disabled = !(gsel && $("#jc").value.trim().length >= 4); };
  $("#jc").oninput = upd;
  $$("#jg button").forEach(b => b.onclick = () => { $$("#jg button").forEach(x => x.classList.remove("on")); b.classList.add("on"); gsel = +b.dataset.g; upd(); });
  $("#jgo").onclick = () => { store.set("wr_last", { code: $("#jc").value.trim().toUpperCase(), g: gsel, end: null, tel: "" }); location.href = location.pathname + (qs.get("srv") ? "?srv=" + encodeURIComponent(qs.get("srv")) : ""); };
}

function renderJoin() {
  const g = S.g;
  app.className = "";
  app.innerHTML = `
  <div class="hero in-up">
    <div class="eyebrow">${esc(R.sub)}</div>
    <h1 class="serif" style="margin-top:10px">${esc(R.title)}</h1>
    ${SKYLINE}
  </div>
  <div class="card in-up" style="--i:1">
    <div class="spread"><span class="tag berry">Gruppe ${g.id} · ${esc(g.genre)}</span><span class="mono xs muted">${esc(S.code)}</span></div>
    <h2 class="serif" style="margin-top:14px">${esc(g.team)}</h2>
    <p class="muted" style="margin-top:6px">${esc(g.teaser)}</p>
    <div class="hr"></div>
    <div class="row wrap small muted">${g.route.map((r, i) => `<span>${i + 1} ${esc(R.places[r.place].name)}</span>`).join('<span aria-hidden="true">·</span>')}</div>
  </div>
  <div class="card stack in-up" style="--i:2">
    <div><label class="f" for="jn">Teamname (optional)</label><input class="inp" id="jn" maxlength="28" placeholder="${esc(g.team)}"></div>
    <div><label class="f">Wie viele seid ihr?</label><div class="seg" id="jm">${[2, 3, 4, 5, 6].map(n => `<button data-n="${n}" class="${n === 4 ? "on" : ""}">${n}</button>`).join("")}<button data-n="7">7+</button></div></div>
  </div>
  <div class="card in-up" style="--i:3">
    <div class="eyebrow" style="margin-bottom:6px">Bevor es losgeht</div>
    ${R.safety.map((s, i) => `<label class="check"><input type="checkbox" data-r="${i}"><span>${esc(s)}</span></label>`).join("")}
  </div>
  <div class="sec in-up" style="--i:4"><button class="btn" id="jgo" disabled>Rallye starten ${I("arrow")}</button>
  <p class="xs muted" style="margin-top:12px;text-align:center">Die App überträgt Teamname, Antworten, Fotos und beim Einchecken den Standort an eure Lehrkraft. Keine Namen eintragen.</p></div>`;
  let n = 4;
  $$("#jm button").forEach(b => b.onclick = () => { $$("#jm button").forEach(x => x.classList.remove("on")); b.classList.add("on"); n = +b.dataset.n; });
  const boxes = $$("input[data-r]");
  boxes.forEach(b => b.onchange = () => { $("#jgo").disabled = !boxes.every(x => x.checked); });
  $("#jgo").onclick = () => {
    const team = $("#jn").value.trim() || g.team;
    S.st = { joined: now(), team, members: n, si: 0, checkins: {}, answers: {}, hints: {}, adj: [], msgs: [], seen: {}, tries: {}, phase: "run" };
    sSave(); startStudentSync();
    send("join", { team, n });
    S.view = "prolog"; render();
  };
}

/* ── chrome ── */
function topbar(title) {
  const unread = (S.st.msgs || []).filter(m => !m.read).length;
  return `<div class="top">
    <div class="brand"><div class="mark">${STAR_FILL}</div><b>${esc(title || S.st.team)}</b></div>
    <span class="pts" aria-label="Punkte">${sPoints()} P</span>
    <button class="iconbtn" data-a="msgs" aria-label="Nachrichten">${I("chat")}${unread ? `<span class="dot">${unread}</span>` : ""}</button>
    <button class="iconbtn sos" data-a="sos" aria-label="Hilfe">${I("help")}</button>
  </div>`;
}
function clockLine() {
  if (!S.end && R.meetTime) S.end = parseEnd(R.meetTime.replace(":", ""));
  if (!S.end) return "";
  const left = Math.round((S.end - now()) / 60000);
  const t = fmtT(S.end);
  if (left <= 0) return `<div class="banner berry">${I("clock")}<span>Zeit ist um. Bitte sofort zum Treffpunkt (${t}).</span></div>`;
  if (left <= 12) return `<div class="banner berry">${I("clock")}<span>Noch ${left} min. Macht euch jetzt auf den Weg zum Treffpunkt.</span></div>`;
  return `<div class="spread small"><span class="muted">${I("clock").replace("<svg", '<svg style="width:15px;height:15px;vertical-align:-3px;margin-right:6px"')}Treffpunkt um <b class="mono" style="color:var(--ink)">${t}</b></span><span class="mono muted">noch ${left} min</span></div>`;
}
function updateClock() { const c = $("#clock"); if (c) c.innerHTML = clockLine(); }

function render() {
  if (!S.st) return;
  app.className = "";
  const st = S.st;
  if (st.phase === "ceremony" && st.ranking) return renderCeremony();
  if (S.view === "prolog") return renderProlog();
  if (S.view === "task" && S.task) return renderTask();
  if (S.view === "station") return renderStation();
  return renderHome();
}

function bindCommon() {
  $$("[data-a]").forEach(b => b.onclick = () => {
    const a = b.dataset.a;
    if (a === "msgs") openMsgs();
    if (a === "sos") openSos();
    if (a === "map") openMap();
    if (a === "album") openAlbum();
    if (a === "prolog") { S.view = "prolog"; render(); }
    if (a === "home") { S.view = "home"; S.task = null; render(); window.scrollTo(0, 0); }
    if (a === "station") { S.view = "station"; render(); window.scrollTo(0, 0); }
    if (a === "checkin") doCheckin();
    if (a === "okreply") { send("ok", { ref: S.st.pendingCheck }); S.st.pendingCheck = null; sSave(); render(); toast(`${I("check")}<div>Rückmeldung gesendet.</div>`); }
    if (a === "help-reply") { send("sos", { msg: "Wir brauchen Hilfe (Antwort auf Statusabfrage)" }); S.st.pendingCheck = null; sSave(); render(); openSos(); }
  });
}

function doorsHtml() {
  const st = S.st;
  const doors = S.g.route.map((r, i) => {
    const cls = i < st.si ? "done" : i === st.si ? "cur" : "";
    return `<button class="door ${cls}" ${i === st.si ? 'data-a="station"' : ""} aria-label="Station ${i + 1}: ${esc(R.places[r.place].name)}">
      ${i < st.si ? `<span class="stamp">${I("check", 2.4)}</span>` : ""}
      <span class="n">${i + 1}</span><span class="pl">${esc(R.places[r.place].name)}</span></button>`;
  });
  const fin = st.si >= S.g.route.length;
  doors.push(`<div class="door star ${fin ? "cur" : ""}"><span class="n">${I("star", 1.6)}</span><span class="pl">Treffpunkt</span></div>`);
  return `<div class="doors">${doors.join("")}</div>`;
}

function renderProlog() {
  const g = S.g;
  app.innerHTML = topbar() + `
  <div class="sec in-up"><span class="tag berry">${esc(g.genre)}</span>
    <h1 class="serif" style="margin-top:14px">${esc(g.team)}</h1></div>
  <div class="sec stack in-up" style="--i:1">${g.prolog.map(p => `<p class="lead">${esc(p)}</p>`).join("")}</div>
  ${g.suspects ? `<div class="card sec in-up" style="--i:2"><div class="eyebrow">Die Verdächtigen</div><div class="grid2" style="margin-top:10px">${g.suspects.map(s => `<div class="card sunk tight small">${esc(s)}</div>`).join("")}</div></div>` : ""}
  <div class="card sunk sec in-up small" style="--i:3"><b>So funktioniert's.</b> An jeder Station checkt ihr per GPS ein (+${R.checkinPoints} P, ihr müsst bis auf ${R.checkinRadius} m heran). Ohne GPS einchecken kostet ${R.manualCheckinPenalty} P. Dann löst ihr zwei Aufgaben und öffnet so das nächste Türchen. Tipps kosten ${R.hintCost} Punkte. Fotos und Texte sieht eure Lehrkraft live und kann Bonuspunkte geben.</div>
  <div class="sec in-up" style="--i:4"><button class="btn" data-a="home">Zur ersten Station ${I("arrow")}</button></div>`;
  bindCommon();
}

function renderHome() {
  const st = S.st, g = S.g;
  const fin = st.si >= g.route.length;
  const cur = sStation();
  const p = cur ? R.places[cur.place] : R.meet;
  const checked = cur && st.checkins[st.si];
  const unreadMsg = (st.msgs || []).find(m => !m.read);
  const clues = g.route.slice(0, st.si).filter(r => r.clue).map(r => r.clue);
  let main;
  if (st.phase === "final" || fin) {
    main = `<div class="card accent in-up" style="--i:1">
      <span class="tag brass">Finale</span>
      <h2 class="serif" style="margin-top:12px">${fin ? "Geschafft. Alle zum Treffpunkt." : "Eure Lehrkraft ruft alle zum Treffpunkt."}</h2>
      <p class="muted" style="margin-top:8px">${esc(R.meet.name)}</p>
      ${`<div class="card sunk" style="margin-top:16px;text-align:center"><div class="eyebrow">${g.word === "." ? "Euer Schlusspunkt" : "Euer Wort für den Schlusssatz"}</div><div class="serif" style="font-size:48px;margin-top:6px">${esc(g.word)}</div></div>`}
      ${fin ? `<p class="small" style="margin-top:14px">Am Treffpunkt bringt jede Gruppe ihr Wort mit. Findet die anderen fünf Gruppen und stellt euch so auf, dass ein Satz entsteht. Eure Lehrkraft fotografiert ihn.</p>` : `<p class="small" style="margin-top:12px">Lasst die restlichen Aufgaben liegen und geht direkt zum Treffpunkt. Eure Punkte bleiben erhalten.</p>`}
      <div class="btnrow" style="margin-top:16px"><a class="btn sec2" href="${mapsLink(R.meet)}" target="_blank" rel="noopener">${I("map")} Route</a><button class="btn sec2" data-a="map">${I("pin")} Karte</button></div>
    </div>`;
  } else {
    main = `<div class="card ${checked ? "" : "accent"} in-up" style="--i:1">
      <div class="spread"><span class="eyebrow">Station ${st.si + 1} von ${g.route.length}</span>${checked ? '<span class="tag ok">eingecheckt</span>' : '<span class="tag berry">nächstes Ziel</span>'}</div>
      <h2 class="serif" style="margin-top:10px">${esc(cur.chapter)}</h2>
      <div class="place" style="margin-top:14px"><div class="pin">${I("pin")}</div><div><b>${esc(p.name)}</b><div class="small muted">${esc(p.detail)}</div><div class="dist" id="dist"></div></div></div>
      <div style="margin-top:18px" class="stack">
        ${checked ? `<button class="btn" data-a="station">Aufgaben öffnen ${I("arrow")}</button>` : `<button class="btn" data-a="checkin">${I("pin")} Wir sind da</button>`}
        <div class="btnrow"><button class="btn sec2" data-a="map">${I("map")} Karte</button><a class="btn sec2" href="${mapsLink(p)}" target="_blank" rel="noopener">${I("arrow")} Navigation</a></div>
      </div>
    </div>`;
  }
  app.innerHTML = topbar() + `
  <div class="sec" id="clock">${clockLine()}</div>
  ${st.pendingCheck ? `<div class="card alert sec in-up"><b>Statusabfrage von eurer Lehrkraft:</b> Ist bei euch alles in Ordnung?<div class="btnrow" style="margin-top:12px"><button class="btn small" data-a="okreply">${I("check")} Alles gut</button><button class="btn small berry" data-a="help-reply">Wir brauchen Hilfe</button></div></div>` : ""}
  ${unreadMsg ? `<button class="banner sec in-up" data-a="msgs" style="width:100%;text-align:left">${I("chat")}<span>${esc(unreadMsg.text)}</span></button>` : ""}
  <div class="sec in-up"><div class="spread" style="margin-bottom:10px"><span class="eyebrow">${esc(g.genre)} · Gruppe ${g.id}</span><button class="xs muted" data-a="prolog" style="text-decoration:underline">Geschichte</button></div>${doorsHtml()}</div>
  <div class="sec">${main}</div>
  ${clues.length ? `<div class="card sec in-up" style="--i:2"><div class="eyebrow">Ermittlungsakte</div><ul style="margin-top:8px;list-style:none" class="small">${clues.map(c => `<li style="padding:6px 0;border-bottom:1px solid var(--line)">${I("check").replace("<svg", '<svg style="width:15px;height:15px;vertical-align:-3px;margin-right:8px;color:var(--ok)"')}${esc(c)}</li>`).join("")}</ul></div>` : ""}
  <div class="sec row in-up" style="--i:3"><button class="btn sec2" data-a="album">${I("image")} Unsere Fotos</button></div>
  <p class="sec xs muted" style="text-align:center"><span class="conn ${Sync.online ? "" : "off"}"><i></i><span>${Sync.online ? "verbunden" : "offline, wird nachgesendet"}</span></span></p>`;
  bindCommon();
  liveDistance(p);
}
function liveDistance(p) {
  if (!navigator.geolocation || S.watch != null) { if (S.pos) showDist(p); return; }
  try { S.watch = navigator.geolocation.watchPosition(pos => { S.pos = { lat: pos.coords.latitude, lng: pos.coords.longitude, acc: pos.coords.accuracy }; const cur = sStation(); showDist(cur ? R.places[cur.place] : R.meet); }, () => {}, { enableHighAccuracy: true, maximumAge: 15000 }); } catch (e) {}
}
function showDist(p) { const d = $("#dist"); if (d && S.pos) d.textContent = `noch ${fmtDist(haversine(S.pos, p))} entfernt`; }

async function doCheckin() {
  const cur = sStation(); const p = R.places[cur.place];
  const btn = $('[data-a="checkin"]'); if (btn) { btn.disabled = true; btn.innerHTML = "Standort wird bestimmt …"; }
  S.st.tries = S.st.tries || {};
  try {
    const pos = await getPos(); S.pos = pos;
    const d = haversine(pos, p);
    if (d <= R.checkinRadius + Math.min(pos.acc || 0, R.checkinRadiusMax - R.checkinRadius)) {
      S.st.checkins[S.st.si] = { mode: "gps", at: now() }; sSave();
      send("checkin", { m: "gps", d: Math.round(d), lat: +pos.lat.toFixed(5), lng: +pos.lng.toFixed(5) });
      vibrate(60); toast(`${I("check")}<div><b>Eingecheckt, +${R.checkinPoints} Punkte</b><br>${esc(p.name)}</div>`);
      S.view = "station"; render(); window.scrollTo(0, 0); return;
    }
    S.st.tries[S.st.si] = (S.st.tries[S.st.si] || 0) + 1; sSave();
    checkinFail(`Laut GPS seid ihr noch ${fmtDist(d)} entfernt (Genauigkeit ±${Math.round(pos.acc)} m).`, S.st.tries[S.st.si] >= 2);
  } catch (e) {
    checkinFail("Der Standort konnte nicht bestimmt werden. Ist die Ortung für den Browser erlaubt?", true);
  }
  render();
}
function checkinFail(msg, allowManual) {
  sheet(`<h3 class="serif">Noch nicht ganz da</h3><p style="margin-top:8px">${esc(msg)}</p>
  <p class="small muted" style="margin-top:8px">Geht näher an den Ort heran und versucht es nochmal. In engen Straßen springt das GPS manchmal.</p>
  <div class="stack" style="margin-top:18px"><button class="btn" id="cRetry">Nochmal versuchen</button>
  ${allowManual ? `<button class="btn sec2" id="cMan">Ohne GPS einchecken (−${R.manualCheckinPenalty} Punkte)</button><p class="xs muted">Kostet ${R.manualCheckinPenalty} Punkte statt +${R.checkinPoints}. Eure Lehrkraft sieht, dass ihr ohne GPS eingecheckt habt.</p>` : ""}</div>`, sh => {
    $("#cRetry", sh).onclick = () => { closeSheet(); setTimeout(doCheckin, 300); };
    const m = $("#cMan", sh); if (m) m.onclick = () => {
      S.st.checkins[S.st.si] = { mode: "manual", at: now() }; sSave(); send("checkin", { m: "manual" }); closeSheet(); toast(`${I("pin")}<div><b>Ohne GPS eingecheckt, −${R.manualCheckinPenalty} Punkte</b></div>`); bumpPts(); S.view = "station"; render(); window.scrollTo(0, 0);
    };
  });
}

function renderStation() {
  const st = S.st, cur = sStation();
  if (!cur) { S.view = "home"; return render(); }
  const p = R.places[cur.place];
  const done = sStationDone(st.si);
  app.innerHTML = topbar() + `
  <div class="sec"><button class="btn ghost small" data-a="home" style="padding:0">${I("back")} Übersicht</button></div>
  <div class="in-up"><span class="eyebrow">Station ${st.si + 1} · ${esc(p.name)}</span><h1 class="serif" style="margin-top:10px;font-size:40px">${esc(cur.chapter)}</h1></div>
  <div class="sec in-up" style="--i:1"><p class="story">${esc(cur.intro)}</p></div>
  <div class="sec stack">${cur.tasks.map((t, i) => {
    const a = st.answers[t.id]; const ok = a && !a.rejected; const rej = a && a.rejected;
    return `<button class="task ${ok ? "done" : ""} ${rej ? "rej" : ""} in-up" style="--i:${i + 2}" data-t="${t.id}">
      <span class="ti">${ok ? I("check", 2.2) : I(TYPE_ICON[t.type])}</span>
      <span class="tt"><span class="xs muted">${TYPE_NAME[t.type]}${t.review ? " · Lehrkraft schaut drauf" : ""}</span><b>${esc(t.title)}</b>${rej ? '<span class="xs" style="color:var(--berry)">Bitte nochmal bearbeiten</span>' : ""}</span>
      <span class="tp">${ok ? `+${a.pts}` : `bis ${t.points}`} P</span></button>`;
  }).join("")}</div>
  ${done ? `<div class="card accent sec in-up"><span class="tag ok">Station gelöst</span><p class="story" style="margin-top:14px;border-color:var(--pine)">${esc(cur.outro)}</p>
    <button class="btn" style="margin-top:18px" id="next">${st.si + 1 < S.g.route.length ? `Türchen ${st.si + 2} öffnen` : "Zum Treffpunkt"} ${I("arrow")}</button></div>` : ""}`;
  bindCommon();
  $$("[data-t]").forEach(b => b.onclick = () => { S.task = b.dataset.t; S.view = "task"; render(); window.scrollTo(0, 0); });
  const n = $("#next"); if (n) n.onclick = () => { advance(false); render(); window.scrollTo(0, 0); };
}

/* ── tasks ── */
function scoreEstimate(t, v) { const d = Math.abs(v - t.answer); for (const [tol, pts] of t.tol) if (d <= tol) return pts; return 2; }
function saveAnswer(t, data) {
  const a = { ...data, at: now() };
  S.st.answers[t.id] = a; sSave();
  return a;
}
function submitEvt(t, a, extra = {}) { return { q: t.id, s: S.st.si, pts: a.pts, ans: a.disp, ok: a.correct, ...extra }; }

function renderTask() {
  const t = findTask(S.g, S.task); if (!t) { S.view = "station"; return render(); }
  const a = S.st.answers[t.id]; const locked = a && !a.rejected;
  const hinted = S.st.hints[t.id];
  app.innerHTML = topbar() + `
  <div class="sec"><button class="btn ghost small" data-a="station" style="padding:0">${I("back")} ${esc(sStation().chapter)}</button></div>
  <div class="in-up"><div class="spread"><span class="tag ${t.review ? "brass" : ""}">${TYPE_NAME[t.type]}</span><span class="mono small muted">bis ${t.points} P</span></div>
  <h2 class="serif" style="margin-top:12px">${esc(t.title)}</h2>
  <p style="margin-top:10px;font-size:17px">${esc(t.prompt)}</p></div>
  <div class="sec in-up" style="--i:1" id="tbody"></div>
  ${t.hint && !locked ? `<div class="sec">${hinted ? `<div class="result info">${I("bulb")}<div><b>Tipp</b><br>${esc(t.hint)}</div></div>` : `<button class="btn ghost small" id="hint" style="padding:0">${I("bulb")} Tipp anzeigen (−${R.hintCost} P)</button>`}</div>` : ""}`;
  bindCommon();
  const h = $("#hint"); if (h) h.onclick = () => { S.st.hints[t.id] = 1; sSave(); send("hint", { q: t.id }); render(); };
  const body = $("#tbody");
  const T = TASK_UI[t.type]; T(t, body, a, locked);
}
function resultBox(a, t) {
  if (!a) return "";
  if (a.correct === true) return `<div class="result ok">${I("check")}<div><b>Richtig, +${a.pts} Punkte.</b>${t.solution ? `<br>${esc(t.solution)}` : ""}</div></div>`;
  if (a.correct === false) return `<div class="result no">${I("x")}<div><b>${a.pts ? `+${a.pts} Punkte.` : "Leider nicht."}</b>${t.solution ? `<br>${esc(t.solution)}` : ""}</div></div>`;
  return `<div class="result ok">${I("check")}<div><b>Gespeichert, +${a.pts} Punkte.</b>${t.review ? "<br>Eure Lehrkraft sieht die Abgabe und kann Bonuspunkte geben." : ""}</div></div>`;
}
function doneButtons() { return `<div class="sec"><button class="btn" data-a="station">Weiter ${I("arrow")}</button></div>`; }

const TASK_UI = {
  mc(t, el, a, locked) {
    const tries = (S.st.tries[t.id] || []);
    const show = locked;
    el.innerHTML = `<div>${t.options.map((o, i) => {
      let cls = ""; if (show && i === t.correct) cls = "right"; else if (tries.includes(i)) cls = "wrong";
      return `<button class="opt ${cls}" data-i="${i}" ${show || tries.includes(i) ? "disabled" : ""}><span class="k">${"ABCD"[i]}</span><span>${esc(o)}</span></button>`;
    }).join("")}</div>
    ${tries.length === 1 && !show ? `<div class="result no" style="margin-top:14px">${I("x")}<div><b>Nicht ganz.</b> Ein zweiter Versuch bringt noch die halbe Punktzahl.</div></div>` : ""}
    <div style="margin-top:14px">${show ? resultBox(a, t) + doneButtons() : ""}</div>`;
    $$(".opt", el).forEach(b => b.onclick = () => {
      const i = +b.dataset.i; const ok = i === t.correct;
      if (ok || tries.length >= 1) {
        const pts = ok ? (tries.length ? Math.round(t.points / 2) : t.points) : 0;
        const na = saveAnswer(t, { pts, correct: ok, disp: t.options[i] });
        send("submit", submitEvt(t, na)); if (ok) { vibrate(40); bumpPts(); }
      } else { S.st.tries[t.id] = [i]; sSave(); vibrate([30, 40, 30]); }
      render();
    });
  },
  estimate(t, el, a, locked) {
    const mid = Math.round((t.min + t.max) / 2);
    const v0 = locked ? a.val : mid;
    el.innerHTML = `<div class="card"><div class="est"><span class="v mono" id="ev">${v0}</span><span class="u">${esc(t.unit)}</span></div>
      <input type="range" id="er" min="${t.min}" max="${t.max}" step="${t.step || 1}" value="${v0}" ${locked ? "disabled" : ""} aria-label="Schätzwert">
      <div class="spread xs muted mono"><span>${t.min}</span><span>${t.max}</span></div>
      ${locked ? "" : `<div class="row" style="margin-top:12px"><input class="inp mono" id="ei" inputmode="decimal" value="${v0}" aria-label="Wert eingeben" style="max-width:140px"><span class="muted">${esc(t.unit)}</span></div>`}</div>
      <div style="margin-top:14px">${locked ? `<p class="small muted" style="margin-bottom:10px">Eure Schätzung: <b class="mono">${a.val} ${esc(t.unit)}</b></p>` + resultBox(a, t) + doneButtons() : `<button class="btn" id="es">Schätzung abgeben</button>`}</div>`;
    if (locked) return;
    const r = $("#er", el), i = $("#ei", el), v = $("#ev", el);
    r.oninput = () => { v.textContent = r.value; i.value = r.value; };
    i.oninput = () => { const n = parseNum(i.value); if (!isNaN(n)) { v.textContent = n; r.value = n; } };
    $("#es", el).onclick = () => {
      const n = parseNum(i.value); if (isNaN(n)) return;
      const pts = scoreEstimate(t, n); const close = Math.abs(n - t.answer) <= t.tol[0][0];
      const na = saveAnswer(t, { pts, val: n, correct: close, disp: `${n} ${t.unit}` });
      na.correct = close ? true : false; sSave();
      send("submit", submitEvt(t, na)); bumpPts(); render();
    };
  },
  number(t, el, a, locked) {
    const tries = S.st.tries[t.id] || [];
    el.innerHTML = `<div class="card"><label class="f" for="ni">Ergebnis${t.unit ? ` in ${esc(t.unit)}` : ""}</label>
      <div class="row"><input class="inp mono" id="ni" inputmode="decimal" ${locked ? `value="${esc(a.disp)}" disabled` : ""} style="font-size:24px"><span class="muted">${esc(t.unit || "")}</span></div></div>
      ${tries.length === 1 && !locked ? `<div class="result no" style="margin-top:14px">${I("x")}<div><b>${esc(tries[0])} stimmt nicht.</b> Rechnet nochmal nach, der zweite Versuch bringt die halbe Punktzahl.</div></div>` : ""}
      <div style="margin-top:14px">${locked ? resultBox(a, t) + doneButtons() : `<button class="btn" id="ns">Prüfen</button>`}</div>`;
    if (locked) return;
    $("#ns", el).onclick = () => {
      const n = parseNum($("#ni", el).value); if (isNaN(n)) return;
      const ok = Math.abs(n - t.answer) <= (t.tolAbs || 0) + 1e-9;
      if (ok || tries.length >= 1) {
        const na = saveAnswer(t, { pts: ok ? (tries.length ? Math.round(t.points / 2) : t.points) : 0, correct: ok, disp: String(n).replace(".", ",") });
        send("submit", submitEvt(t, na)); if (ok) bumpPts();
      } else { S.st.tries[t.id] = [String(n).replace(".", ",")]; sSave(); vibrate([30, 40, 30]); }
      render();
    };
  },
  text(t, el, a, locked) {
    const prev = a ? a.disp : (store.get("wr_draft_" + t.id, "") || "");
    el.innerHTML = `<textarea class="inp" id="tx" placeholder="${esc(t.placeholder || "")}" ${locked ? "disabled" : ""}>${esc(prev)}</textarea>
      <div style="margin-top:14px">${locked ? resultBox(a, t) + doneButtons() : `<button class="btn" id="ts" disabled>Abgeben</button>`}</div>`;
    if (locked) return;
    const tx = $("#tx", el), b = $("#ts", el);
    const upd = () => { b.disabled = tx.value.trim().length < 3; store.set("wr_draft_" + t.id, tx.value); };
    tx.oninput = upd; upd();
    b.onclick = () => { const na = saveAnswer(t, { pts: t.points, disp: tx.value.trim() }); send("submit", submitEvt(t, na, { rv: 1 })); bumpPts(); render(); };
  },
  fields(t, el, a, locked) {
    const vals = a ? a.vals : [];
    el.innerHTML = `<div class="card stack">${t.fields.map((f, i) => `<div><label class="f" for="f${i}">${esc(f.label)}</label><input class="inp ${f.type === "number" ? "mono" : ""}" id="f${i}" ${f.type === "number" ? 'inputmode="decimal"' : ""} value="${esc(vals[i] || "")}" ${locked ? "disabled" : ""}></div>`).join("")}</div>
      ${t.id === "5h" && S.st.stepLen ? `<p class="small muted" style="margin-top:10px">Eure Schrittlänge aus Station 1: <b class="mono">${String(S.st.stepLen).replace(".", ",")} m</b></p>` : ""}
      <div style="margin-top:14px">${locked ? resultBox(a, t) + doneButtons() : `<button class="btn" id="fs" disabled>Abgeben</button>`}</div>`;
    if (locked) return;
    const ins = t.fields.map((f, i) => $("#f" + i, el)); const b = $("#fs", el);
    const upd = () => { b.disabled = !ins.every(x => x.value.trim()); };
    ins.forEach(x => x.oninput = upd);
    b.onclick = () => {
      const vs = ins.map(x => x.value.trim());
      const disp = t.fields.map((f, i) => `${f.label}: ${vs[i]}`).join("\n");
      const na = saveAnswer(t, { pts: t.points, vals: vs, disp }); send("submit", submitEvt(t, na, { rv: 1 })); bumpPts(); render();
    };
  },
  photo(t, el, a, locked) {
    el.innerHTML = `<label class="photo-drop" id="pd">${I("camera", 1.6)}<b style="color:var(--ink)">Foto aufnehmen</b><span class="small">oder aus der Galerie wählen</span>
      ${locked ? "" : `<input type="file" accept="image/*" capture="environment" id="pf" aria-label="Foto aufnehmen">`}</label>
      ${t.caption ? `<div style="margin-top:12px"><label class="f" for="pc">Bildunterschrift</label><input class="inp" id="pc" maxlength="140" value="${esc(a ? a.cap || "" : "")}" ${locked ? "disabled" : ""}></div>` : ""}
      <div style="margin-top:14px" id="pact">${locked ? resultBox(a, t) + (a.up === false ? `<p class="xs muted" style="margin-top:8px">Das Foto ist auf diesem Handy gespeichert und wurde nicht übertragen. Zeigt es eurer Lehrkraft am Treffpunkt.</p>` : "") + doneButtons() : `<button class="btn" id="ps" disabled>Foto abgeben</button>`}</div>`;
    Photos.get(`${S.code}_${S.g.id}_${t.id}`).then(b => { if (b) setPhoto(URL.createObjectURL(b)); }).catch(() => {});
    function setPhoto(src) { const d = $("#pd", el); if (!d) return; let im = d.querySelector("img"); if (!im) { im = document.createElement("img"); d.prepend(im); } im.src = src; im.alt = "Euer Foto"; }
    if (locked) return;
    let blob = null;
    $("#pf", el).onchange = async e => {
      const f = e.target.files[0]; if (!f) return;
      try { blob = await compress(f); } catch (err) { blob = f; }
      setPhoto(URL.createObjectURL(blob)); $("#ps", el).disabled = false;
    };
    $("#ps", el).onclick = async () => {
      if (!blob) return;
      const b = $("#ps", el); b.disabled = true; b.textContent = "Wird übertragen …";
      const cap = t.caption ? ($("#pc", el).value || "").trim() : "";
      await Photos.put(`${S.code}_${S.g.id}_${t.id}`, blob).catch(() => {});
      let up = true;
      const evt = { t: "submit", g: S.g.id, s: S.st.si, q: t.id, pts: t.points, ans: cap || "Foto", cap, rv: 1 };
      try { await Sync.upload(blob, `g${S.g.id}-${t.id}.jpg`, evt); }
      catch (err) { up = false; send("submit", { q: t.id, pts: t.points, ans: (cap ? cap + " – " : "") + "Foto nur auf dem Handy (Upload fehlgeschlagen)", cap, rv: 1, nophoto: 1 }); }
      saveAnswer(t, { pts: t.points, disp: cap || "Foto", cap, up });
      bumpPts(); render();
    };
  },
  timer(t, el, a, locked) {
    const total = t.seconds; let left = total, iv = null;
    const C = 2 * Math.PI * 80;
    el.innerHTML = `<div class="card"><div class="ring"><svg viewBox="0 0 180 180"><circle cx="90" cy="90" r="80" stroke="var(--sunk)" stroke-width="8" fill="none"/><circle id="ra" cx="90" cy="90" r="80" stroke="var(--pine)" stroke-width="8" fill="none" stroke-linecap="round" stroke-dasharray="${C}" stroke-dashoffset="0"/></svg><div class="v" id="rv">${total}</div></div>
      ${locked ? "" : `<button class="btn sec2" id="tgo" style="margin-top:16px">${I("timer")} Timer starten</button>`}</div>
      <div class="card" style="margin-top:12px"><label class="f" for="tf">${esc(t.fieldLabel)}</label>
        ${t.fieldType === "number" ? `<input class="inp mono" id="tf" inputmode="numeric" ${locked ? `value="${esc(a.disp)}" disabled` : ""}>` : `<textarea class="inp" id="tf" ${locked ? "disabled" : ""}>${locked ? esc(a.disp) : ""}</textarea>`}</div>
      <div style="margin-top:14px">${locked ? resultBox(a, t) + doneButtons() : `<button class="btn" id="tsub" disabled>Abgeben</button>`}</div>`;
    if (locked) return;
    let ran = false;
    const upd = () => { $("#tsub", el).disabled = !(ran && $("#tf", el).value.trim()); };
    $("#tf", el).oninput = upd;
    $("#tgo", el).onclick = () => {
      if (iv) return; left = total; $("#tgo", el).disabled = true;
      iv = setInterval(() => {
        left--; $("#rv", el).textContent = left; $("#ra", el).setAttribute("stroke-dashoffset", String(C * (1 - left / total)));
        if (left <= 0) { clearInterval(iv); iv = null; ran = true; vibrate([300, 100, 300]); $("#rv", el).textContent = "0"; $("#tgo", el).textContent = "Zeit um"; upd(); }
      }, 1000);
    };
    $("#tsub", el).onclick = () => { const v = $("#tf", el).value.trim(); const na = saveAnswer(t, { pts: t.points, disp: v }); send("submit", submitEvt(t, na, { rv: t.review ? 1 : 0 })); bumpPts(); render(); };
  },
  walk(t, el, a, locked) {
    el.innerHTML = `<div class="card" style="text-align:center"><div class="eyebrow">Gemessene Strecke</div><div class="est"><span class="v mono" id="wd">${locked ? t.target : 0}</span><span class="u">m</span></div>
      <div class="small muted" id="wacc"></div>
      ${locked ? "" : `<button class="btn sec2" id="wgo" style="margin-top:10px">${I("steps")} Messung starten</button>`}</div>
      <div class="card" style="margin-top:12px"><label class="f" for="wf">${esc(t.fieldLabel)}</label><input class="inp mono" id="wf" inputmode="numeric" ${locked ? `value="${esc(a.steps)}" disabled` : ""}>
      <p class="small muted" id="wl" style="margin-top:8px">${locked && a.stepLen ? `Schrittlänge: <b class="mono">${String(a.stepLen).replace(".", ",")} m</b>` : ""}</p></div>
      <div style="margin-top:14px">${locked ? resultBox(a, t) + doneButtons() : `<button class="btn" id="wsub" disabled>Abgeben</button><button class="btn ghost small" id="wman" style="margin-top:8px">GPS klappt nicht? Strecke selbst abmessen</button>`}</div>`;
    if (locked) return;
    let start = null, wid = null, reached = false, manual = false;
    const upd = () => { const n = parseNum($("#wf", el).value); const ok = (reached || manual) && n > 0; $("#wsub", el).disabled = !ok; if (n > 0) $("#wl", el).innerHTML = `Schrittlänge: <b class="mono">${(t.target / n).toFixed(2).replace(".", ",")} m</b>`; };
    $("#wf", el).oninput = upd;
    $("#wgo", el).onclick = () => {
      if (!navigator.geolocation) return toast("Kein GPS verfügbar.");
      $("#wgo", el).textContent = "Messung läuft … losgehen!";
      wid = navigator.geolocation.watchPosition(p => {
        const pos = { lat: p.coords.latitude, lng: p.coords.longitude };
        $("#wacc", el).textContent = `GPS-Genauigkeit ±${Math.round(p.coords.accuracy)} m`;
        if (!start) { if (p.coords.accuracy < 35) start = pos; return; }
        const d = haversine(start, pos); $("#wd", el).textContent = Math.round(d);
        if (d >= t.target && !reached) { reached = true; vibrate([300, 100, 300]); $("#wgo", el).textContent = `${t.target} m erreicht. Stopp!`; navigator.geolocation.clearWatch(wid); upd(); }
      }, () => toast("GPS nicht verfügbar."), { enableHighAccuracy: true, maximumAge: 0 });
    };
    $("#wman", el).onclick = () => { manual = true; toast(`${I("steps")}<div>Messt ${t.target} m selbst ab (z. B. Gehwegplatten zählen und Länge schätzen) und zählt die Schritte.</div>`, 7000); upd(); };
    $("#wsub", el).onclick = () => {
      if (wid != null) navigator.geolocation.clearWatch(wid);
      const n = parseNum($("#wf", el).value); const sl = +(t.target / n).toFixed(2);
      S.st.stepLen = sl;
      const na = saveAnswer(t, { pts: t.points, steps: n, stepLen: sl, disp: `${n} Schritte auf ${t.target} m → ${String(sl).replace(".", ",")} m/Schritt${manual && !reached ? " (ohne GPS)" : ""}` });
      send("submit", submitEvt(t, na)); bumpPts(); render();
    };
  }
};

/* ── sheets: messages, sos, map, album ── */
function openMsgs() {
  const ms = S.st.msgs || [];
  sheet(`<h3 class="serif">Nachrichten</h3>
    <div style="margin-top:10px">${ms.length ? ms.map(m => `<div class="msg"><div class="xs muted mono">${fmtT(m.at)}</div><div style="margin-top:4px">${esc(m.text)}</div></div>`).join("") : `<p class="muted" style="padding:20px 0">Noch keine Nachrichten von eurer Lehrkraft.</p>`}</div>
    ${S.st.adj.length ? `<div class="hr"></div><div class="eyebrow">Punkte von der Lehrkraft</div>${S.st.adj.map(x => `<div class="spread small" style="padding:6px 0"><span>${esc(x.reason || "")}</span><span class="mono">${x.d > 0 ? "+" : ""}${x.d}</span></div>`).join("")}` : ""}
    <button class="btn sec2" style="margin-top:16px" onclick="document.querySelector('.sheet-bg').click()">Schließen</button>`);
  ms.forEach(m => m.read = true); sSave(); setTimeout(render, 50);
}
function openSos() {
  sheet(`<h3 class="serif">Hilfe</h3>
    <p style="margin-top:8px">Bei einem Notfall (Verletzung, jemand ist verloren gegangen, Bedrohung) <b>zuerst 112 anrufen</b>, dann eure Lehrkraft.</p>
    <div class="stack" style="margin-top:16px">
      ${S.tel ? `<a class="btn" href="tel:${esc(S.tel)}">${I("phone")} Lehrkraft anrufen</a>` : ""}
      <button class="btn berry" id="sosgo">${I("help")} Hilfe-Signal mit Standort senden</button>
      <textarea class="inp" id="sosmsg" placeholder="Was ist los? (optional)" style="min-height:80px"></textarea>
      <a class="btn sec2" href="tel:112">${I("phone")} Notruf 112</a>
    </div>`, sh => {
    $("#sosgo", sh).onclick = async () => {
      const b = $("#sosgo", sh); b.disabled = true; b.textContent = "Standort wird bestimmt …";
      let pos = null; try { pos = await getPos({ timeout: 8000 }); } catch (e) {}
      send("sos", { msg: $("#sosmsg", sh).value.trim(), lat: pos ? +pos.lat.toFixed(5) : null, lng: pos ? +pos.lng.toFixed(5) : null, acc: pos ? Math.round(pos.acc) : null });
      b.textContent = "Hilfe-Signal gesendet"; vibrate(200);
      toast(`${I("check")}<div><b>Hilfe-Signal gesendet.</b><br>Bleibt, wo ihr seid. Eure Lehrkraft meldet sich.</div>`, 9000);
    };
  });
}
function openMap() {
  const sh = sheet(`<div class="spread" style="margin-bottom:12px"><h3 class="serif">Eure Route</h3><button class="iconbtn" onclick="document.querySelector('.sheet-bg').click()" aria-label="Schließen">${I("x")}</button></div><div id="map"></div>
    <p class="xs muted" style="margin-top:10px">Rot: nächste Station · Grün: erledigt · Gold: Treffpunkt</p>`, () => {
    const cur = sStation(); const c = cur ? R.places[cur.place] : R.meet;
    const m = leafletMap($("#map"), c, 16); if (!m) return;
    const pts = [];
    S.g.route.forEach((r, i) => { const p = R.places[r.place]; pts.push([p.lat, p.lng]); L.marker([p.lat, p.lng], { icon: mk(i < S.st.si ? "done" : i === S.st.si ? "cur" : "", i + 1) }).addTo(m).bindPopup(`<b>${esc(p.name)}</b><br>${esc(r.chapter)}`); });
    L.marker([R.meet.lat, R.meet.lng], { icon: mk("goal", "★") }).addTo(m).bindPopup("Treffpunkt");
    L.polyline(pts, { color: "#1F3A2E", weight: 2, dashArray: "4 6", opacity: .6 }).addTo(m);
    if (S.pos) L.marker([S.pos.lat, S.pos.lng], { icon: L.divIcon({ className: "", html: '<div class="medot"></div>', iconSize: [16, 16] }) }).addTo(m);
    m.fitBounds(L.latLngBounds(pts.concat([[R.meet.lat, R.meet.lng]])).pad(0.15));
    setTimeout(() => m.invalidateSize(), 350);
  });
  return sh;
}
async function openAlbum() {
  const ts = allTasks(S.g).filter(t => t.type === "photo");
  const items = [];
  for (const t of ts) { const b = await Photos.get(`${S.code}_${S.g.id}_${t.id}`).catch(() => null); if (b) items.push({ t, url: URL.createObjectURL(b) }); }
  sheet(`<h3 class="serif">Unsere Fotos</h3>
    ${items.length ? `<div class="grid2" style="margin-top:14px">${items.map(x => `<figure><img src="${x.url}" alt="${esc(x.t.title)}" style="border-radius:8px;aspect-ratio:1;object-fit:cover;width:100%"><figcaption class="xs muted" style="margin-top:4px">${esc(x.t.title)}</figcaption></figure>`).join("")}</div>` : `<p class="muted" style="padding:20px 0">Noch keine Fotos.</p>`}
    <button class="btn sec2" style="margin-top:16px" onclick="document.querySelector('.sheet-bg').click()">Schließen</button>`);
}
function renderCeremony() {
  const rk = S.st.ranking || [];
  const mine = rk.findIndex(r => r.g === S.g.id);
  app.innerHTML = topbar() + `
  <div class="hero in-up" style="text-align:center"><span class="tag brass">Siegerehrung</span>
  <h1 class="serif" style="margin-top:14px">${mine >= 0 ? `Platz ${mine + 1}` : "Ergebnis"}</h1>
  <p class="muted" style="margin-top:6px">${esc(S.st.team)} · <span class="mono">${mine >= 0 ? rk[mine].pts : sPoints()} Punkte</span></p></div>
  <div class="podium sec">${rk.map((r, i) => `<div class="prow in-up ${i === 0 ? "first" : ""} ${r.g === S.g.id ? "me" : ""}" style="--i:${i}"><span class="pl">${i + 1}</span><span class="grow"><b>${esc(r.team)}</b><div class="xs" style="opacity:.75">${esc(groupById(r.g).genre)}</div></span><span class="mono">${r.pts} P</span></div>`).join("")}</div>
  <p class="sec serif" style="font-size:26px;text-align:center;line-height:1.25">${esc(R.sentence.join(" ").replace(/ \./g, ".").replace(/([^.!?])$/, "$1."))}</p>
  <div class="sec"><button class="btn sec2" data-a="album">${I("image")} Unsere Fotos</button></div>`;
  bindCommon();
}

/* ═════════════════════════ TEACHER ═════════════════════════ */
const T = { cfg: null, evts: [], seen: {}, tab: "groups", G: {}, reviewed: {}, sos: [], openG: null, lastSosSeen: store.get("wr_sos_seen", {}) };

async function lkHash(pin) {
  const b = await crypto.subtle.digest("SHA-256", new TextEncoder().encode("wrhh:" + pin.trim()));
  return [...new Uint8Array(b)].map(x => x.toString(16).padStart(2, "0")).join("");
}
function teacherBoot() {
  if (R.lkHash && store.get("wr_lk_ok", "") !== R.lkHash) return renderLkGate();
  T.cfg = store.get("wr_teacher", null);
  const qr = qs.get("r");
  if (qr && (!T.cfg || T.cfg.code !== qr.toUpperCase())) {
    T.cfg = { code: qr.toUpperCase(), end: qs.get("e") ? qs.get("e").padStart(4, "0").replace(/^(\d\d)(\d\d)$/, "$1:$2") : "", tel: (T.cfg && T.cfg.tel) || "", created: now() };
    store.set("wr_teacher", T.cfg);
  }
  if (T.cfg && !T.cfg.end && R.meetTime) { T.cfg.end = R.meetTime; store.set("wr_teacher", T.cfg); }
  if (qr) history.replaceState(null, "", location.pathname + location.hash);
  if (!T.cfg) return renderSetup();
  Sync.start(TOPIC(T.cfg.code), 6000, null);
  Sync.on(evts => { let ch = false; for (const e of evts) { if (!e.e || T.seen[e.e]) continue; T.seen[e.e] = 1; T.evts.push(e); ch = true; } if (ch) { reduce(); tRender(); } });
  reduce(); tRender();
  setInterval(() => { if (!$(".sheet")) tRender(); }, 30000);
}
function linkFor(g) {
  const base = location.origin + location.pathname;
  const p = new URLSearchParams({ r: T.cfg.code, g: g.id });
  if (T.cfg.end) p.set("e", T.cfg.end.replace(":", ""));
  if (T.cfg.tel) p.set("t", T.cfg.tel);
  if (SRV !== "https://ntfy.sh") p.set("srv", SRV);
  return `${base}?${p}`;
}
function qrSvg(text) {
  if (!window.qrcode) return "";
  const q = qrcode(0, "M"); q.addData(text); q.make();
  return q.createSvgTag({ cellSize: 4, margin: 2, scalable: true });
}
function renderLkGate() {
  app.className = "";
  app.innerHTML = `
  <div class="hero in-up"><div class="eyebrow">Nur für Lehrkräfte</div><h1 class="serif" style="margin-top:10px">Cockpit</h1></div>
  <div class="card stack in-up" style="--i:1">
    <div><label class="f" for="lkp">Lehrkraft-Code</label><input class="inp mono" id="lkp" inputmode="numeric" autocomplete="off" style="font-size:24px"></div>
    <button class="btn" id="lkgo">Öffnen ${I("arrow")}</button>
    <p class="xs muted" id="lkmsg">Das Gerät merkt sich den Code. Danach öffnet sich das Cockpit direkt.</p>
  </div>`;
  const go = async () => {
    const h = await lkHash($("#lkp").value);
    if (h === R.lkHash) { store.set("wr_lk_ok", h); teacherBoot(); }
    else { $("#lkmsg").textContent = "Der Code stimmt nicht."; $("#lkp").value = ""; vibrate([60, 40, 60]); }
  };
  $("#lkgo").onclick = go;
  $("#lkp").onkeydown = e => { if (e.key === "Enter") go(); };
}
function renderSetup() {
  app.className = "";
  const def = new Date(now() + 100 * 60000); const defEnd = `${String(def.getHours()).padStart(2, "0")}:${String(Math.round(def.getMinutes() / 5) * 5 % 60).padStart(2, "0")}`;
  app.innerHTML = `
  <div class="hero in-up"><div class="eyebrow">Lehrkraft</div><h1 class="serif" style="margin-top:10px">Rallye anlegen</h1>${SKYLINE}</div>
  <div class="card stack in-up" style="--i:1">
    <div><label class="f" for="se">Treffpunkt-Uhrzeit (Ende)</label><input class="inp mono" id="se" type="time" value="${defEnd}"><p class="xs muted" style="margin-top:6px">Die Schüler sehen einen Countdown. 12 Minuten vorher werden sie zum Treffpunkt geschickt.</p></div>
    <div><label class="f" for="st">Ihre Handynummer (optional)</label><input class="inp mono" id="st" type="tel" placeholder="0170 …"><p class="xs muted" style="margin-top:6px">Erscheint im Hilfe-Menü als Anruf-Knopf. Wird nur in den Gruppenlinks gespeichert, nicht online.</p></div>
    <button class="btn" id="sgo">Rallye anlegen ${I("arrow")}</button>
  </div>
  <div class="card sunk sec in-up small" style="--i:2"><b>Schon angelegt?</b> Auf einem zweiten Gerät den Code eingeben, um dieselbe Rallye zu steuern.
    <div class="row" style="margin-top:10px"><input class="inp mono" id="sc" placeholder="STERN-4KQ2" autocapitalize="characters"><button class="btn small" id="sco">Öffnen</button></div></div>`;
  $("#sgo").onclick = () => {
    const words = ["STERN", "ZIMT", "ALSTER", "NUSS", "KERZE", "TANNE", "GLOCKE", "ENGEL"];
    const abc = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789"; let r = ""; const a = new Uint32Array(5); crypto.getRandomValues(a); a.forEach(x => r += abc[x % abc.length]);
    T.cfg = { code: `${words[a[0] % words.length]}-${r}`, end: $("#se").value, tel: $("#st").value.trim(), created: now() };
    store.set("wr_teacher", T.cfg); location.hash = "#lk"; location.reload();
  };
  $("#sco").onclick = () => { const c = $("#sc").value.trim().toUpperCase(); if (c.length < 5) return; T.cfg = { code: c, end: $("#se").value, tel: $("#st").value.trim(), created: now() }; store.set("wr_teacher", T.cfg); location.reload(); };
}

function emptyG(g) { return { g, joined: null, team: g.team, n: null, si: 0, checkins: {}, answers: {}, hints: {}, adj: [], last: null, sos: [], ok: null, done: false, events: [], reported: null }; }
function reduce() {
  const G = {}; R.groups.forEach(g => G[g.id] = emptyG(g));
  const rev = {}; const sos = [];
  const evs = T.evts.slice().sort((a, b) => (a._t || a.ts) - (b._t || b.ts) || a.ts - b.ts);
  T.phase = null; T.lastCheck = null;
  for (const e of evs) {
    if (e.from === "lk") {
      if (e.ref) rev[e.ref] = e.t === "reject" ? "reject" : e.t === "pts" ? "bonus" : "ok";
      if (e.t === "pts") { const tg = e.to === "all" ? Object.values(G) : [G[e.to]]; tg.forEach(x => x && x.adj.push({ d: e.d, reason: e.reason, ts: e.ts })); }
      if (e.t === "reject" && G[e.to]) { const a = G[e.to].answers[e.q]; if (a && a.ts < e.ts) a.rejected = true; }
      if (e.t === "phase") T.phase = e.p;
      if (e.t === "check") T.lastCheck = e;
      if (e.t === "skip" && G[e.to]) G[e.to].events.push({ ts: e.ts, txt: `Station ${e.s + 1} übersprungen (Lehrkraft)` });
      if (e.t === "msg") { const tg = e.to === "all" ? Object.values(G) : [G[e.to]]; tg.forEach(x => x && x.events.push({ ts: e.ts, txt: `Nachricht: ${e.text}`, lk: 1 })); }
      continue;
    }
    const x = G[e.g]; if (!x) continue;
    x.last = Math.max(x.last || 0, e.ts);
    if (typeof e.s === "number" && e.t !== "submit") x.si = Math.max(x.si, e.s);
    const gr = x.g; const stn = gr.route[e.s];
    switch (e.t) {
      case "join": x.joined = e.ts; x.team = e.team || gr.team; x.n = e.n; x.events.push({ ts: e.ts, txt: `Gestartet (${e.n} Personen)` }); break;
      case "checkin": x.checkins[e.s] = { mode: e.m, ts: e.ts, lat: e.lat, lng: e.lng, d: e.d }; x.events.push({ ts: e.ts, txt: `Eingecheckt: ${stn ? R.places[stn.place].name : ""}${e.m === "manual" ? " (ohne GPS)" : ""}`, warn: e.m === "manual" }); break;
      case "submit": { const t = findTask(gr, e.q); x.answers[e.q] = { ...e, ts: e.ts, task: t }; x.events.push({ ts: e.ts, txt: `${t ? t.title : e.q}: +${e.pts}` }); break; }
      case "hint": x.hints[e.q] = 1; x.events.push({ ts: e.ts, txt: `Tipp genutzt (${e.q})` }); break;
      case "adv": x.si = Math.max(x.si, e.s); x.events.push({ ts: e.ts, txt: `Weiter zu Station ${e.s + 1}` }); break;
      case "done": x.done = true; x.si = gr.route.length; x.events.push({ ts: e.ts, txt: "Alle Stationen geschafft" }); break;
      case "ping": x.reported = e.pts; break;
      case "ok": if (T.lastCheck && e.ref === T.lastCheck.e) x.ok = e.ts; x.events.push({ ts: e.ts, txt: "Statusabfrage: alles gut" }); break;
      case "sos": x.sos.push(e); sos.push({ ...e, team: x.team }); x.events.push({ ts: e.ts, txt: `HILFE: ${e.msg || "ohne Text"}`, warn: 1 }); break;
    }
  }
  Object.values(G).forEach(x => {
    let p = 0; Object.values(x.checkins).forEach(c => { if (c.mode === "gps") p += R.checkinPoints; else if (c.mode === "manual") p -= R.manualCheckinPenalty; });
    Object.values(x.answers).forEach(a => { if (!a.rejected) p += a.pts || 0; });
    p -= Object.keys(x.hints).length * R.hintCost; x.adj.forEach(a => p += a.d); x.pts = p;
    x.events.sort((a, b) => b.ts - a.ts);
  });
  T.G = G; T.rev = rev; T.sosList = sos;
}
function pending() {
  const out = [];
  Object.values(T.G).forEach(x => Object.values(x.answers).forEach(a => { if (a.rv && !a.rejected && !T.rev[a.e]) out.push({ x, a }); }));
  return out.sort((p, q) => q.a.ts - p.a.ts);
}
function tSend(t, extra) { return Sync.send({ t, from: "lk", ...extra }); }
function stale(x) { return x.joined && !x.done && x.last && now() - x.last > 12 * 60000; }
function statusOf(x) {
  if (!x.joined) return `<span class="tag grey">noch nicht gestartet</span>`;
  const openSos = x.sos.filter(s => !T.lastSosSeen[s.e]);
  if (openSos.length) return `<span class="tag berry">Hilfe angefordert</span>`;
  if (x.done) return `<span class="tag ok">am Ziel</span>`;
  if (stale(x)) return `<span class="tag warn">seit ${Math.round((now() - x.last) / 60000)} min still</span>`;
  const stn = x.g.route[x.si]; const ci = x.checkins[x.si];
  return ci ? `<span class="tag">an Station ${x.si + 1}</span>` : `<span class="tag grey">unterwegs zu ${x.si + 1}</span>`;
}

function tRender() {
  if (!T.cfg) return;
  app.className = "wide";
  const pend = pending();
  const sosOpen = (T.sosList || []).filter(s => !T.lastSosSeen[s.e]);
  const endTxt = T.cfg.end ? `Treffpunkt ${T.cfg.end}` : "";
  app.innerHTML = `
  <div class="top"><div class="brand"><div class="mark">${STAR_FILL}</div><b>Cockpit · <span class="mono">${esc(T.cfg.code)}</span></b></div>
    <span class="conn ${Sync.online ? "" : "off"} noprint"><i></i><span>${Sync.online ? "verbunden" : "offline"}</span></span></div>
  ${sosOpen.map(s => `<div class="card alert sec"><div class="spread"><b style="color:var(--berry)">${I("help").replace("<svg", '<svg style="width:18px;height:18px;vertical-align:-4px;margin-right:6px"')}Hilfe: Gruppe ${s.g} · ${esc(s.team)}</b><span class="mono xs">${fmtT(s.ts)}</span></div>
    <p style="margin-top:6px">${esc(s.msg || "Ohne Nachricht.")}</p>
    <div class="row wrap" style="margin-top:10px">${s.lat ? `<a class="btn small" href="https://www.google.com/maps?q=${s.lat},${s.lng}" target="_blank" rel="noopener">${I("pin")} Standort (±${s.acc || "?"} m)</a>` : `<span class="small muted">kein Standort übermittelt</span>`}
    <button class="btn small sec2" data-msg="${s.g}">${I("chat")} Antworten</button><button class="btn small sec2" data-sosok="${s.e}">Erledigt</button></div></div>`).join("")}
  <div class="sec spread wrap"><div><h1 class="serif" style="font-size:40px">Winterrallye</h1><p class="muted small">${endTxt}${T.phase ? ` · Phase: ${T.phase === "final" ? "Finale" : T.phase === "ceremony" ? "Siegerehrung" : T.phase}` : ""}</p></div></div>
  <div class="sec tabs noprint" role="tablist">
    ${[["groups", "Gruppen"], ["review", "Prüfen"], ["map", "Karte"], ["control", "Steuerung"], ["qr", "Startcodes"]].map(([k, l]) => `<button role="tab" class="${T.tab === k ? "on" : ""}" data-tab="${k}">${l}${k === "review" && pend.length ? `<span class="dot">${pend.length}</span>` : ""}</button>`).join("")}
  </div>
  <div class="sec" id="tb"></div>`;
  $$("[data-tab]").forEach(b => b.onclick = () => { T.tab = b.dataset.tab; tRender(); });
  $$("[data-sosok]").forEach(b => b.onclick = () => { T.lastSosSeen[b.dataset.sosok] = 1; store.set("wr_sos_seen", T.lastSosSeen); tRender(); });
  bindMsgBtns(app);
  ({ groups: tabGroups, review: tabReview, map: tabMap, control: tabControl, qr: tabQr })[T.tab]($("#tb"));
}
function bindMsgBtns(root) { $$("[data-msg]", root).forEach(b => b.onclick = () => openCompose(b.dataset.msg)); }

function tabGroups(el) {
  const xs = Object.values(T.G);
  const started = xs.filter(x => x.joined).length;
  el.innerHTML = `<div class="spread small muted" style="margin-bottom:12px"><span>${started} von 6 Gruppen gestartet · ${xs.filter(x => x.done).length} am Ziel</span><span>${T.lastCheck ? `Statusabfrage ${fmtT(T.lastCheck.ts)}: ${xs.filter(x => x.ok).length} Antworten` : ""}</span></div>
  <div class="gcards">${xs.map(x => {
    const nTasks = x.g.route[x.si] ? x.g.route[x.si].tasks.filter(t => x.answers[t.id] && !x.answers[t.id].rejected).length : 0;
    return `<button class="gc ${x.sos.some(s => !T.lastSosSeen[s.e]) ? "sos" : ""}" data-g="${x.g.id}">
      <div class="spread"><div class="row"><span class="gnum" style="background:${x.g.color}">${x.g.id}</span><div><b>${esc(x.team)}</b><div class="xs muted">${esc(x.g.genre)}${x.n ? ` · ${x.n} Pers.` : ""}</div></div></div><span class="mono" style="font-size:20px">${x.pts}</span></div>
      <div class="bar">${x.g.route.map((r, i) => `<i class="${i < x.si ? "d" : i === x.si && x.joined ? "c" : ""}"></i>`).join("")}<i class="${x.done ? "d" : ""}"></i></div>
      <div class="spread">${statusOf(x)}<span class="xs muted">${x.last ? ago(x.last) : ""}</span></div>
      ${x.joined && !x.done && x.g.route[x.si] ? `<div class="xs muted">${esc(R.places[x.g.route[x.si].place].name)} · ${nTasks}/2 Aufgaben${x.checkins[x.si] && x.checkins[x.si].mode === "manual" ? " · ohne GPS eingecheckt" : ""}</div>` : ""}
    </button>`; }).join("")}</div>`;
  $$("[data-g]", el).forEach(b => b.onclick = () => openGroup(+b.dataset.g));
}
function openGroup(id) {
  const x = T.G[id]; const g = x.g;
  const sh = sheet(`<div class="spread"><div class="row"><span class="gnum" style="background:${g.color}">${g.id}</span><div><h3 class="serif">${esc(x.team)}</h3><div class="xs muted">${esc(g.genre)} · ${x.pts} Punkte</div></div></div><button class="iconbtn" data-close aria-label="Schließen">${I("x")}</button></div>
    <div class="grid2" style="margin-top:16px">
      <button class="btn small sec2" data-msg="${id}">${I("chat")} Nachricht</button>
      <button class="btn small sec2" data-hint="${id}">${I("bulb")} Tipp senden</button>
      <button class="btn small sec2" data-pts="${id}">${I("plus")} Punkte</button>
      <button class="btn small sec2" data-skip="${id}" ${x.done || !x.joined ? "disabled" : ""}>${I("skip")} Station überspringen</button>
    </div>
    <div class="hr"></div>
    <div class="eyebrow">Route</div>
    <ol style="list-style:none;margin-top:6px" class="small">${g.route.map((r, i) => `<li class="spread" style="padding:6px 0;border-bottom:1px solid var(--line)"><span>${i + 1}. ${esc(R.places[r.place].name)} <span class="muted">· ${esc(r.chapter)}</span></span><span class="mono xs">${i < x.si ? "✓" : i === x.si && !x.done ? "jetzt" : ""}</span></li>`).join("")}</ol>
    <div class="hr"></div>
    <div class="eyebrow">Abgaben</div>
    <div class="stack" style="margin-top:8px">${allTasks(g).map(t => { const a = x.answers[t.id]; if (!a) return ""; return `<div class="small"><b>${esc(t.title)}</b> <span class="mono muted">+${a.pts}${a.rejected ? " · zurückgegeben" : ""}</span><div style="white-space:pre-wrap">${esc(a.ans || "")}</div>${a.photo ? `<img src="${esc(a.photo)}" alt="" style="border-radius:8px;margin-top:6px;max-height:220px;object-fit:cover;width:100%">` : ""}</div>`; }).join("") || '<p class="muted small">Noch nichts.</p>'}</div>
    <div class="hr"></div>
    <div class="eyebrow">Verlauf</div>
    <ul class="tl" style="margin-top:6px">${x.events.slice(0, 40).map(e => `<li><span class="mono">${fmtT(e.ts)}</span><span style="${e.warn ? "color:var(--berry)" : e.lk ? "color:var(--muted)" : ""}">${esc(e.txt)}</span></li>`).join("") || '<li class="muted">Noch keine Aktivität.</li>'}</ul>`);
  $("[data-close]", sh).onclick = closeSheet;
  bindMsgBtns(sh);
  $("[data-hint]", sh).onclick = () => openCompose(id, "hint");
  $("[data-pts]", sh).onclick = () => openPoints(id);
  const sk = $("[data-skip]", sh); if (sk) sk.onclick = () => { if (!confirmInline(sk, "Wirklich überspringen?")) return; tSend("skip", { to: id, s: x.si }); toast(`${I("check")}<div>Gruppe ${id} geht zur nächsten Station.</div>`); closeSheet(); };
}
function confirmInline(btn, q) { if (btn.dataset.armed) return true; btn.dataset.armed = 1; btn.innerHTML = q; setTimeout(() => { delete btn.dataset.armed; }, 4000); return false; }

const PRESETS = ["Noch 15 Minuten. Plant den Weg zum Treffpunkt ein.", "Bitte meldet euch kurz bei mir.", "Super Arbeit bisher, weiter so!", "Bitte bleibt als Gruppe zusammen.", "Ihr hängt etwas hinterher: Lasst die aktuelle Aufgabe aus, wenn ihr feststeckt."];
function openCompose(to, kind = "msg") {
  const toAll = to === "all";
  const sh = sheet(`<h3 class="serif">${kind === "hint" ? "Tipp senden" : "Nachricht"} an ${toAll ? "alle Gruppen" : `Gruppe ${to}`}</h3>
    ${kind === "msg" ? `<div class="stack" style="margin-top:12px">${PRESETS.map(p => `<button class="opt" data-p="${esc(p)}">${esc(p)}</button>`).join("")}</div>` : (() => { const x = T.G[to]; const st = x && x.g.route[x.si]; return st ? `<div class="card sunk small" style="margin-top:12px">${st.tasks.map(t => `<div style="padding:4px 0"><b>${esc(t.title)}</b>${t.hint ? `<br><span class="muted">Hinterlegter Tipp: ${esc(t.hint)}</span>` : ""}${t.expect ? `<br><span class="muted">Erwartung: ${esc(t.expect)}</span>` : ""}</div>`).join("")}</div>` : ""; })()}
    <textarea class="inp" id="cm" style="margin-top:12px;min-height:90px" placeholder="Eigener Text …"></textarea>
    <button class="btn" id="cs" style="margin-top:12px">${I("send")} Senden</button>`, () => {});
  $$("[data-p]", sh).forEach(b => b.onclick = () => { $("#cm", sh).value = b.dataset.p; });
  $("#cs", sh).onclick = () => { const v = $("#cm", sh).value.trim(); if (!v) return; tSend(kind === "hint" ? "hint" : "msg", { to: toAll ? "all" : +to, text: v }); closeSheet(); toast(`${I("check")}<div>Gesendet.</div>`); setTimeout(() => Sync.tick(), 800); };
}
function openPoints(to) {
  const sh = sheet(`<h3 class="serif">Punkte für ${to === "all" ? "alle Gruppen" : `Gruppe ${to}`}</h3>
    <div class="seg" style="grid-template-columns:repeat(6,1fr);margin-top:14px">${[-10, -5, 5, 10, 15, 20].map(d => `<button data-d="${d}">${d > 0 ? "+" : ""}${d}</button>`).join("")}</div>
    <input class="inp" id="pr" placeholder="Grund (sehen die Schüler)" style="margin-top:12px">
    <button class="btn" id="ps" style="margin-top:12px" disabled>Vergeben</button>`);
  let d = 0; $$("[data-d]", sh).forEach(b => b.onclick = () => { $$("[data-d]", sh).forEach(x => x.classList.remove("on")); b.classList.add("on"); d = +b.dataset.d; $("#ps", sh).disabled = false; });
  $("#ps", sh).onclick = () => { tSend("pts", { to: to === "all" ? "all" : +to, d, reason: $("#pr", sh).value.trim() || (d > 0 ? "Bonus" : "Abzug") }); closeSheet(); toast(`${I("check")}<div>Punkte vergeben.</div>`); setTimeout(() => Sync.tick(), 800); };
}

function tabReview(el) {
  const list = pending();
  const done = []; Object.values(T.G).forEach(x => Object.values(x.answers).forEach(a => { if (a.rv && T.rev[a.e]) done.push({ x, a }); }));
  el.innerHTML = `<p class="small muted" style="margin-bottom:12px">Texte und Fotos haben ihre Grundpunkte schon. Sie können Bonus geben oder die Aufgabe zurückgeben, dann verliert die Gruppe die Punkte, bis sie nachbessert. Fotolinks verfallen nach etwa 3 Stunden.</p>
  ${list.length ? `<div class="gcards">${list.map(({ x, a }) => subCard(x, a, true)).join("")}</div>` : `<div class="card sunk" style="text-align:center;padding:40px 20px"><p class="serif" style="font-size:24px">Alles geprüft.</p><p class="muted small">Neue Abgaben erscheinen hier automatisch.</p></div>`}
  ${done.length ? `<details class="sec"><summary class="eyebrow" style="cursor:pointer">Bereits geprüft (${done.length})</summary><div class="gcards" style="margin-top:12px">${done.sort((p, q) => q.a.ts - p.a.ts).map(({ x, a }) => subCard(x, a, false)).join("")}</div></details>` : ""}`;
  $$("[data-rv]", el).forEach(b => b.onclick = () => {
    const [verdict, gid, ref, q] = b.dataset.rv.split("|"); const x = T.G[gid]; const a = x.answers[q]; const t = a.task;
    if (verdict === "ok") tSend("rev", { ref, to: +gid });
    if (verdict === "b5" || verdict === "b10") tSend("pts", { to: +gid, d: verdict === "b5" ? 5 : 10, reason: `Bonus: ${t ? t.title : q}`, ref });
    if (verdict === "rej") { const why = prompt("Kurzer Hinweis für die Gruppe (optional):", "") ; if (why === null) return; tSend("reject", { to: +gid, q, ref, reason: why }); }
    T.rev[ref] = verdict; tRender(); setTimeout(() => Sync.tick(), 800);
  });
}
function subCard(x, a, actions) {
  const t = a.task || {};
  const key = (v) => `${v}|${x.g.id}|${a.e}|${a.q}`;
  return `<div class="sub"><div class="spread"><div class="row"><span class="gnum" style="background:${x.g.color};width:26px;height:26px;font-size:12px">${x.g.id}</span><b class="small">${esc(t.title || a.q)}</b></div><span class="mono xs muted">${fmtT(a.ts)} · +${a.pts}</span></div>
    ${a.photo ? `<a href="${esc(a.photo)}" target="_blank" rel="noopener"><img src="${esc(a.photo)}" alt="Foto von Gruppe ${x.g.id}" loading="lazy"></a>` : ""}
    <div class="ans">${esc(a.ans || "")}</div>
    ${t.expect ? `<div class="expect">Erwartet: ${esc(t.expect)}</div>` : ""}
    ${actions ? `<div class="row wrap" style="margin-top:12px"><button class="btn small" data-rv="${key("ok")}">${I("check")} Passt</button><button class="btn small sec2" data-rv="${key("b5")}">+5</button><button class="btn small sec2" data-rv="${key("b10")}">+10</button><button class="btn small sec2" data-rv="${key("rej")}" style="color:var(--berry)">Zurückgeben</button></div>` : `<div class="xs muted" style="margin-top:8px">${T.rev[a.e] === "reject" ? "zurückgegeben" : T.rev[a.e] === "bonus" ? "Bonus vergeben" : "geprüft"}</div>`}
  </div>`;
}

function tabMap(el) {
  el.innerHTML = `<div id="map" style="height:64dvh"></div><p class="xs muted" style="margin-top:8px">Zahlen in Farbe: letzter bekannter Standort jeder Gruppe (beim Einchecken oder Hilfe-Signal). Graue Punkte: Stationen.</p>`;
  const m = leafletMap($("#map", el), R.meet, 16); if (!m) return;
  const b = [];
  Object.entries(R.places).forEach(([k, p]) => { b.push([p.lat, p.lng]); L.circleMarker([p.lat, p.lng], { radius: 6, color: "#696A61", weight: 1.5, fillColor: "#fff", fillOpacity: 1 }).addTo(m).bindTooltip(p.name); });
  L.marker([R.meet.lat, R.meet.lng], { icon: mk("goal", "★") }).addTo(m).bindTooltip("Treffpunkt");
  Object.values(T.G).forEach(x => {
    let pos = null;
    const lastSos = x.sos[x.sos.length - 1];
    const ci = Object.entries(x.checkins).sort((p, q) => q[1].ts - p[1].ts)[0];
    if (lastSos && lastSos.lat) pos = { lat: lastSos.lat, lng: lastSos.lng };
    else if (ci) { const c = ci[1]; const st = x.g.route[+ci[0]]; pos = c.lat ? { lat: c.lat, lng: c.lng } : st ? R.places[st.place] : null; }
    if (!pos) return;
    L.marker([pos.lat, pos.lng], { icon: L.divIcon({ className: "", html: `<div class="mk" style="background:${x.g.color};border-color:#fff;color:#fff">${x.g.id}</div>`, iconSize: [30, 30], iconAnchor: [15, 15] }) }).addTo(m).bindPopup(`<b>${esc(x.team)}</b><br>${x.pts} Punkte<br>${x.last ? ago(x.last) : ""}`);
  });
  m.fitBounds(L.latLngBounds(b).pad(0.1)); setTimeout(() => m.invalidateSize(), 200);
}

function tabControl(el) {
  const xs = Object.values(T.G);
  el.innerHTML = `<div class="tlay"><div class="stack">
    <div class="card"><div class="eyebrow">An alle</div><div class="grid2" style="margin-top:12px">
      <button class="btn sec2" data-msg="all">${I("chat")} Nachricht</button>
      <button class="btn sec2" id="ck">${I("users")} Statusabfrage</button></div>
      <p class="xs muted" style="margin-top:10px">Statusabfrage: Jede Gruppe bekommt „Alles gut?“ und antwortet mit einem Tipp. Antworten sehen Sie unter „Gruppen“.</p></div>
    <div class="card"><div class="eyebrow">Ablauf</div>
      <div class="stack" style="margin-top:12px">
        <button class="btn sec2" id="fin">${I("flag")} Finale: alle zum Treffpunkt</button>
        <p class="xs muted">Alle Gruppen bekommen sofort den Hinweis, ihre Aufgaben liegen zu lassen und zum Treffpunkt zu kommen.</p>
        <button class="btn sec2" id="sent">${I("star")} Schlusssatz gelegt: +${R.finaleBonus} für alle</button>
        <p class="xs muted">Am Treffpunkt stellen sich die Gruppen mit ihren Wörtern auf: <i>${R.sentence.map((w, i) => `${w === "." ? "Punkt" : w} (${i + 1})`).join(" · ")}</i></p>
        <button class="btn" id="cer">${I("trophy")} Siegerehrung starten</button>
        <p class="xs muted">Öffnet bei Ihnen eine Vollbild-Enthüllung von Platz 6 bis 1 und schickt die Rangliste auf alle Handys.</p>
      </div></div>
  </div><div class="stack">
    <div class="card"><div class="eyebrow">Rangliste jetzt</div>
      <div class="podium" style="margin-top:10px">${xs.slice().sort((a, b) => b.pts - a.pts).map((x, i) => `<div class="prow" style="padding:10px 12px"><span class="pl" style="font-size:24px">${i + 1}</span><span class="grow small"><b>${esc(x.team)}</b></span><span class="mono">${x.pts}</span></div>`).join("")}</div></div>
    <div class="card"><div class="eyebrow">Sichern</div><div class="stack" style="margin-top:12px">
      <button class="btn sec2" id="csv">${I("download")} Ergebnisse als CSV</button>
      <button class="btn sec2" id="pics">${I("image")} Alle Fotos herunterladen</button>
      <p class="xs muted">Fotos liegen nur rund 3 Stunden auf dem Server. Direkt nach der Rallye sichern.</p></div></div>
    <div class="card"><div class="eyebrow">Treffpunkt-Uhrzeit</div><div class="row" style="margin-top:10px"><input class="inp mono" id="cend" type="time" value="${esc(T.cfg.end || "")}"><button class="btn small" id="cendgo">Senden</button></div><p class="xs muted" style="margin-top:6px">Schickt allen Gruppen die Uhrzeit für den Countdown.</p></div>
    <div class="card sunk small"><b>Neue Rallye</b><p class="muted xs" style="margin-top:4px">Löscht nur die Einstellungen auf diesem Gerät.</p><button class="btn small sec2" id="reset" style="margin-top:10px">Zurücksetzen</button></div>
  </div></div>`;
  bindMsgBtns(el);
  $("#ck", el).onclick = () => { tSend("check", { to: "all" }); toast(`${I("check")}<div>Statusabfrage gesendet.</div>`); setTimeout(() => Sync.tick(), 800); };
  $("#fin", el).onclick = e => { if (!confirmInline(e.currentTarget, "Wirklich alle rufen? Nochmal tippen")) return; tSend("phase", { p: "final", to: "all" }); toast(`${I("flag")}<div>Finale ausgelöst.</div>`); };
  $("#sent", el).onclick = e => { if (!confirmInline(e.currentTarget, "Bonus vergeben? Nochmal tippen")) return; tSend("pts", { to: "all", d: R.finaleBonus, reason: "Schlusssatz gelegt" }); toast(`${I("star")}<div>+${R.finaleBonus} für alle.</div>`); setTimeout(() => Sync.tick(), 800); };
  $("#cer", el).onclick = () => startReveal();
  $("#cendgo", el).onclick = () => { const v = $("#cend", el).value; if (!v) return; T.cfg.end = v; store.set("wr_teacher", T.cfg); tSend("end", { to: "all", hm: v.replace(":", "") }); toast(`${I("clock")}<div>Uhrzeit ${esc(v)} an alle gesendet.</div>`); setTimeout(() => Sync.tick(), 800); tRender(); };
  $("#csv", el).onclick = () => {
    const rows = [["Gruppe", "Team", "Szenario", "Punkte", "Stationen", "Aufgabe", "Antwort", "Punkte Aufgabe", "Zeit"]];
    xs.forEach(x => { const as = Object.values(x.answers); if (!as.length) rows.push([x.g.id, x.team, x.g.genre, x.pts, x.si, "", "", "", ""]); as.forEach(a => rows.push([x.g.id, x.team, x.g.genre, x.pts, x.si, a.task ? a.task.title : a.q, (a.ans || "").replace(/\n/g, " / "), a.rejected ? 0 : a.pts, fmtT(a.ts)])); });
    downloadFile(`winterrallye-${T.cfg.code}.csv`, "﻿" + rows.map(r => r.map(c => `"${String(c).replace(/"/g, '""')}"`).join(";")).join("\n"), "text/csv");
  };
  $("#pics", el).onclick = async () => {
    const ps = []; xs.forEach(x => Object.values(x.answers).forEach(a => { if (a.photo) ps.push({ x, a }); }));
    if (!ps.length) return toast("Keine Fotos vorhanden.");
    toast(`${I("download")}<div>${ps.length} Fotos werden geladen …</div>`);
    for (const { x, a } of ps) { try { const r = await fetch(a.photo); const b = await r.blob(); const u = URL.createObjectURL(b); const l = document.createElement("a"); l.href = u; l.download = `gruppe${x.g.id}-${a.q}.jpg`; document.body.appendChild(l); l.click(); l.remove(); await new Promise(r => setTimeout(r, 600)); } catch (e) {} }
  };
  $("#reset", el).onclick = e => { if (!confirmInline(e.currentTarget, "Sicher? Nochmal tippen")) return; localStorage.removeItem("wr_teacher"); location.reload(); };
}
function startReveal() {
  const rk = Object.values(T.G).filter(x => x.joined).sort((a, b) => b.pts - a.pts).map(x => ({ g: x.g.id, team: x.team, pts: x.pts }));
  if (!rk.length) return toast("Noch keine Gruppe gestartet.");
  let i = rk.length; const ov = document.createElement("div"); ov.className = "reveal"; document.body.appendChild(ov);
  const show = () => {
    if (i === rk.length) { ov.innerHTML = `<div class="eyebrow" style="color:#E2C98F">Winterrallye Hamburg</div><div class="nm">Siegerehrung</div><div class="hint">Tippen für Platz ${rk.length}</div>`; return; }
    const r = rk[i]; ov.innerHTML = `<div class="eyebrow" style="color:#E2C98F">Platz</div><div class="pl">${i + 1}</div><div class="nm">${esc(r.team)}</div><div class="pp">${r.pts} Punkte</div><div class="hint">${i > 0 ? "Tippen für den nächsten Platz" : "Tippen zum Schließen"}</div>`;
  };
  let started = false; show();
  ov.onclick = () => {
    if (!started) { started = true; tSend("phase", { p: "ceremony", ranking: rk, to: "all" }); }
    if (i === 0) { ov.remove(); return; }
    i--; show();
  };
}
function tabQr(el) {
  el.innerHTML = `<div class="spread noprint" style="margin-bottom:14px"><p class="small muted">Jede Gruppe scannt ihren Code mit einem Handy. Der Code enthält Gruppe, Uhrzeit${T.cfg.tel ? " und Ihre Nummer" : ""}.</p><button class="btn small sec2" onclick="window.print()">Drucken</button></div>
  <div class="card sunk noprint" style="margin-bottom:14px"><div class="spread"><div><div class="eyebrow">Rallye-Code</div><div class="code">${esc(T.cfg.code)}</div></div><div class="small muted" style="text-align:right">Für manuelle Eingabe<br>oder zweites Lehrkraft-Gerät</div></div></div>
  <div class="qrgrid">${R.groups.map(g => { const l = linkFor(g); return `<div class="qr"><div class="spread"><span class="gnum" style="background:${g.color}">${g.id}</span><span class="tag">${esc(g.genre)}</span></div><b class="serif" style="font-size:24px">${esc(g.team)}</b>${qrSvg(l)}<div class="xs muted">${g.route.map(r => R.places[r.place].name).join(" → ")} → Treffpunkt</div><div class="row noprint"><button class="btn small sec2" data-copy="${esc(l)}">Link kopieren</button><a class="btn small sec2" href="${esc(l)}" target="_blank" rel="noopener">Testen</a></div></div>`; }).join("")}</div>`;
  $$("[data-copy]", el).forEach(b => b.onclick = async () => { try { await navigator.clipboard.writeText(b.dataset.copy); toast("Link kopiert."); } catch (e) { prompt("Link:", b.dataset.copy); } });
}

/* ───────── boot ───────── */
function boot() {
  if (location.hash.startsWith("#lk")) teacherBoot(); else studentBoot();
  window.addEventListener("hashchange", () => location.reload());
  if ("serviceWorker" in navigator && location.protocol === "https:") navigator.serviceWorker.register("sw.js").catch(() => {});
}
boot();
})();
