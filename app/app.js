/* =====================================================================
   แอปลงเวลาทำงาน (mobile web app / PWA)
   ---------------------------------------------------------------------
   หลัง Deploy attendance/Code.gs แล้ว ให้ใส่ URL ของ Web App ที่นี่
   ทุกเครื่องจะเชื่อมต่อให้อัตโนมัติ (ถ้าเว้นว่าง แอปจะเปิดเป็นโหมดทดลอง)
   ===================================================================== */
const ATT_GAS_URL = 'https://script.google.com/macros/s/AKfycbwQF8xRIRkxveVXrjfL_UNdPr-0oY8Riy5-XkzJ4NHAoW3nHG0iGkuUc_k8Wm4tPDqJdg/exec';

const LS_URL = 'att_gas_url', LS_SESSION = 'att_session_v1', LS_CACHE = 'att_cache_v1', SS_DEMO = 'att_demo';
const pad2 = n => String(n).padStart(2, '0');
const ymdOf = d => `${d.getFullYear()}-${pad2(d.getMonth()+1)}-${pad2(d.getDate())}`;
const $ = (s, el) => (el || document).querySelector(s);
const $$ = (s, el) => [...(el || document).querySelectorAll(s)];

function attGasUrl(){
  try{ if(sessionStorage.getItem(SS_DEMO) === '1') return ''; }catch(e){}
  try{ return localStorage.getItem(LS_URL) || ATT_GAS_URL; }catch(e){ return ATT_GAS_URL; }
}
const isDemo = () => !attGasUrl();

/* ------------------------------------------------------------ icons */
const IC = {
  home:'<path d="M3 11.5 12 4l9 7.5"/><path d="M5 10v10h14V10"/><path d="M10 20v-5h4v5"/>',
  history:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
  leave:'<rect x="3" y="5" width="18" height="16" rx="3"/><path d="M16 3v4M8 3v4M3 10h18M9 15l2 2 4-4"/>',
  me:'<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>',
  today:'<rect x="3" y="4" width="18" height="17" rx="3"/><path d="M8 2v4M16 2v4M3 9h18"/><circle cx="12" cy="15" r="2"/>',
  month:'<path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/>',
  settings:'<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.6 1.6 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.6 1.6 0 0 0-1.8-.3 1.6 1.6 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.6 1.6 0 0 0-1-1.5 1.6 1.6 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.6 1.6 0 0 0 .3-1.8 1.6 1.6 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.6 1.6 0 0 0 1.5-1 1.6 1.6 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.6 1.6 0 0 0 1.8.3H9a1.6 1.6 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.6 1.6 0 0 0 1 1.5 1.6 1.6 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.6 1.6 0 0 0-.3 1.8V9a1.6 1.6 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.6 1.6 0 0 0-1.5 1z"/>',
  pin:'<path d="M12 21s-7-6.2-7-11.5A7 7 0 0 1 19 9.5C19 14.8 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.5"/>',
  in:'<path d="M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4"/><path d="M10 17l5-5-5-5M15 12H3"/>',
  out:'<path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><path d="M16 17l5-5-5-5M21 12H9"/>',
  check:'<path d="M20 6 9 17l-5-5"/>',
  refresh:'<path d="M21 12a9 9 0 1 1-2.6-6.4L21 8"/><path d="M21 3v5h-5"/>',
  plus:'<path d="M12 5v14M5 12h14"/>',
  chevL:'<path d="m15 18-6-6 6-6"/>', chevR:'<path d="m9 18 6-6-6-6"/>',
  moon:'<path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/>',
  logout:'<path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4M16 17l5-5-5-5M21 12H9"/>',
  phone:'<rect x="6" y="2" width="12" height="20" rx="3"/><path d="M11 18h2"/>',
  download:'<path d="M12 3v12M7 10l5 5 5-5M5 21h14"/>',
  target:'<circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="3"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3"/>',
  x:'<path d="M18 6 6 18M6 6l12 12"/>',
  sun:'<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>',
  key:'<circle cx="7.5" cy="15.5" r="4.5"/><path d="m10.7 12.3 9.8-9.8M17 6l3 3M14 9l2 2"/>',
  search:'<circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/>'
};
const ic = (n, s) => `<svg class="ic" width="${s||20}" height="${s||20}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${IC[n]||''}</svg>`;

/* ------------------------------------------------------------ app state */
const App = {
  session: null,       // { token, role:'emp'|'admin', profile, config }
  me: null,            // { profile, config, today, recent, leaves }
  tab: 'home',
  histMonth: null,     // 'YYYY-MM'
  histCache: {},
  admin: { date: null, month: null, day: null, monthData: null, filter: 'all', q: '' },
  installEvt: null,
  render(){ renderTab(); }
};

function loadSession(){ try{ return JSON.parse(localStorage.getItem(LS_SESSION) || 'null'); }catch(e){ return null; } }
function saveSession(s){ App.session = s; try{ s ? localStorage.setItem(LS_SESSION, JSON.stringify(s)) : localStorage.removeItem(LS_SESSION); }catch(e){} }
function saveMeCache(){ try{ localStorage.setItem(LS_CACHE, JSON.stringify({ me: App.me, at: Date.now(), demo: isDemo() })); }catch(e){} }
function loadMeCache(){ try{ const c = JSON.parse(localStorage.getItem(LS_CACHE) || 'null'); return c && c.demo === isDemo() ? c.me : null; }catch(e){ return null; } }

/* ------------------------------------------------------------ backend */
async function api(action, payload){
  const body = Object.assign({ action }, payload || {});
  if(App.session && body.token === undefined) body.token = App.session.token;
  let res;
  if(isDemo()){
    try{ res = await DemoBackend.handle(body); }catch(e){ res = { error: e.message }; }
  } else {
    let r;
    try{ r = await fetch(attGasUrl(), { method:'POST', headers:{ 'Content-Type':'text/plain;charset=utf-8' }, body: JSON.stringify(body) }); }
    catch(e){ throw new Error('เชื่อมต่ออินเทอร์เน็ตไม่ได้ — ตรวจสอบสัญญาณแล้วลองใหม่'); }
    if(!r.ok) throw new Error('เซิร์ฟเวอร์ตอบกลับผิดพลาด (' + r.status + ')');
    try{ res = await r.json(); }catch(e){ throw new Error('URL ของ Apps Script ไม่ถูกต้อง หรือยังไม่ได้ Deploy แบบ Anyone'); }
  }
  if(res && res.error){
    if(res.error === 'SESSION_EXPIRED'){ saveSession(null); showLogin(); throw new Error('หมดเวลาการใช้งาน กรุณาเข้าสู่ระบบใหม่'); }
    throw new Error(res.error);
  }
  return res;
}

/* ------------------------------------------------------------ geolocation */
const Geo = { lat:null, lng:null, acc:null, at:0, err:'', watch:null, waiting:false };
function distanceM(lat1, lng1, lat2, lng2){
  const R = 6371000, r = Math.PI/180, dLa = (lat2-lat1)*r, dLo = (lng2-lng1)*r;
  const a = Math.sin(dLa/2)**2 + Math.cos(lat1*r)*Math.cos(lat2*r)*Math.sin(dLo/2)**2;
  return 2*R*Math.atan2(Math.sqrt(a), Math.sqrt(1-a));
}
function geoStart(){
  if(!('geolocation' in navigator)){ Geo.err = 'มือถือนี้ไม่รองรับการระบุตำแหน่ง'; updateGeoUI(); return; }
  if(Geo.watch != null) return;
  Geo.waiting = true; updateGeoUI();
  Geo.watch = navigator.geolocation.watchPosition(p => {
    Geo.lat = p.coords.latitude; Geo.lng = p.coords.longitude; Geo.acc = p.coords.accuracy; Geo.at = Date.now(); Geo.err = ''; Geo.waiting = false;
    if(isDemo() && DemoBackend.placeOfficeNear(Geo.lat, Geo.lng)) refreshConfig();
    updateGeoUI();
  }, e => {
    Geo.waiting = false;
    Geo.err = e.code === 1 ? 'ยังไม่ได้อนุญาตให้แอปเข้าถึงตำแหน่ง — เปิดสิทธิ์ Location ของเบราว์เซอร์แล้วกดลองใหม่'
            : e.code === 3 ? 'หาตำแหน่งไม่ทัน — ลองออกไปที่โล่งหรือเปิด GPS แล้วกดลองใหม่' : 'อ่านตำแหน่งไม่ได้ — เปิด GPS แล้วกดลองใหม่';
    updateGeoUI();
  }, { enableHighAccuracy:true, maximumAge:5000, timeout:20000 });
}
function geoRestart(){ if(Geo.watch != null){ navigator.geolocation.clearWatch(Geo.watch); Geo.watch = null; } Geo.err = ''; geoStart(); }
function officeCfg(){ return (App.me && App.me.config) || (App.session && App.session.config) || {}; }
function geoStatus(){
  const c = officeCfg();
  if(c.lat == null || c.lng == null) return { kind:'nooffice', text:'ยังไม่ได้ตั้งพิกัดสำนักงาน', sub:'แจ้งผู้ดูแลระบบให้ตั้งค่าพิกัด' };
  if(Geo.err) return { kind:'err', text:'ระบุตำแหน่งไม่ได้', sub:Geo.err };
  if(Geo.lat == null) return { kind:'wait', text:'กำลังค้นหาตำแหน่ง…', sub:'เปิด GPS ไว้เพื่อความแม่นยำ' };
  const d = Math.round(distanceM(Geo.lat, Geo.lng, c.lat, c.lng));
  const allow = Geo.acc && Geo.acc <= 60 ? Math.min(Geo.acc, 30) : 0;
  const inside = d - allow <= c.radius;
  return { kind: inside ? 'in' : 'out', d, inside,
    text: inside ? 'อยู่ในพื้นที่สำนักงาน' : 'อยู่นอกพื้นที่สำนักงาน',
    sub: `ห่างจุดลงเวลา ${fmtDist(d)} · รัศมี ${c.radius} ม.${Geo.acc ? ` · ความแม่นยำ ±${Math.round(Geo.acc)} ม.` : ''}` };
}
const fmtDist = m => m >= 1000 ? (m/1000).toFixed(m >= 10000 ? 0 : 1) + ' กม.' : Math.round(m) + ' ม.';

function radarSvg(){
  const c = officeCfg(), S = 220, mid = S/2, ringPx = 62;
  let dot = '', arrow = '';
  if(c.lat != null && Geo.lat != null){
    const dx = (Geo.lng - c.lng) * Math.cos(c.lat*Math.PI/180) * 111320, dy = (Geo.lat - c.lat) * 110540;
    const dm = Math.hypot(dx, dy), scale = ringPx / c.radius;
    let px = dx*scale, py = -dy*scale; const maxPx = mid - 14;
    const outside = Math.hypot(px, py) > maxPx;
    if(outside){ const k = maxPx / Math.hypot(px, py); px *= k; py *= k; }
    const accPx = Math.min(maxPx, (Geo.acc || 0) * scale);
    dot = `${!outside && accPx > 6 ? `<circle cx="${mid+px}" cy="${mid+py}" r="${accPx}" class="r-acc"/>` : ''}
      <circle cx="${mid+px}" cy="${mid+py}" r="13" class="r-pulse"/><circle cx="${mid+px}" cy="${mid+py}" r="7.5" class="r-me"/>`;
    if(outside) arrow = `<text x="${mid+px}" y="${mid+py+26}" class="r-far" text-anchor="middle">${fmtDist(dm)}</text>`;
  }
  return `<svg class="radar" viewBox="0 0 ${S} ${S}" aria-hidden="true">
    <circle cx="${mid}" cy="${mid}" r="${mid-4}" class="r-bg"/>
    <circle cx="${mid}" cy="${mid}" r="${(mid-4)*0.72}" class="r-grid"/><circle cx="${mid}" cy="${mid}" r="${(mid-4)*0.36}" class="r-grid"/>
    <path d="M${mid} 8V${S-8}M8 ${mid}H${S-8}" class="r-grid"/>
    <g class="r-sweep"><path d="M${mid} ${mid} L${mid} 6 A${mid-6} ${mid-6} 0 0 1 ${mid+(mid-6)*Math.sin(Math.PI/4)} ${mid-(mid-6)*Math.cos(Math.PI/4)} Z"/></g>
    <circle cx="${mid}" cy="${mid}" r="${ringPx}" class="r-zone"/>
    <g transform="translate(${mid-11} ${mid-22})" class="r-office"><path d="M11 22s-8-7-8-13a8 8 0 0 1 16 0c0 6-8 13-8 13z"/><circle cx="11" cy="9" r="3" fill="#fff"/></g>
    ${dot}${arrow}
    <text x="${mid}" y="${mid+ringPx+15}" class="r-label" text-anchor="middle">${c.radius || 100} ม.</text>
  </svg>`;
}

/* ------------------------------------------------------------ formatting */
function thDate(ymd, opts){
  const d = parseYMD(ymd); if(!d) return '-';
  const o = opts || {};
  return `${o.weekday ? 'วัน' + THAI_DAYS[d.getDay()] + 'ที่ ' : ''}${d.getDate()} ${o.full ? THAI_MONTHS_FULL[d.getMonth()] : THAI_MONTHS_SHORT[d.getMonth()]} ${d.getFullYear()+543}`;
}
function thMonth(ym){ const [y, m] = ym.split('-').map(Number); return `${THAI_MONTHS_FULL[m-1]} ${y+543}`; }
function greet(){ const h = new Date().getHours(); return h < 11 ? 'สวัสดีตอนเช้า' : h < 13 ? 'สวัสดีตอนสาย' : h < 17 ? 'สวัสดีตอนบ่าย' : 'สวัสดีตอนเย็น'; }
function initialOf(name){ return String(name || '?').replace(/^(นาย|นางสาว|นาง|ดร\.|ว่าที่ร้อยตรี|ว่าที่ ร\.ต\.)\s*/, '').trim().slice(0, 1) || '?'; }
function avatar(p, size, cls){
  const z = size || 44, url = p && String(p.photoUrl || '').trim();
  return `<span class="ava ${cls||''}" style="width:${z}px;height:${z}px;font-size:${Math.round(z*.42)}px">${url ? `<img src="${esc(url)}" alt="" loading="lazy" referrerpolicy="no-referrer" onerror="this.remove()">` : ''}<i>${esc(initialOf(p && p.name))}</i></span>`;
}
const mins = t => { const m = String(t || '').match(/(\d+):(\d+)/); return m ? +m[1]*60 + +m[2] : null; };
function durText(m){ if(m == null || m < 0) return '-'; const h = Math.floor(m/60), mm = m % 60; return h ? `${h} ชม. ${mm ? mm + ' น.' : ''}` : `${mm} นาที`; }
function lateText(m){ return m >= 60 ? `${Math.floor(m/60)} ชม. ${m%60 ? m%60 + ' นาที' : ''}`.trim() : `${m} นาที`; }
function leaveTypeName(t){ return LEAVE_TYPES[t] || 'ลา'; }
function statusPill(l){
  const s = l.approvalStatus || 'approved';
  return s === 'pending' ? '<span class="pill p-amber">รออนุมัติ</span>' : s === 'rejected' ? '<span class="pill p-red">ไม่อนุมัติ</span>' : '<span class="pill p-green">อนุมัติแล้ว</span>';
}

/* day status used by history + admin */
function dayInfo(date, recs, leaves, cfg){
  const d = parseYMD(date), today = ymdOf(new Date());
  const ins = recs.filter(r => r.type === 'in'), outs = recs.filter(r => r.type === 'out');
  const inT = ins.length ? ins.map(r => r.time).sort()[0] : '';
  const outT = outs.length ? outs.map(r => r.time).sort().slice(-1)[0] : '';
  const lv = leaves.find(l => (l.approvalStatus || 'approved') !== 'rejected' && l.startDate <= date && (l.endDate || l.startDate) >= date);
  const hol = holidayName(date), weekend = d && (d.getDay() === 0 || d.getDay() === 6);
  const late = inT ? Math.max(0, mins(inT) - mins(cfg.workStart || '08:30')) : 0;
  let kind, label;
  if(inT){ kind = late ? 'late' : 'ok'; label = late ? `สาย ${lateText(late)}` : 'ตรงเวลา'; if(!outT && date < today){ kind = 'warn'; label += ' · ไม่ได้ลงเวลาออก'; } }
  else if(lv){ kind = 'leave'; label = leaveTypeName(lv.leaveType) + ((lv.approvalStatus||'approved') === 'pending' ? ' (รออนุมัติ)' : ''); }
  else if(hol){ kind = 'off'; label = hol; }
  else if(weekend){ kind = 'off'; label = 'วันหยุด'; }
  else if(date > today){ kind = 'future'; label = ''; }
  else if(date === today){ kind = 'pending'; label = 'ยังไม่ลงเวลา'; }
  else { kind = 'miss'; label = 'ไม่ได้ลงเวลา'; }
  return { date, inT, outT, late, kind, label, leave: lv, worked: inT && outT ? mins(outT) - mins(inT) : null };
}

/* ------------------------------------------------------------ boot */
document.addEventListener('DOMContentLoaded', boot);
async function boot(){
  bindStatic();
  App.session = loadSession();
  setTimeout(() => $('#splash').classList.add('hide'), 350);
  if('serviceWorker' in navigator && location.protocol !== 'file:') navigator.serviceWorker.register('sw.js').catch(() => {});
  window.addEventListener('beforeinstallprompt', e => { e.preventDefault(); App.installEvt = e; });
  loadHolidaysFromGoogle(false).then(ok => { if(ok) renderTab(); });
  if(!App.session) return showLogin();
  App.tab = App.session.role === 'admin' ? 'aToday' : 'home';
  showShell();
  if(App.session.role === 'emp'){ App.me = loadMeCache(); renderTab(); geoStart(); await refreshMe(); }
  else renderTab();
}
function showLogin(){
  $('#shell').hidden = true; $('#loginView').hidden = false;
  $('#gasUrlInput').value = attGasUrl();
  $('#connInfo').textContent = isDemo() ? 'ตอนนี้: โหมดทดลอง (ข้อมูลอยู่ในเครื่องนี้เท่านั้น) · พนักงานทดลองใช้เลข 1111111111111 · ผู้ดูแลใช้ demo1234' : 'ตอนนี้: เชื่อมต่อ Google Sheet ระบบ HR';
  $('#setupBox').open = false;
}
function showShell(){
  $('#loginView').hidden = true; $('#shell').hidden = false;
  document.body.classList.toggle('is-admin', App.session.role === 'admin');
  renderTabbar();
}
async function refreshMe(silent){
  try{
    const r = await api('me');
    App.me = r; state.leaves = r.leaves || []; saveMeCache();
    App.session.profile = r.profile; App.session.config = r.config; saveSession(App.session);
    renderTab();
  }catch(e){ if(!silent) toast(e.message); }
}
async function refreshConfig(){ try{ const r = await api('config'); if(App.me) App.me.config = r.config; if(App.session) App.session.config = r.config; updateGeoUI(); }catch(e){} }

function bindStatic(){
  $('#loginForm').addEventListener('submit', async e => {
    e.preventDefault();
    const id = $('#idCard').value.replace(/\D/g, ''), err = $('#loginErr'), btn = $('#loginBtn');
    err.hidden = true;
    if(id.length !== 13){ err.textContent = 'เลขบัตรประชาชนต้องมี 13 หลัก'; err.hidden = false; return; }
    btn.classList.add('loading'); btn.disabled = true;
    try{
      const r = await api('login', { idCard: id, token: '' });
      saveSession({ token: r.token, role: 'emp', profile: r.profile, config: r.config });
      App.tab = 'home'; App.me = null; showShell(); renderTab(); geoStart(); await refreshMe();
      $('#idCard').value = '';
    }catch(ex){ err.textContent = ex.message; err.hidden = false; }
    finally{ btn.classList.remove('loading'); btn.disabled = false; }
  });
  $('#idCard').addEventListener('input', e => {
    const v = e.target.value.replace(/\D/g, '').slice(0, 13);
    const parts = [v.slice(0,1), v.slice(1,5), v.slice(5,10), v.slice(10,12), v.slice(12,13)].filter(Boolean);
    e.target.value = parts.join('-');
  });
  $('#toAdmin').addEventListener('click', () => { $('#loginForm').hidden = true; $('#adminForm').hidden = false; $('#adminPw').focus(); });
  $('#toEmp').addEventListener('click', () => { $('#adminForm').hidden = true; $('#loginForm').hidden = false; });
  $('#adminForm').addEventListener('submit', async e => {
    e.preventDefault();
    const err = $('#adminErr'); err.hidden = true;
    try{
      const r = await api('adminLogin', { password: $('#adminPw').value, token: '' });
      saveSession({ token: r.token, role: 'admin', config: r.config });
      $('#adminPw').value = ''; App.tab = 'aToday'; showShell(); renderTab();
      if(r.defaultPassword) setTimeout(() => toast('ยังใช้รหัสผ่านเริ่มต้นอยู่ — เปลี่ยนได้ที่แท็บ "ตั้งค่า"'), 600);
    }catch(ex){ err.textContent = ex.message; err.hidden = false; }
  });
  $('#saveGasUrl').addEventListener('click', () => {
    const u = $('#gasUrlInput').value.trim();
    if(u && !/^https:\/\/script\.google\.com\/macros\/s\/.+\/exec/.test(u)){ toast('URL ต้องขึ้นต้นด้วย https://script.google.com/macros/s/ และลงท้ายด้วย /exec'); return; }
    try{ u ? localStorage.setItem(LS_URL, u) : localStorage.removeItem(LS_URL); sessionStorage.removeItem(SS_DEMO); }catch(e){}
    toast(u ? 'บันทึก URL แล้ว' : 'ล้าง URL แล้ว'); showLogin();
  });
  $('#useDemo').addEventListener('click', () => { try{ sessionStorage.setItem(SS_DEMO, '1'); }catch(e){} toast('เปิดโหมดทดลองแล้ว'); showLogin(); });

  document.addEventListener('click', onClick);
  document.addEventListener('change', onChange);
  document.addEventListener('input', onInput);
  document.addEventListener('keydown', e => { if(e.key === 'Escape') closeSheet(); });
  setInterval(tickClock, 1000);
  document.addEventListener('visibilitychange', () => {
    if(document.visibilityState === 'visible' && App.session && App.session.role === 'emp'){ geoRestart(); refreshMe(true); }
  });
}

/* ------------------------------------------------------------ tabs */
const EMP_TABS = [['home','หน้าแรก','home'],['history','ประวัติ','history'],['leave','การลา','leave'],['me','ฉัน','me']];
const ADMIN_TABS = [['aToday','วันนี้','today'],['aMonth','รายเดือน','month'],['aSettings','ตั้งค่า','settings']];
function renderTabbar(){
  const tabs = App.session.role === 'admin' ? ADMIN_TABS : EMP_TABS;
  $('#tabbar').innerHTML = tabs.map(([id, label, icon]) =>
    `<button class="tab${App.tab === id ? ' active' : ''}" data-tab="${id}">${ic(icon, 22)}<span>${label}</span>${id === 'leave' ? '<i class="tab-dot" hidden></i>' : ''}</button>`).join('');
}
function renderTab(){
  if(!App.session || $('#shell').hidden) return;
  const v = $('#view');
  const map = { home: viewHome, history: viewHistory, leave: viewLeave, me: viewMe, aToday: viewAdminToday, aMonth: viewAdminMonth, aSettings: viewAdminSettings };
  v.innerHTML = (map[App.tab] || viewHome)();
  v.classList.remove('enter'); void v.offsetWidth; v.classList.add('enter');
  $$('.tab', $('#tabbar')).forEach(b => b.classList.toggle('active', b.dataset.tab === App.tab));
  const pend = App.me && (App.me.leaves || []).some(l => l.approvalStatus === 'pending');
  const dot = $('.tab-dot'); if(dot) dot.hidden = !pend;
  if(App.tab === 'home') updateGeoUI();
  if(App.tab === 'history' && !App.histCache[App.histMonth]) loadHistory(App.histMonth);
  if(App.tab === 'aToday' && !App.admin.day) loadAdminDay();
  if(App.tab === 'aMonth' && !App.admin.monthData) loadAdminMonth();
}
function goTab(t){ App.tab = t; renderTab(); window.scrollTo({ top: 0 }); }

/* ------------------------------------------------------------ HOME */
function todayRecs(){ return (App.me && App.me.today) || []; }
function nextPunch(){ const t = todayRecs(); return !t.some(r => r.type === 'in') ? 'in' : 'out'; }
function viewHome(){
  const p = (App.me && App.me.profile) || App.session.profile || {}, cfg = officeCfg();
  const today = ymdOf(new Date()), recs = todayRecs();
  const info = dayInfo(today, recs, (App.me && App.me.leaves) || [], cfg);
  const hol = holidayName(today), wk = [0,6].includes(new Date().getDay());
  const next = nextPunch(), hasOut = recs.some(r => r.type === 'out');
  const month = monthStats(today.slice(0, 7), (App.me && App.me.recent) || [], (App.me && App.me.leaves) || [], cfg);
  return `
  ${isDemo() ? '<div class="demo-bar">โหมดทดลอง · ข้อมูลอยู่ในเครื่องนี้เท่านั้น</div>' : ''}
  <header class="hero">
    <div class="hero-top">
      ${avatar(p, 46, 'ava-hero')}
      <div class="hero-who"><small>${greet()}</small><b>${esc(p.name || '')}</b><span>${esc(p.position || '')}</span></div>
      <button class="icon-btn glass" data-act="refresh" aria-label="รีเฟรช">${ic('refresh', 19)}</button>
    </div>
    <div class="hero-clock"><div id="clock" class="clock">${clockText()}</div><div class="clock-date">${thDate(today, { weekday:true, full:true })}</div></div>
    <div class="hero-shift">เวลาทำงาน ${esc(cfg.workStart || '08:30')} – ${esc(cfg.workEnd || '16:30')} น.${hol ? ` · <b>${esc(hol)}</b>` : wk ? ' · <b>วันหยุดสุดสัปดาห์</b>' : ''}</div>
  </header>

  <section class="card punch-card">
    <div class="geo-row">
      <div id="radarBox" class="radar-box">${radarSvg()}</div>
      <div class="geo-text">
        <div id="geoChip" class="geo-chip"></div>
        <b id="geoTitle"></b><small id="geoSub"></small>
        <button class="btn-ghost sm" data-act="geo-retry">${ic('target', 16)} ระบุตำแหน่งใหม่</button>
      </div>
    </div>
    ${info.leave && !recs.length ? `<div class="note-bar">วันนี้คุณมี${esc(leaveTypeName(info.leave.leaveType))}${info.leave.approvalStatus === 'pending' ? ' (รออนุมัติ)' : ''} — ไม่ต้องลงเวลา</div>` : ''}
    <button id="punchBtn" class="punch ${next}" data-act="punch">
      <span class="punch-ring"></span>
      <span class="punch-in">${ic(next === 'in' ? 'in' : 'out', 34)}<b>${next === 'in' ? 'ลงเวลาเข้างาน' : hasOut ? 'ลงเวลาออกอีกครั้ง' : 'ลงเวลาออกงาน'}</b><small id="punchSub">แตะเพื่อบันทึก</small></span>
    </button>
    <div class="today-grid">
      <div class="tg ${info.inT ? (info.late ? 't-late' : 't-ok') : ''}"><small>${ic('in', 15)} เข้างาน</small><b>${info.inT || '--:--'}</b><span>${info.inT ? (info.late ? `สาย ${lateText(info.late)}` : 'ตรงเวลา') : 'ยังไม่ลงเวลา'}</span></div>
      <div class="tg ${info.outT ? 't-ok' : ''}"><small>${ic('out', 15)} ออกงาน</small><b>${info.outT || '--:--'}</b><span>${info.outT ? 'บันทึกแล้ว' : 'ยังไม่ลงเวลา'}</span></div>
      <div class="tg"><small>${ic('history', 15)} ทำงาน</small><b>${info.worked != null ? durText(info.worked) : info.inT ? '<span id="liveWork">' + durText(mins(hmNow()) - mins(info.inT)) + '</span>' : '-'}</b><span>${info.worked != null ? 'วันนี้' : info.inT ? 'กำลังทำงาน' : '-'}</span></div>
    </div>
  </section>

  <section class="card">
    <div class="card-head"><h2>เดือนนี้</h2><button class="link" data-tab="history">ดูทั้งหมด ${ic('chevR', 15)}</button></div>
    <div class="stat-row">
      <div class="stat s-blue"><b>${month.present}</b><small>วันมาทำงาน</small></div>
      <div class="stat s-amber"><b>${month.late}</b><small>มาสาย</small></div>
      <div class="stat s-violet"><b>${month.leave}</b><small>วันลา</small></div>
      <div class="stat s-red"><b>${month.miss}</b><small>ไม่ได้ลงเวลา</small></div>
    </div>
  </section>

  ${upcomingLeaveHtml()}`;
}
function hmNow(){ const d = new Date(); return `${pad2(d.getHours())}:${pad2(d.getMinutes())}`; }
function clockText(){ const d = new Date(); return `${pad2(d.getHours())}<i>:</i>${pad2(d.getMinutes())}<em>${pad2(d.getSeconds())}</em>`; }
function tickClock(){
  const c = $('#clock'); if(c) c.innerHTML = clockText();
  const lw = $('#liveWork'); const inT = todayRecs().find(r => r.type === 'in');
  if(lw && inT) lw.textContent = durText(mins(hmNow()) - mins(inT.time));
}
function upcomingLeaveHtml(){
  const today = ymdOf(new Date());
  const list = ((App.me && App.me.leaves) || []).filter(l => (l.endDate || l.startDate) >= today && l.approvalStatus !== 'rejected').sort((a, b) => a.startDate < b.startDate ? -1 : 1).slice(0, 3);
  if(!list.length) return `<button class="card cta-leave" data-act="new-leave">${ic('leave', 22)}<div><b>ยื่นใบลา</b><small>ลาป่วย · ลาพักผ่อน · ลากิจ ส่งถึงฝ่ายบุคคลทันที</small></div>${ic('chevR', 18)}</button>`;
  return `<section class="card"><div class="card-head"><h2>ใบลาที่กำลังจะถึง</h2><button class="link" data-act="new-leave">${ic('plus', 15)} ยื่นใบลา</button></div>
    ${list.map(leaveRowHtml).join('')}</section>`;
}
function monthStats(ym, recs, leaves, cfg){
  const [y, m] = ym.split('-').map(Number), last = new Date(y, m, 0).getDate(), today = ymdOf(new Date());
  const s = { present:0, late:0, leave:0, miss:0, lateMin:0, workDays:0 };
  for(let d = 1; d <= last; d++){
    const ds = `${ym}-${pad2(d)}`; if(ds > today) break;
    const di = dayInfo(ds, recs.filter(r => r.date === ds), leaves, cfg);
    if(di.kind !== 'off') s.workDays++;
    if(di.inT){ s.present++; if(di.late){ s.late++; s.lateMin += di.late; } }
    else if(di.kind === 'leave') s.leave += 1;
    else if(di.kind === 'miss') s.miss++;
  }
  return s;
}

function updateGeoUI(){
  const st = geoStatus();
  const rb = $('#radarBox'); if(rb) rb.innerHTML = radarSvg();
  const chip = $('#geoChip'); if(!chip) return;
  chip.className = 'geo-chip g-' + st.kind;
  chip.innerHTML = st.kind === 'in' ? `${ic('check', 14)} ในพื้นที่` : st.kind === 'out' ? `${ic('pin', 14)} นอกพื้นที่` : st.kind === 'wait' ? '<i class="spin"></i> ค้นหา GPS' : `${ic('x', 14)} ยังลงเวลาไม่ได้`;
  $('#geoTitle').textContent = st.text; $('#geoSub').textContent = st.sub;
  const btn = $('#punchBtn'); if(!btn) return;
  btn.classList.toggle('disabled', st.kind !== 'in');
  $('#punchSub').textContent = st.kind === 'in' ? 'แตะเพื่อบันทึกเวลา' : st.kind === 'out' ? `ต้องอยู่ในรัศมี ${officeCfg().radius} ม.` : st.kind === 'wait' ? 'รอสัญญาณ GPS…' : 'ยังระบุตำแหน่งไม่ได้';
}

async function doPunch(force){
  const st = geoStatus();
  const btn = $('#punchBtn');
  if(st.kind !== 'in'){
    btn && btn.classList.remove('shake'); void (btn && btn.offsetWidth); btn && btn.classList.add('shake');
    toast(st.kind === 'out' ? `อยู่นอกพื้นที่ (ห่าง ${fmtDist(st.d)}) — เข้าใกล้สำนักงานแล้วลองใหม่` : st.sub);
    if(st.kind === 'err') geoRestart();
    return;
  }
  if(btn.classList.contains('busy')) return;
  const type = nextPunch();
  btn.classList.add('busy');
  try{
    const r = await api('punch', { type, lat: Geo.lat, lng: Geo.lng, accuracy: Geo.acc, device: navigator.userAgent.slice(0, 110), force: !!force });
    if(navigator.vibrate) navigator.vibrate([18, 40, 18]);
    App.me.today = r.today;
    App.me.recent = (App.me.recent || []).concat([r.record]);
    App.histCache = {}; saveMeCache();
    renderTab(); showPunchDone(r.record);
  }catch(e){
    if(e.message === 'NO_CHECKIN') return confirmSheet('ยังไม่ได้ลงเวลาเข้างานวันนี้', 'ต้องการลงเวลาออกงานเลยหรือไม่? ฝ่ายบุคคลจะเห็นว่าวันนี้ไม่มีเวลาเข้างาน', 'ลงเวลาออกงาน', () => doPunch(true));
    toast(e.message);
  }finally{ const b = $('#punchBtn'); b && b.classList.remove('busy'); }
}
function showPunchDone(rec){
  const cfg = officeCfg(), isIn = rec.type === 'in';
  const late = isIn ? Math.max(0, mins(rec.time) - mins(cfg.workStart)) : 0;
  const early = !isIn ? Math.max(0, mins(cfg.workEnd) - mins(rec.time)) : 0;
  openSheet(`<div class="done">
    <div class="done-badge ${late ? 'late' : ''}"><svg viewBox="0 0 52 52"><circle cx="26" cy="26" r="24"/><path d="M15 27l7 7 15-16"/></svg></div>
    <h3>${isIn ? 'ลงเวลาเข้างานแล้ว' : 'ลงเวลาออกงานแล้ว'}</h3>
    <div class="done-time">${esc(rec.time)} <small>น.</small></div>
    <div class="done-meta">
      ${isIn ? (late ? `<span class="pill p-amber">สาย ${lateText(late)}</span>` : '<span class="pill p-green">ตรงเวลา</span>') : early ? `<span class="pill p-amber">ก่อนเวลาเลิกงาน ${lateText(early)}</span>` : '<span class="pill p-green">ครบเวลาทำงาน</span>'}
      <span class="pill p-gray">${ic('pin', 13)} ห่าง ${fmtDist(rec.distance)}</span>
    </div>
    <p class="muted">${thDate(rec.date, { weekday:true, full:true })} · บันทึกเข้าระบบ HR แล้ว</p>
    <button class="btn-primary btn-block" data-close-sheet>เรียบร้อย</button>
  </div>`);
}

/* ------------------------------------------------------------ HISTORY */
async function loadHistory(ym){
  if(!App.me) return;
  const cur = ymdOf(new Date()).slice(0, 7);
  if(ym === cur){ App.histCache[ym] = (App.me.recent || []).filter(r => r.date.slice(0, 7) === ym); return; }
  try{
    const r = await api('history', { month: ym });
    App.histCache[ym] = r.records || [];
    if(App.tab === 'history' && App.histMonth === ym) renderTab();
  }catch(e){ toast(e.message); }
}
function viewHistory(){
  const cfg = officeCfg(), cur = ymdOf(new Date()).slice(0, 7);
  App.histMonth = App.histMonth || cur;
  const ym = App.histMonth;
  if(ym === cur && App.me) App.histCache[ym] = (App.me.recent || []).filter(r => r.date.slice(0, 7) === ym);
  const recs = App.histCache[ym], leaves = (App.me && App.me.leaves) || [];
  const head = `<header class="page-head"><h1>ประวัติการลงเวลา</h1>
    <div class="month-nav"><button class="icon-btn" data-act="hist-prev" aria-label="เดือนก่อน">${ic('chevL', 20)}</button><b>${thMonth(ym)}</b><button class="icon-btn" data-act="hist-next" ${ym >= cur ? 'disabled' : ''} aria-label="เดือนถัดไป">${ic('chevR', 20)}</button></div></header>`;
  if(!recs) return head + `<div class="card loading-card"><i class="spin"></i> กำลังโหลด…</div>`;
  const s = monthStats(ym, recs, leaves, cfg);
  const [y, m] = ym.split('-').map(Number), last = new Date(y, m, 0).getDate(), today = ymdOf(new Date());
  const rows = [];
  for(let d = last; d >= 1; d--){
    const ds = `${ym}-${pad2(d)}`; if(ds > today) continue;
    const di = dayInfo(ds, recs.filter(r => r.date === ds), leaves, cfg), dt = parseYMD(ds);
    rows.push(`<div class="day k-${di.kind}">
      <div class="day-date"><b>${d}</b><small>${THAI_DAYS_SHORT[dt.getDay()]}</small></div>
      <div class="day-body">${di.inT ? `<div class="day-times"><span>${ic('in', 14)} ${di.inT}</span><span>${ic('out', 14)} ${di.outT || '--:--'}</span>${di.worked != null ? `<em>${durText(di.worked)}</em>` : ''}</div>` : ''}
        <div class="day-label">${esc(di.label)}</div></div>
      <i class="day-bar"></i></div>`);
  }
  return head + `
  <section class="card">
    <div class="stat-row">
      <div class="stat s-blue"><b>${s.present}<small>/${s.workDays}</small></b><small>วันมาทำงาน</small></div>
      <div class="stat s-amber"><b>${s.late}</b><small>สาย${s.lateMin ? ` · ${s.lateMin} น.` : ''}</small></div>
      <div class="stat s-violet"><b>${s.leave}</b><small>วันลา</small></div>
      <div class="stat s-red"><b>${s.miss}</b><small>ไม่ได้ลงเวลา</small></div>
    </div>
  </section>
  <section class="card day-list">${rows.join('') || '<div class="empty">ยังไม่มีข้อมูลในเดือนนี้</div>'}</section>`;
}

/* ------------------------------------------------------------ LEAVE */
function leaveRowHtml(l){
  const range = l.startDate === l.endDate ? thDate(l.startDate) : `${thDate(l.startDate)} – ${thDate(l.endDate)}`;
  return `<div class="leave-row lt-${({'ป':'sick','พ':'vac','ก':'per'})[l.leaveType] || 'per'}">
    <span class="lt-ic">${esc((l.leaveType || 'ล').slice(0, 1))}</span>
    <div class="lr-body"><b>${esc(leaveTypeName(l.leaveType))} · ${safeNum(l.days)} วัน</b><small>${range}${l.reason ? ' · ' + esc(l.reason) : ''}</small></div>
    <div class="lr-side">${statusPill(l)}${l.approvalStatus === 'pending' ? `<button class="link danger" data-act="cancel-leave" data-id="${esc(l.id)}">ยกเลิก</button>` : ''}</div>
  </div>`;
}
function balances(){
  const p = (App.me && App.me.profile) || {}, fy = fiscalYearBE(), range = fiscalRangeOfBE(fy);
  state.leaves = (App.me && App.me.leaves) || [];
  const pend = t => state.leaves.filter(l => l.leaveType === t && l.approvalStatus === 'pending' && inRange(l.startDate, range.start, range.end)).reduce((a, l) => a + safeNum(l.days), 0);
  const vb = vacationBalance(p, fy);
  const sickUsed = approvedLeaveDays(p.id, 'ป', range), perUsed = approvedLeaveDays(p.id, 'ก', range);
  return { fy, vb, items: [
    { t:'พ', cls:'vac', name:'ลาพักผ่อน', left: vb.remaining, total: vb.total, used: vb.used, pend: pend('พ'), note: vb.carry ? `สิทธิ์ ${vb.right} + สะสม ${vb.carry}` : `สิทธิ์ ${vb.right} วัน` },
    { t:'ป', cls:'sick', name:'ลาป่วย', left: safeNum(p.sickRight) - sickUsed, total: safeNum(p.sickRight), used: sickUsed, pend: pend('ป'), note: `สิทธิ์ ${safeNum(p.sickRight)} วัน` },
    { t:'ก', cls:'per', name:'ลากิจ', left: safeNum(p.personalRight) - perUsed, total: safeNum(p.personalRight), used: perUsed, pend: pend('ก'), note: `สิทธิ์ ${safeNum(p.personalRight)} วัน` }
  ]};
}
function viewLeave(){
  if(!App.me) return `<header class="page-head"><h1>การลา</h1></header><div class="card loading-card"><i class="spin"></i> กำลังโหลด…</div>`;
  const b = balances(), leaves = (App.me.leaves || []).slice().sort((a, c) => (a.startDate < c.startDate ? 1 : -1));
  const ring = (x) => { const pct = x.total ? Math.max(0, Math.min(1, x.left / x.total)) : 0, C = 2 * Math.PI * 26;
    return `<svg viewBox="0 0 64 64" class="ring"><circle cx="32" cy="32" r="26" class="ring-bg"/><circle cx="32" cy="32" r="26" class="ring-fg" stroke-dasharray="${C}" stroke-dashoffset="${C * (1 - pct)}"/></svg>`; };
  return `<header class="page-head"><h1>การลา</h1><span class="muted">ปีงบประมาณ ${b.fy}</span></header>
  <section class="bal-grid">${b.items.map(x => `<div class="bal b-${x.cls}">
      <div class="bal-ring">${ring(x)}<b>${Math.round(x.left * 10) / 10}</b></div>
      <div class="bal-text"><b>${x.name}</b><small>คงเหลือ ${Math.round(x.left * 10) / 10} วัน</small><small>${x.note} · ใช้ ${x.used}${x.pend ? ` · รอ ${x.pend}` : ''}</small></div>
      <button class="bal-add" data-act="new-leave" data-type="${x.t}" aria-label="ยื่น${x.name}">${ic('plus', 18)}</button></div>`).join('')}</section>
  <button class="btn-primary btn-block big" data-act="new-leave">${ic('plus', 20)} ยื่นใบลาใหม่</button>
  <section class="card"><div class="card-head"><h2>ใบลาของฉัน</h2><span class="muted">${leaves.length} รายการ</span></div>
    ${leaves.length ? leaves.map(leaveRowHtml).join('') : '<div class="empty">ยังไม่มีใบลา</div>'}
    <p class="muted small-note">ใบลาที่ยื่นผ่านแอปจะไปที่ระบบบริหารงานบุคคลเป็น "รออนุมัติ" — เมื่อฝ่ายบุคคลอนุมัติ สถานะในแอปจะเปลี่ยนเอง</p></section>`;
}
function leaveFormHtml(type){
  const t = type || 'พ', today = ymdOf(new Date()), p = (App.me && App.me.profile) || {};
  return `<form id="leaveForm" class="sheet-form">
    <h3>ยื่นใบลา</h3>
    <div class="seg" role="radiogroup">${[['พ','ลาพักผ่อน','vac'],['ป','ลาป่วย','sick'],['ก','ลากิจ','per']].map(([k, n, c]) =>
      `<label class="seg-opt s-${c}"><input type="radio" name="lt" value="${k}" ${k === t ? 'checked' : ''}><span>${n}</span></label>`).join('')}</div>
    <div class="row-2">
      <label class="fld"><span>ตั้งแต่วันที่</span><input type="date" id="lf_start" value="${today}" required></label>
      <label class="fld"><span>ถึงวันที่</span><input type="date" id="lf_end" value="${today}" required></label>
    </div>
    <div class="half-row" id="halfRow"><span>ลาครึ่งวัน</span>
      <div class="seg mini">${[['','เต็มวัน'],['am','เช้า'],['pm','บ่าย']].map(([k, n]) => `<label class="seg-opt"><input type="radio" name="half" value="${k}" ${k === '' ? 'checked' : ''}><span>${n}</span></label>`).join('')}</div></div>
    <div class="days-calc" id="daysCalc"></div>
    <label class="fld"><span>เหตุผลการลา</span><textarea id="lf_reason" rows="2" maxlength="300" placeholder="เช่น พาครอบครัวไปต่างจังหวัด" required></textarea></label>
    <label class="fld"><span>เบอร์ติดต่อระหว่างลา</span><input id="lf_phone" inputmode="tel" maxlength="20" value="${esc(p.phone || '')}" placeholder="08x-xxx-xxxx"></label>
    <div class="form-err" id="lf_err" hidden></div>
    <div class="row-2"><button type="button" class="btn-ghost" data-close-sheet>ยกเลิก</button><button class="btn-primary" id="lf_submit" type="submit">ส่งใบลา</button></div>
  </form>`;
}
function calcLeaveForm(){
  const s = $('#lf_start').value, e = $('#lf_end').value, box = $('#daysCalc');
  if(!s || !e) return null;
  const single = s === e;
  $('#halfRow').classList.toggle('is-hidden', !single);
  const wd = workingDaysBetween(s, e);
  if(!wd){ box.innerHTML = '<span class="warn">วันสิ้นสุดต้องไม่ก่อนวันเริ่มต้น</span>'; return null; }
  const half = single && ($('input[name="half"]:checked') || {}).value;
  const days = wd.work === 0 ? 0 : half ? 0.5 : wd.work;
  box.innerHTML = days ? `<b>${days}</b> วันทำการ${wd.weekend || wd.holidays.length ? ` <small>(ไม่นับเสาร์-อาทิตย์ ${wd.weekend} วัน${wd.holidays.length ? ` · วันหยุด ${wd.holidays.length} วัน` : ''})</small>` : ''}`
    : '<span class="warn">ช่วงที่เลือกเป็นวันหยุดทั้งหมด ไม่ต้องยื่นลา</span>';
  return { start: s, end: e, days, half: half || '' };
}
async function submitLeaveForm(e){
  e.preventDefault();
  const c = calcLeaveForm(), err = $('#lf_err'); err.hidden = true;
  const type = ($('input[name="lt"]:checked') || {}).value, reason = $('#lf_reason').value.trim();
  const fail = m => { err.textContent = m; err.hidden = false; };
  if(!c || !c.days) return fail('เลือกช่วงวันที่ให้ถูกต้อง');
  if(!reason) return fail('กรุณากรอกเหตุผลการลา');
  const bal = balances().items.find(x => x.t === type);
  if(bal && c.days > bal.left - bal.pend && !confirm(`${bal.name}คงเหลือ ${bal.left - bal.pend} วัน แต่ยื่น ${c.days} วัน — ยืนยันส่งใบลาหรือไม่?`)) return;
  const btn = $('#lf_submit'); btn.disabled = true; btn.classList.add('loading');
  try{
    const r = await api('submitLeave', { leaveType: type, startDate: c.start, endDate: c.end, days: c.days, half: c.half, reason, contactPhone: $('#lf_phone').value.trim() });
    App.me.leaves = r.leaves; state.leaves = r.leaves; saveMeCache();
    closeSheet(); App.tab = 'leave'; renderTab();
    toast('ส่งใบลาแล้ว — รอฝ่ายบุคคลอนุมัติ');
  }catch(ex){ fail(ex.message); }
  finally{ btn.disabled = false; btn.classList.remove('loading'); }
}

/* ------------------------------------------------------------ ME */
function viewMe(){
  const p = (App.me && App.me.profile) || App.session.profile || {}, cfg = officeCfg();
  const ios = /iphone|ipad|ipod/i.test(navigator.userAgent), standalone = matchMedia('(display-mode: standalone)').matches || navigator.standalone;
  const dark = document.documentElement.getAttribute('data-theme') === 'dark';
  return `<header class="page-head"><h1>ข้อมูลของฉัน</h1></header>
  <section class="card profile">
    ${avatar(p, 84, 'ava-lg')}
    <h2>${esc(p.name || '')}</h2><p class="muted">${esc(p.position || '')}${p.department ? ' · ' + esc(p.department) : ''}</p>
    <div class="kv"><span><small>รหัสพนักงาน</small><b>${esc(p.code || '-')}</b></span><span><small>เริ่มงาน</small><b>${p.hireDate ? thDate(p.hireDate) : '-'}</b></span></div>
  </section>
  <section class="card menu">
    <div class="menu-item static">${ic('pin', 20)}<div><b>${esc(cfg.officeName || 'สำนักงาน')}</b><small>ลงเวลาได้ในรัศมี ${cfg.radius || 100} ม. · ${esc(cfg.workStart || '')}–${esc(cfg.workEnd || '')} น.</small></div></div>
    ${standalone ? '' : `<button class="menu-item" data-act="install">${ic('download', 20)}<div><b>ติดตั้งแอปลงหน้าจอโฮม</b><small>${ios ? 'iPhone: กดปุ่มแชร์ แล้วเลือก "เพิ่มไปยังหน้าจอโฮม"' : 'เปิดใช้งานได้เร็วเหมือนแอปทั่วไป'}</small></div></button>`}
    <button class="menu-item" data-act="theme">${ic(dark ? 'sun' : 'moon', 20)}<div><b>${dark ? 'โหมดสว่าง' : 'โหมดมืด'}</b><small>สลับธีมของแอป</small></div></button>
    <button class="menu-item danger" data-act="logout">${ic('logout', 20)}<div><b>ออกจากระบบ</b><small>ต้องใช้เลขบัตรประชาชนเข้าสู่ระบบใหม่</small></div></button>
  </section>
  <p class="muted center small-note">ข้อมูลทั้งหมดซิงค์กับระบบบริหารงานบุคคล${isDemo() ? ' · โหมดทดลอง' : ''}</p>`;
}

/* ------------------------------------------------------------ ADMIN: today */
async function loadAdminDay(){
  const date = App.admin.date || ymdOf(new Date());
  try{ App.admin.day = await api('adminDay', { date }); App.admin.date = App.admin.day.date; if(App.tab === 'aToday') renderTab(); }
  catch(e){ toast(e.message); }
}
function adminRows(data){
  const cfg = data.config || {};
  return data.staff.map(s => {
    const di = dayInfo(data.date, data.records.filter(r => String(r.employeeId) === String(s.id)), data.leaves.filter(l => String(l.employeeId) === String(s.id)), cfg);
    const far = data.records.filter(r => String(r.employeeId) === String(s.id)).map(r => r.distance);
    return { s, di, dist: far.length ? Math.max(...far) : null };
  });
}
function viewAdminToday(){
  const A = App.admin, date = A.date || ymdOf(new Date());
  const head = `${isDemo() ? '<div class="demo-bar">โหมดทดลอง · ข้อมูลตัวอย่าง</div>' : ''}<header class="page-head admin-head"><div><small>ผู้ดูแลระบบ</small><h1>การลงเวลาวันนี้</h1></div>
    <div class="month-nav"><button class="icon-btn" data-act="aday-prev">${ic('chevL', 20)}</button><b>${thDate(date)}</b><button class="icon-btn" data-act="aday-next" ${date >= ymdOf(new Date()) ? 'disabled' : ''}>${ic('chevR', 20)}</button></div></header>`;
  if(!A.day || A.day.date !== date) return head + '<div class="card loading-card"><i class="spin"></i> กำลังโหลด…</div>';
  const rows = adminRows(A.day);
  const cnt = k => rows.filter(r => k(r.di)).length;
  const groups = [['all','ทั้งหมด', () => true], ['in','มาแล้ว', d => !!d.inT], ['late','สาย', d => d.late > 0], ['leave','ลา', d => d.kind === 'leave'], ['none','ยังไม่ลงเวลา', d => !d.inT && (d.kind === 'pending' || d.kind === 'miss')]];
  const f = groups.find(g => g[0] === A.filter) || groups[0], q = A.q.trim();
  const shown = rows.filter(r => f[2](r.di) && (!q || (r.s.name + r.s.code + r.s.department).includes(q)))
    .sort((a, b) => (a.di.inT || '99') < (b.di.inT || '99') ? -1 : 1);
  return head + `
  <section class="stat-row admin-stats">
    <div class="stat s-blue"><b>${cnt(d => !!d.inT)}<small>/${rows.length}</small></b><small>มาทำงาน</small></div>
    <div class="stat s-amber"><b>${cnt(d => d.late > 0)}</b><small>มาสาย</small></div>
    <div class="stat s-violet"><b>${cnt(d => d.kind === 'leave')}</b><small>ลา</small></div>
    <div class="stat s-red"><b>${cnt(d => !d.inT && (d.kind === 'pending' || d.kind === 'miss'))}</b><small>ยังไม่ลงเวลา</small></div>
  </section>
  <div class="search">${ic('search', 18)}<input id="aSearch" placeholder="ค้นหาชื่อ รหัส กลุ่มงาน" value="${esc(A.q)}"></div>
  <div class="chips">${groups.map(g => `<button class="chip${g[0] === f[0] ? ' on' : ''}" data-act="afilter" data-f="${g[0]}">${g[1]} <b>${cnt(g[2])}</b></button>`).join('')}</div>
  <section class="card staff-list">${shown.map(({ s, di }) => `<div class="staff k-${di.kind}">
      ${avatar(s, 40)}<div class="st-body"><b>${esc(s.name)}</b><small>${esc(s.position || s.department || '')}</small></div>
      <div class="st-side">${di.inT ? `<span class="st-t">${di.inT}<i>→</i>${di.outT || '--:--'}</span>` : ''}<span class="st-l">${esc(di.label || '-')}</span></div></div>`).join('') || '<div class="empty">ไม่มีรายการ</div>'}</section>`;
}

/* ------------------------------------------------------------ ADMIN: month */
async function loadAdminMonth(){
  const m = App.admin.month || ymdOf(new Date()).slice(0, 7);
  try{ App.admin.monthData = await api('adminMonth', { month: m }); App.admin.month = App.admin.monthData.month; if(App.tab === 'aMonth') renderTab(); }
  catch(e){ toast(e.message); }
}
function monthRows(D){
  return D.staff.map(s => {
    const recs = D.records.filter(r => String(r.employeeId) === String(s.id)), lv = D.leaves.filter(l => String(l.employeeId) === String(s.id));
    const st = monthStats(D.month, recs, lv, D.config || {});
    const noOut = new Set(recs.filter(r => r.type === 'in').map(r => r.date)); recs.filter(r => r.type === 'out').forEach(r => noOut.delete(r.date));
    noOut.delete(ymdOf(new Date()));
    return { s, st, noOut: noOut.size };
  });
}
function viewAdminMonth(){
  const cur = ymdOf(new Date()).slice(0, 7), m = App.admin.month || cur, D = App.admin.monthData;
  const head = `<header class="page-head admin-head"><div><small>ผู้ดูแลระบบ</small><h1>สรุปรายเดือน</h1></div>
    <div class="month-nav"><button class="icon-btn" data-act="amon-prev">${ic('chevL', 20)}</button><b>${thMonth(m)}</b><button class="icon-btn" data-act="amon-next" ${m >= cur ? 'disabled' : ''}>${ic('chevR', 20)}</button></div></header>`;
  if(!D || D.month !== m) return head + '<div class="card loading-card"><i class="spin"></i> กำลังโหลด…</div>';
  const rows = monthRows(D);
  const tot = rows.reduce((a, r) => ({ late: a.late + r.st.late, miss: a.miss + r.st.miss, leave: a.leave + r.st.leave }), { late:0, miss:0, leave:0 });
  return head + `
  <section class="stat-row admin-stats">
    <div class="stat s-blue"><b>${rows.length}</b><small>พนักงาน</small></div>
    <div class="stat s-amber"><b>${tot.late}</b><small>ครั้งที่สาย</small></div>
    <div class="stat s-violet"><b>${tot.leave}</b><small>วันลา</small></div>
    <div class="stat s-red"><b>${tot.miss}</b><small>ไม่ได้ลงเวลา</small></div>
  </section>
  <button class="btn-ghost btn-block" data-act="export-month">${ic('download', 18)} ดาวน์โหลดรายงาน (Excel / CSV)</button>
  <section class="card month-table"><div class="mt-head"><span>พนักงาน</span><span>มา</span><span>สาย</span><span>ลา</span><span>ขาด</span></div>
    ${rows.map(({ s, st, noOut }) => `<div class="mt-row">
      <div class="mt-name">${avatar(s, 32)}<div><b>${esc(s.name)}</b><small>${st.lateMin ? `สายรวม ${lateText(st.lateMin)}` : 'ไม่มาสาย'}${noOut ? ` · ไม่ลงออก ${noOut}` : ''}</small></div></div>
      <span class="n">${st.present}<small>/${st.workDays}</small></span><span class="n ${st.late ? 'amber' : ''}">${st.late}</span><span class="n">${st.leave}</span><span class="n ${st.miss ? 'red' : ''}">${st.miss}</span></div>`).join('')}
  </section>`;
}
function exportMonth(){
  const D = App.admin.monthData; if(!D) return;
  const rows = monthRows(D);
  const lines = [['รหัส','ชื่อ-นามสกุล','ตำแหน่ง','วันทำการ','วันมาทำงาน','มาสาย (ครั้ง)','สายรวม (นาที)','วันลา','ไม่ได้ลงเวลา','ไม่ลงเวลาออก']];
  rows.forEach(({ s, st, noOut }) => lines.push([s.code, s.name, s.position, st.workDays, st.present, st.late, st.lateMin, st.leave, st.miss, noOut]));
  lines.push([]); lines.push(['รายละเอียดรายวัน']); lines.push(['วันที่','รหัส','ชื่อ-นามสกุล','เข้างาน','ออกงาน','สาย (นาที)','ระยะห่าง (ม.)']);
  const byKey = {};
  D.records.forEach(r => { const k = r.date + '|' + r.employeeId; (byKey[k] = byKey[k] || []).push(r); });
  Object.keys(byKey).sort().forEach(k => {
    const recs = byKey[k], s = D.staff.find(x => String(x.id) === String(recs[0].employeeId)) || {};
    const di = dayInfo(recs[0].date, recs, [], D.config || {});
    lines.push([recs[0].date, s.code || '', recs[0].employeeName, di.inT, di.outT, di.late, Math.max(...recs.map(r => +r.distance || 0))]);
  });
  const csv = '﻿' + lines.map(r => r.map(v => `"${String(v ?? '').replace(/"/g, '""')}"`).join(',')).join('\r\n');
  const a = document.createElement('a');
  a.href = URL.createObjectURL(new Blob([csv], { type: 'text/csv;charset=utf-8' }));
  a.download = `ลงเวลา-${D.month}.csv`; document.body.appendChild(a); a.click(); a.remove();
  toast('ดาวน์โหลดแล้ว — เปิดด้วย Excel ได้เลย');
}

/* ------------------------------------------------------------ ADMIN: settings */
function viewAdminSettings(){
  const c = (App.session && App.session.config) || {};
  return `<header class="page-head admin-head"><div><small>ผู้ดูแลระบบ</small><h1>ตั้งค่าการลงเวลา</h1></div></header>
  <form id="cfgForm" class="card form">
    <h2>${ic('pin', 18)} จุดลงเวลา (สำนักงาน)</h2>
    <label class="fld"><span>ชื่อสถานที่</span><input id="cf_name" value="${esc(c.officeName || '')}"></label>
    <div class="row-2"><label class="fld"><span>ละติจูด</span><input id="cf_lat" inputmode="decimal" value="${c.lat ?? ''}" placeholder="13.xxxxxx"></label>
      <label class="fld"><span>ลองจิจูด</span><input id="cf_lng" inputmode="decimal" value="${c.lng ?? ''}" placeholder="100.xxxxxx"></label></div>
    <button type="button" class="btn-ghost btn-block" data-act="use-here">${ic('target', 18)} ใช้ตำแหน่งที่ฉันยืนอยู่ตอนนี้</button>
    <p class="muted small-note">ยืนตรงกลางสำนักงานแล้วกดปุ่มด้านบน หรือคัดลอกพิกัดจาก Google Maps (กดค้างที่แผนที่) มาวาง</p>
    <label class="fld"><span>รัศมีที่อนุญาตให้ลงเวลา: <b id="cf_rv">${c.radius || 100}</b> เมตร</span><input type="range" id="cf_radius" min="50" max="500" step="10" value="${c.radius || 100}"></label>
    <h2>${ic('history', 18)} เวลาทำงาน</h2>
    <div class="row-2"><label class="fld"><span>เข้างาน (หลังจากนี้ = สาย)</span><input type="time" id="cf_start" value="${esc(c.workStart || '08:30')}"></label>
      <label class="fld"><span>เลิกงาน</span><input type="time" id="cf_end" value="${esc(c.workEnd || '16:30')}"></label></div>
    <button class="btn-primary btn-block" type="submit">บันทึกการตั้งค่า</button>
  </form>
  <form id="pwForm" class="card form">
    <h2>${ic('key', 18)} เปลี่ยนรหัสผ่านผู้ดูแล</h2>
    <label class="fld"><span>รหัสผ่านเดิม</span><input type="password" id="pw_old" autocomplete="current-password"></label>
    <label class="fld"><span>รหัสผ่านใหม่ (อย่างน้อย 8 ตัว)</span><input type="password" id="pw_new" autocomplete="new-password"></label>
    <button class="btn-ghost btn-block" type="submit">เปลี่ยนรหัสผ่าน</button>
  </form>
  <section class="card menu">
    <button class="menu-item" data-act="theme">${ic('moon', 20)}<div><b>สลับโหมดมืด/สว่าง</b></div></button>
    <button class="menu-item danger" data-act="logout">${ic('logout', 20)}<div><b>ออกจากระบบผู้ดูแล</b></div></button>
  </section>`;
}

/* ------------------------------------------------------------ sheet + dialogs */
function openSheet(html){
  $('#sheetBody').innerHTML = html; const s = $('#sheet'); s.hidden = false;
  requestAnimationFrame(() => s.classList.add('open'));
}
function closeSheet(){
  const s = $('#sheet'); if(s.hidden) return;
  s.classList.remove('open'); setTimeout(() => { s.hidden = true; $('#sheetBody').innerHTML = ''; }, 260);
}
function confirmSheet(title, text, okLabel, onOk, danger){
  openSheet(`<div class="confirm"><h3>${esc(title)}</h3><p class="muted">${esc(text)}</p>
    <div class="row-2"><button class="btn-ghost" data-close-sheet>ยกเลิก</button><button class="btn-primary${danger ? ' danger' : ''}" id="confirmOk">${esc(okLabel)}</button></div></div>`);
  $('#confirmOk').addEventListener('click', () => { closeSheet(); onOk(); });
}

/* ------------------------------------------------------------ events */
async function onClick(e){
  const close = e.target.closest('[data-close-sheet]'); if(close){ closeSheet(); return; }
  const tab = e.target.closest('[data-tab]'); if(tab){ goTab(tab.dataset.tab); return; }
  const el = e.target.closest('[data-act]'); if(!el) return;
  const act = el.dataset.act;
  if(act === 'punch') return doPunch(false);
  if(act === 'refresh'){ el.classList.add('spinning'); geoRestart(); await refreshMe(); el.classList.remove('spinning'); return toast('อัปเดตข้อมูลแล้ว'); }
  if(act === 'geo-retry') return geoRestart();
  if(act === 'new-leave'){ openSheet(leaveFormHtml(el.dataset.type)); $('#leaveForm').addEventListener('submit', submitLeaveForm); calcLeaveForm(); return; }
  if(act === 'cancel-leave') return confirmSheet('ยกเลิกใบลานี้?', 'ใบลาที่ยังรออนุมัติจะถูกลบออกจากระบบ HR', 'ยกเลิกใบลา', async () => {
    try{ const r = await api('cancelLeave', { id: el.dataset.id }); App.me.leaves = r.leaves; state.leaves = r.leaves; saveMeCache(); renderTab(); toast('ยกเลิกใบลาแล้ว'); }catch(ex){ toast(ex.message); }
  }, true);
  if(act === 'hist-prev' || act === 'hist-next'){
    const [y, m] = App.histMonth.split('-').map(Number), d = new Date(y, m - 1 + (act === 'hist-next' ? 1 : -1), 1);
    App.histMonth = ymdOf(d).slice(0, 7); return renderTab();
  }
  if(act === 'theme'){
    const next = document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', next); try{ localStorage.setItem('hr_theme', next); }catch(ex){}
    return renderTab();
  }
  if(act === 'install'){
    if(App.installEvt){ App.installEvt.prompt(); App.installEvt = null; return; }
    return openSheet(`<div class="confirm"><h3>ติดตั้งแอปลงหน้าจอโฮม</h3>
      <ol class="steps"><li><b>iPhone (Safari):</b> กดปุ่มแชร์ <span class="kbd">⬆︎</span> แล้วเลือก <b>"เพิ่มไปยังหน้าจอโฮม"</b></li>
      <li><b>Android (Chrome):</b> กดเมนู <span class="kbd">⋮</span> แล้วเลือก <b>"ติดตั้งแอป"</b> หรือ <b>"เพิ่มลงในหน้าจอหลัก"</b></li></ol>
      <button class="btn-primary btn-block" data-close-sheet>เข้าใจแล้ว</button></div>`);
  }
  if(act === 'logout') return confirmSheet('ออกจากระบบ?', App.session.role === 'admin' ? 'ออกจากโหมดผู้ดูแล' : 'ครั้งหน้าต้องเข้าสู่ระบบด้วยเลขบัตรประชาชนอีกครั้ง', 'ออกจากระบบ', async () => {
    try{ await api('logout'); }catch(ex){}
    saveSession(null); App.me = null; App.histCache = {}; App.admin = { date:null, month:null, day:null, monthData:null, filter:'all', q:'' };
    try{ localStorage.removeItem(LS_CACHE); }catch(ex){}
    if(Geo.watch != null){ navigator.geolocation.clearWatch(Geo.watch); Geo.watch = null; }
    showLogin();
  }, true);
  /* admin */
  if(act === 'aday-prev' || act === 'aday-next'){
    const d = parseYMD(App.admin.date || ymdOf(new Date())); d.setDate(d.getDate() + (act === 'aday-next' ? 1 : -1));
    App.admin.date = ymdOf(d); App.admin.day = null; renderTab(); return;
  }
  if(act === 'amon-prev' || act === 'amon-next'){
    const [y, m] = (App.admin.month || ymdOf(new Date()).slice(0, 7)).split('-').map(Number);
    App.admin.month = ymdOf(new Date(y, m - 1 + (act === 'amon-next' ? 1 : -1), 1)).slice(0, 7); App.admin.monthData = null; renderTab(); return;
  }
  if(act === 'afilter'){ App.admin.filter = el.dataset.f; return renderTab(); }
  if(act === 'export-month') return exportMonth();
  if(act === 'use-here'){
    if(!navigator.geolocation) return toast('มือถือนี้ไม่รองรับการระบุตำแหน่ง');
    el.disabled = true; el.innerHTML = '<i class="spin"></i> กำลังหาตำแหน่ง…';
    navigator.geolocation.getCurrentPosition(p => {
      $('#cf_lat').value = p.coords.latitude.toFixed(6); $('#cf_lng').value = p.coords.longitude.toFixed(6);
      el.disabled = false; el.innerHTML = `${ic('check', 18)} ได้ตำแหน่งแล้ว (±${Math.round(p.coords.accuracy)} ม.) — กดบันทึก`;
    }, () => { el.disabled = false; el.innerHTML = `${ic('target', 18)} ใช้ตำแหน่งที่ฉันยืนอยู่ตอนนี้`; toast('อ่านตำแหน่งไม่ได้ — อนุญาตสิทธิ์ Location แล้วลองใหม่'); },
    { enableHighAccuracy:true, timeout:20000, maximumAge:0 });
  }
}
function onChange(e){
  if(e.target.closest('#leaveForm')) calcLeaveForm();
}
function onInput(e){
  if(e.target.id === 'aSearch'){ App.admin.q = e.target.value; const pos = e.target.selectionStart; renderTab(); const s = $('#aSearch'); s.focus(); s.setSelectionRange(pos, pos); }
  if(e.target.id === 'cf_radius') $('#cf_rv').textContent = e.target.value;
  if(e.target.id === 'lf_start'){ const end = $('#lf_end'); if(end.value < e.target.value) end.value = e.target.value; calcLeaveForm(); }
}
document.addEventListener('submit', async e => {
  if(e.target.id === 'cfgForm'){
    e.preventDefault();
    const conf = { officeName: $('#cf_name').value.trim(), lat: $('#cf_lat').value.trim(), lng: $('#cf_lng').value.trim(),
      radius: +$('#cf_radius').value, workStart: $('#cf_start').value, workEnd: $('#cf_end').value };
    if(conf.lat && (isNaN(+conf.lat) || Math.abs(+conf.lat) > 90)) return toast('ละติจูดไม่ถูกต้อง');
    if(conf.lng && (isNaN(+conf.lng) || Math.abs(+conf.lng) > 180)) return toast('ลองจิจูดไม่ถูกต้อง');
    try{ const r = await api('adminConfig', { config: conf }); App.session.config = r.config; saveSession(App.session); App.admin.day = null; App.admin.monthData = null; toast('บันทึกการตั้งค่าแล้ว — มีผลกับทุกเครื่องทันที'); }
    catch(ex){ toast(ex.message); }
  }
  if(e.target.id === 'pwForm'){
    e.preventDefault();
    try{ await api('adminPassword', { oldPassword: $('#pw_old').value, newPassword: $('#pw_new').value }); $('#pw_old').value = $('#pw_new').value = ''; toast('เปลี่ยนรหัสผ่านแล้ว'); }
    catch(ex){ toast(ex.message); }
  }
});
