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
  search:'<circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/>',
  bell:'<path d="M6 8a6 6 0 1 1 12 0c0 7 3 8 3 8H3s3-1 3-8"/><path d="M10.3 21a1.9 1.9 0 0 0 3.4 0"/>',
  note:'<path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 1 1 3 3L7 19l-4 1 1-4z"/>',
  alert:'<path d="M12 3 2 21h20z"/><path d="M12 10v4M12 17.5v.01"/>',
  image:'<rect x="3" y="3" width="18" height="18" rx="3"/><circle cx="9" cy="9" r="2"/><path d="m21 15-5-5L5 21"/>',
  info:'<circle cx="12" cy="12" r="9"/><path d="M12 11v6M12 7.5v.01"/>'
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
  const d = parseYMD(toDateOnly(ymd) || ymd); if(!d) return '-';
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
const mins = t => { const m = String(t || '').match(/(\d{1,2}):(\d{2})/); return m ? +m[1]*60 + +m[2] : null; };
const isTime = t => /^\d{1,2}:\d{2}$/.test(String(t || ''));
function durText(m){ if(m == null || m < 0) return '-'; const h = Math.floor(m/60), mm = m % 60; return h ? `${h} ชม.${mm ? ' ' + mm + ' น.' : ''}` : `${mm} นาที`; }
function lateText(m){ return m >= 60 ? `${Math.floor(m/60)} ชม.${m%60 ? ' ' + m%60 + ' นาที' : ''}` : `${m} นาที`; }
function leaveTypeName(t){ return LEAVE_TYPES[t] || 'ลา'; }
function statusPill(l){
  const s = l.approvalStatus || 'approved';
  return s === 'pending' ? '<span class="pill p-amber">รออนุมัติ</span>' : s === 'rejected' ? '<span class="pill p-red">ไม่อนุมัติ</span>' : '<span class="pill p-green">อนุมัติแล้ว</span>';
}

/* dates/times from the sheet can arrive as Buddhist-era years or re-typed values — clean once on arrival */
function normMe(r){
  if(!r) return r;
  if(r.profile){ r.profile.hireDate = toDateOnly(r.profile.hireDate) || ''; }
  r.leaves = (r.leaves || []).map(normLeave);
  r.today = (r.today || []).map(normRec); r.recent = (r.recent || []).map(normRec);
  return r;
}
function normLeave(l){ ['startDate','endDate','submitDate'].forEach(k => { l[k] = toDateOnly(l[k]) || l[k] || ''; }); if(!l.endDate) l.endDate = l.startDate; return l; }
function normRec(r){ r.date = toDateOnly(r.date) || String(r.date || '').slice(0, 10); if(r.time && !isTime(r.time)) r.time = ''; return r; }

/* ------------------------------------------------------------ the day rules */
const ISSUE = {
  verylate: { noteFor:'late',   label:'สายเกินเวลา',    ask:'มาหลังเวลาที่กำหนด — เหตุผล' },
  early:    { noteFor:'early',  label:'ออกก่อนเวลา',    ask:'ออกก่อนเวลาเลิกงาน — เหตุผล' },
  noout:    { noteFor:'out',    label:'ลืมลงเวลาออก',   ask:'ลืมลงเวลาออก — เวลาออกจริงและเหตุผล', time:'เวลาออกจริง' },
  noin:     { noteFor:'in',     label:'ลืมลงเวลาเข้า',  ask:'ลืมลงเวลาเข้า — เวลาเข้าจริงและเหตุผล', time:'เวลาเข้าจริง' },
  miss:     { noteFor:'absent', label:'ไม่ได้ลงเวลา',   ask:'ไม่ได้ลงเวลาทั้งวัน — เหตุผล' }
};
const REASON_CHIPS = {
  late: ['รถติด / การจราจร','ไปราชการก่อนเข้าสำนักงาน','ธุระส่วนตัว','ไม่สบาย'],
  early: ['ไปราชการ / ประชุมนอกสถานที่','ไม่สบาย','ธุระส่วนตัว (ได้รับอนุญาตแล้ว)','รับบุตร / ครอบครัว'],
  out: ['ลืมกดลงเวลา','แบตมือถือหมด','สัญญาณ GPS / อินเทอร์เน็ตมีปัญหา','ออกไปราชการต่อ'],
  in: ['ลืมกดลงเวลา','แบตมือถือหมด','สัญญาณ GPS / อินเทอร์เน็ตมีปัญหา','ไปราชการก่อนเข้าสำนักงาน'],
  absent: ['ไปราชการนอกสถานที่ทั้งวัน','ลืมลงเวลาทั้งเข้าและออก','ทำงานนอกสถานที่ (ได้รับอนุญาต)','จะยื่นใบลาย้อนหลัง']
};
function dayInfo(date, recs, leaves, cfg){
  const d = parseYMD(date), now = new Date(), today = ymdOf(now), nowMin = now.getHours() * 60 + now.getMinutes();
  const ws = mins(cfg.workStart || '08:30'), cut = mins(cfg.lateCutoff || '09:00'), we = mins(cfg.workEnd || '16:30');
  const ins = recs.filter(r => r.type === 'in' && isTime(r.time)), outs = recs.filter(r => r.type === 'out' && isTime(r.time));
  const notes = recs.filter(r => r.type === 'note');
  const noteOf = f => notes.filter(n => n.noteFor === f).slice(-1)[0] || null;
  const inRec = ins.slice().sort((a, b) => a.time < b.time ? -1 : 1)[0], outRec = outs.slice().sort((a, b) => a.time < b.time ? -1 : 1).slice(-1)[0];
  let inT = inRec ? inRec.time : '', outT = outRec ? outRec.time : '';
  const lv = leaves.find(l => (l.approvalStatus || 'approved') !== 'rejected' && l.startDate <= date && (l.endDate || l.startDate) >= date);
  const hol = holidayName(date), weekend = d && (d.getDay() === 0 || d.getDay() === 6);
  const res = { date, inT, outT, inClaim:'', outClaim:'', late:0, early:0, kind:'', label:'', flags:[], issues:[], leave:lv, worked:null, notes, inRec, outRec, open:[] };
  if(cfg.startDate && date < cfg.startDate && !ins.length && !outs.length){ res.kind = 'before'; res.label = 'ก่อนเริ่มใช้แอป'; return res; }
  if(date > today){ res.kind = 'future'; return res; }
  const add = (flag, text, punchNote) => {
    res.flags.push(flag);
    const meta = ISSUE[flag];
    if(meta){ const n = punchNote ? { note: punchNote } : noteOf(meta.noteFor); res.issues.push({ flag, noteFor: meta.noteFor, label: text, explained: n }); }
  };
  if(inT){
    res.late = Math.max(0, mins(inT) - ws);
    if(mins(inT) > cut) add('verylate', `สายเกิน ${cfg.lateCutoff || '09:00'} น. (${lateText(res.late)})`, inRec.note);
    else if(res.late) add('late', `สาย ${lateText(res.late)}`);
  }
  if(outT){
    res.early = Math.max(0, we - mins(outT));
    if(res.early) add('early', `ออกก่อนเวลา ${lateText(res.early)}`, outRec.note);
  }
  const offDay = hol || weekend;
  if(inT && !outT){
    const n = noteOf('out'); if(n && isTime(n.claimTime)) res.outClaim = n.claimTime;
    if(date < today) add('noout', 'ลืมลงเวลาออก');
  }
  if(!inT && outT){
    const n = noteOf('in'); if(n && isTime(n.claimTime)) res.inClaim = n.claimTime;
    add('noin', 'ลืมลงเวลาเข้า');
  }
  if(!inT && !outT){
    if(lv){ res.kind = 'leave'; res.label = leaveTypeName(lv.leaveType) + ((lv.approvalStatus || 'approved') === 'pending' ? ' (รออนุมัติ)' : ''); return res; }
    if(offDay){ res.kind = 'off'; res.label = hol || 'วันหยุด'; return res; }
    if(date === today && nowMin <= we){ res.kind = 'pending'; res.label = 'ยังไม่ลงเวลา'; return res; }
    add('miss', 'ไม่ได้ลงเวลา');
  }
  const a = mins(res.inClaim || inT), b = mins(res.outClaim || outT);
  if(a != null && b != null && b > a) res.worked = b - a;
  const order = ['miss','noin','noout','verylate','early','late'];
  const worst = order.find(f => res.flags.includes(f));
  res.kind = worst || 'ok';
  const parts = res.issues.map(i => i.label);
  if(res.flags.includes('late')) parts.unshift(`สาย ${lateText(res.late)}`);
  res.label = parts.length ? parts.join(' · ') : 'ตรงเวลา';
  res.open = res.issues.filter(i => !i.explained);
  return res;
}
function monthStats(ym, recs, leaves, cfg){
  const [y, m] = ym.split('-').map(Number), last = new Date(y, m, 0).getDate(), today = ymdOf(new Date());
  const s = { present:0, late:0, verylate:0, early:0, forgot:0, leave:0, miss:0, lateMin:0, workDays:0, open:0, days:[] };
  for(let d = 1; d <= last; d++){
    const ds = `${ym}-${pad2(d)}`; if(ds > today) break;
    const di = dayInfo(ds, recs.filter(r => r.date === ds), leaves, cfg);
    s.days.push(di);
    if(['off','before','future','pending'].includes(di.kind)) continue;   // today, not checked in yet, is not counted against anyone
    if(di.kind !== 'leave') s.workDays++;
    if(di.inT || di.outT){ s.present++; }
    if(di.flags.includes('late') || di.flags.includes('verylate')){ s.late++; s.lateMin += di.late; }
    if(di.flags.includes('verylate')) s.verylate++;
    if(di.flags.includes('early')) s.early++;
    if(di.flags.includes('noout') || di.flags.includes('noin')) s.forgot++;
    if(di.kind === 'leave') s.leave++;
    if(di.flags.includes('miss')) s.miss++;
    s.open += (di.open || []).length;
  }
  return s;
}

/* ------------------------------------------------------------ logo */
const LS_LOGO = 'att_logo_v1';
function cachedLogo(){ try{ return JSON.parse(localStorage.getItem(LS_LOGO) || 'null'); }catch(e){ return null; } }
function logoImg(cls){ const l = cachedLogo(); return l && l.data ? `<img class="${cls||'logo'}" src="${l.data}" alt="โลโก้มูลนิธิ">` : ''; }
async function syncLogo(cfg){
  const ver = cfg && cfg.logoVer || '', cur = cachedLogo();
  if(cur && cur.ver === ver) return false;
  if(!ver){ try{ localStorage.removeItem(LS_LOGO); }catch(e){} paintLogos(); return true; }
  try{ const r = await api('logo', { token: '' }); localStorage.setItem(LS_LOGO, JSON.stringify({ ver, data: r.logo })); paintLogos(); return true; }catch(e){ return false; }
}
/* the foundation logo ships with the app (logo.png = with name, emblem.png = emblem only); an admin upload overrides both */
function paintLogos(){
  const l = cachedLogo();
  $$('[data-logo-slot]').forEach(el => {
    const src = l && l.data ? l.data : (el.dataset.logoSlot === 'full' ? 'logo.png' : 'emblem.png');
    if(el.dataset.logoSrc === src) return;
    el.dataset.logoSrc = src;
    el.innerHTML = `<img src="${src}" alt="โลโก้มูลนิธิการศึกษาทางไกลผ่านดาวเทียม">`;
    el.classList.add('has-logo');
  });
}

/* ------------------------------------------------------------ boot */
document.addEventListener('DOMContentLoaded', boot);
async function boot(){
  bindStatic();
  App.session = loadSession();
  paintLogos();
  setTimeout(() => $('#splash').classList.add('hide'), 800);
  if('serviceWorker' in navigator && location.protocol !== 'file:') navigator.serviceWorker.register('sw.js').catch(() => {});
  window.addEventListener('beforeinstallprompt', e => { e.preventDefault(); App.installEvt = e; });
  loadHolidaysFromGoogle(false).then(ok => { if(ok) renderTab(); });
  if(!App.session) return showLogin();
  App.tab = App.session.role === 'admin' ? 'aToday' : 'home';
  showShell();
  if(App.session.role === 'emp'){ App.me = normMe(loadMeCache()); if(App.me) state.leaves = App.me.leaves; renderTab(); geoStart(); await refreshMe(); }
  else { renderTab(); syncLogo(App.session.config); }
}
function showLogin(){
  $('#shell').hidden = true; $('#loginView').hidden = false;
  $('#adminForm').hidden = true; $('#loginForm').hidden = false;
  $('#gasUrlInput').value = attGasUrl();
  $('#connInfo').textContent = isDemo() ? 'ตอนนี้: โหมดทดลอง (ข้อมูลอยู่ในเครื่องนี้เท่านั้น) · พนักงานทดลองใช้เลข 1111111111111 · ผู้ดูแลใช้ demo1234' : 'ตอนนี้: เชื่อมต่อ Google Sheet ระบบ HR';
  $('#setupBox').open = false;
  paintLogos();
  api('config', { token: '' }).then(r => syncLogo(r.config)).catch(() => {});
}
function showShell(){
  $('#loginView').hidden = true; $('#shell').hidden = false;
  document.body.classList.toggle('is-admin', App.session.role === 'admin');
  renderTabbar();
}
async function refreshMe(silent){
  try{
    const r = normMe(await api('me'));
    App.me = r; state.leaves = r.leaves || []; saveMeCache();
    App.session.profile = r.profile; App.session.config = r.config; saveSession(App.session);
    renderTab(); syncLogo(r.config).then(ch => { if(ch) renderTab(); });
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
      $('#adminPw').value = ''; App.tab = 'aToday'; showShell(); renderTab(); syncLogo(r.config);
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
const ADMIN_TABS = [['aToday','รายวัน','today'],['aMonth','รายเดือน','month'],['aSettings','ตั้งค่า','settings']];
function renderTabbar(){
  const tabs = App.session.role === 'admin' ? ADMIN_TABS : EMP_TABS;
  $('#tabbar').innerHTML = tabs.map(([id, label, icon]) =>
    `<button class="tab${App.tab === id ? ' active' : ''}" data-tab="${id}">${ic(icon, 22)}<span>${label}</span><i class="tab-dot" data-dot="${id}" hidden></i></button>`).join('');
}
function renderTab(){
  if(!App.session || $('#shell').hidden) return;
  const v = $('#view');
  const map = { home: viewHome, history: viewHistory, leave: viewLeave, me: viewMe, aToday: viewAdminToday, aMonth: viewAdminMonth, aSettings: viewAdminSettings };
  v.innerHTML = (map[App.tab] || viewHome)();
  v.classList.remove('enter'); void v.offsetWidth; v.classList.add('enter');
  $$('.tab', $('#tabbar')).forEach(b => b.classList.toggle('active', b.dataset.tab === App.tab));
  if(App.me){
    const pend = (App.me.leaves || []).some(l => l.approvalStatus === 'pending');
    const dl = $('[data-dot="leave"]'); if(dl) dl.hidden = !pend;
    const dh = $('[data-dot="history"]'); if(dh) dh.hidden = !openIssues().length;
  }
  paintLogos();
  if(App.tab === 'home') updateGeoUI();
  if(App.tab === 'history' && !App.histCache[App.histMonth]) loadHistory(App.histMonth);
  if(App.tab === 'aToday' && !App.admin.day) loadAdminDay();
  if(App.tab === 'aMonth' && !App.admin.monthData) loadAdminMonth();
}
function goTab(t){ App.tab = t; renderTab(); window.scrollTo({ top: 0 }); }

/* issues from the last 31 days that still need a reason */
function openIssues(){
  if(!App.me) return [];
  const cfg = officeCfg(), recs = App.me.recent || [], leaves = App.me.leaves || [], out = [];
  const t = new Date();
  for(let i = 0; i <= 31; i++){
    const d = new Date(t.getFullYear(), t.getMonth(), t.getDate() - i), ds = ymdOf(d);
    const di = dayInfo(ds, recs.filter(r => r.date === ds), leaves, cfg);
    (di.open || []).forEach(x => out.push(Object.assign({ date: ds }, x)));
  }
  return out;
}

/* ------------------------------------------------------------ HOME */
function todayRecs(){ return (App.me && App.me.today) || []; }
function nextPunch(){ const t = todayRecs(); return !t.some(r => r.type === 'in') ? 'in' : 'out'; }
function brandRow(light){
  return `<div class="brand-row${light ? ' light' : ''}"><span class="brand-logo" data-logo-slot>${ic('history', 16)}</span><span>มูลนิธิการศึกษาทางไกลผ่านดาวเทียม ในพระบรมราชูปถัมภ์</span></div>`;
}
function viewHome(){
  const p = (App.me && App.me.profile) || App.session.profile || {}, cfg = officeCfg();
  const now = new Date(), today = ymdOf(now), recs = todayRecs();
  const info = dayInfo(today, recs, (App.me && App.me.leaves) || [], cfg);
  const hol = holidayName(today), wk = [0,6].includes(now.getDay());
  const next = nextPunch(), hasOut = recs.some(r => r.type === 'out');
  const month = monthStats(today.slice(0, 7), (App.me && App.me.recent) || [], (App.me && App.me.leaves) || [], cfg);
  const issues = openIssues();
  const nowMin = now.getHours() * 60 + now.getMinutes();
  const reminder = info.inT && !info.outT && nowMin >= mins(cfg.workEnd || '16:30') ? `<div class="remind">${ic('bell', 18)}<div><b>ถึงเวลาเลิกงานแล้ว</b><small>อย่าลืมลงเวลาออกก่อนออกจากสำนักงาน</small></div></div>`
    : !info.inT && !info.leave && !hol && !wk && nowMin > mins(cfg.workStart || '08:30') && nowMin < mins(cfg.workEnd || '16:30') ? `<div class="remind">${ic('bell', 18)}<div><b>วันนี้ยังไม่ได้ลงเวลาเข้างาน</b><small>${nowMin > mins(cfg.lateCutoff || '09:00') ? `เลยเวลา ${esc(cfg.lateCutoff || '09:00')} น. แล้ว ต้องใส่เหตุผลตอนลงเวลา` : 'ลงเวลาได้เมื่ออยู่ในพื้นที่สำนักงาน'}</small></div></div>` : '';
  return `
  ${isDemo() ? '<div class="demo-bar">โหมดทดลอง · ข้อมูลอยู่ในเครื่องนี้เท่านั้น</div>' : ''}
  <header class="hero">
    ${brandRow(true)}
    <div class="hero-top">
      ${avatar(p, 46, 'ava-hero')}
      <div class="hero-who"><small>${greet()}</small><b>${esc(p.name || '')}</b><span>${esc(p.position || '')}</span></div>
      <button class="icon-btn glass" data-act="refresh" aria-label="รีเฟรช">${ic('refresh', 19)}</button>
    </div>
    <div class="hero-clock"><div id="clock" class="clock">${clockText()}</div><div class="clock-date">${thDate(today, { weekday:true, full:true })}</div></div>
    <div class="hero-shift">เข้างาน ${esc(cfg.workStart || '08:30')} · สายได้ไม่เกิน ${esc(cfg.lateCutoff || '09:00')} · เลิกงาน ${esc(cfg.workEnd || '16:30')} น.${hol ? ` · <b>${esc(hol)}</b>` : wk ? ' · <b>วันหยุด</b>' : ''}</div>
  </header>

  <section class="card punch-card">
    ${reminder}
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
      <div class="tg ${info.inT ? (info.flags.includes('verylate') ? 't-bad' : info.late ? 't-late' : 't-ok') : ''}"><small>${ic('in', 15)} เข้างาน</small><b>${info.inT || '--:--'}</b><span>${info.inT ? (info.flags.includes('verylate') ? `สายเกินเวลา` : info.late ? `สาย ${lateText(info.late)}` : 'ตรงเวลา') : 'ยังไม่ลงเวลา'}</span></div>
      <div class="tg ${info.outT ? (info.early ? 't-late' : 't-ok') : ''}"><small>${ic('out', 15)} ออกงาน</small><b>${info.outT || '--:--'}</b><span>${info.outT ? (info.early ? `ก่อนเวลา ${lateText(info.early)}` : 'ครบเวลา') : 'ยังไม่ลงเวลา'}</span></div>
      <div class="tg"><small>${ic('history', 15)} ทำงาน</small><b>${info.worked != null ? durText(info.worked) : info.inT ? '<span id="liveWork">' + durText(Math.max(0, mins(hmNow()) - mins(info.inT))) + '</span>' : '-'}</b><span>${info.worked != null ? 'วันนี้' : info.inT ? 'กำลังทำงาน' : '-'}</span></div>
    </div>
  </section>

  ${issues.length ? `<section class="card alert-card">
    <div class="card-head"><h2>${ic('alert', 18)} ต้องแจ้งเหตุผล <span class="count">${issues.length}</span></h2></div>
    ${issues.slice(0, 4).map(issueRow).join('')}
    ${issues.length > 4 ? `<button class="link" data-tab="history">ดูทั้งหมด ${issues.length} รายการ ${ic('chevR', 15)}</button>` : ''}
  </section>` : ''}

  <section class="card">
    <div class="card-head"><h2>เดือนนี้</h2><button class="link" data-tab="history">ดูทั้งหมด ${ic('chevR', 15)}</button></div>
    ${statGrid(month)}
  </section>

  ${upcomingLeaveHtml()}`;
}
function statGrid(s, admin){
  return `<div class="stat-row six">
      <div class="stat s-blue"><b>${s.present}<small>/${s.workDays}</small></b><small>วันมาทำงาน</small></div>
      <div class="stat s-amber"><b>${s.late}</b><small>มาสาย${s.lateMin ? ` · ${lateText(s.lateMin)}` : ''}</small></div>
      <div class="stat s-red"><b>${s.verylate}</b><small>สายเกินเวลา</small></div>
      <div class="stat s-orange"><b>${s.early}</b><small>ออกก่อนเวลา</small></div>
      <div class="stat s-gray"><b>${s.forgot + s.miss}</b><small>ลืม/ไม่ได้ลงเวลา</small></div>
      <div class="stat s-violet"><b>${s.leave}</b><small>วันลา</small></div>
    </div>`;
}
function issueRow(x){
  return `<button class="issue" data-act="explain" data-date="${x.date}" data-for="${x.noteFor}" data-flag="${x.flag}">
    <span class="issue-date"><b>${parseYMD(x.date).getDate()}</b><small>${THAI_MONTHS_SHORT[parseYMD(x.date).getMonth()]}</small></span>
    <span class="issue-body"><b>${esc(x.label)}</b><small>${thDate(x.date, { weekday:true })}</small></span>
    <span class="pill p-amber">${ic('note', 13)} แจ้งเหตุผล</span></button>`;
}
function hmNow(){ const d = new Date(); return `${pad2(d.getHours())}:${pad2(d.getMinutes())}`; }
function clockText(){ const d = new Date(); return `${pad2(d.getHours())}<i>:</i>${pad2(d.getMinutes())}<em>${pad2(d.getSeconds())}</em>`; }
function tickClock(){
  const c = $('#clock'); if(c) c.innerHTML = clockText();
  const lw = $('#liveWork'); const inT = todayRecs().find(r => r.type === 'in' && isTime(r.time));
  if(lw && inT) lw.textContent = durText(Math.max(0, mins(hmNow()) - mins(inT.time)));
}
function upcomingLeaveHtml(){
  const today = ymdOf(new Date());
  const list = ((App.me && App.me.leaves) || []).filter(l => (l.endDate || l.startDate) >= today && l.approvalStatus !== 'rejected').sort((a, b) => a.startDate < b.startDate ? -1 : 1).slice(0, 3);
  if(!list.length) return `<button class="card cta-leave" data-act="new-leave">${ic('leave', 22)}<div><b>ยื่นใบลา</b><small>ลาป่วย · ลาพักผ่อน · ลากิจ ส่งถึงฝ่ายบุคคลทันที</small></div>${ic('chevR', 18)}</button>`;
  return `<section class="card"><div class="card-head"><h2>ใบลาที่กำลังจะถึง</h2><button class="link" data-act="new-leave">${ic('plus', 15)} ยื่นใบลา</button></div>
    ${list.map(leaveRowHtml).join('')}</section>`;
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

/* punch → may first ask for a reason (after the late cut-off, or leaving early) */
function punchNeedsReason(type){
  const cfg = officeCfg(), now = mins(hmNow());
  if(type === 'in' && now > mins(cfg.lateCutoff || '09:00')) return 'late';
  if(type === 'out' && now < mins(cfg.workEnd || '16:30')) return 'early';
  return '';
}
async function doPunch(force, note){
  const st = geoStatus();
  const btn = $('#punchBtn');
  if(st.kind !== 'in'){
    btn && btn.classList.remove('shake'); void (btn && btn.offsetWidth); btn && btn.classList.add('shake');
    toast(st.kind === 'out' ? `อยู่นอกพื้นที่ (ห่าง ${fmtDist(st.d)}) — เข้าใกล้สำนักงานแล้วลองใหม่` : st.sub);
    if(st.kind === 'err') geoRestart();
    return;
  }
  const type = nextPunch();
  const need = punchNeedsReason(type);
  if(need && !note) return reasonSheet(need, r => doPunch(force, r));
  if(btn.classList.contains('busy')) return;
  btn.classList.add('busy');
  try{
    const r = await api('punch', { type, lat: Geo.lat, lng: Geo.lng, accuracy: Geo.acc, device: navigator.userAgent.slice(0, 110), force: !!force, note: note || '' });
    if(navigator.vibrate) navigator.vibrate([18, 40, 18]);
    const rec = normRec(r.record);
    App.me.today = (r.today || []).map(normRec);
    App.me.recent = (App.me.recent || []).concat([rec]);
    App.histCache = {}; saveMeCache();
    renderTab(); showPunchDone(rec);
  }catch(e){
    const m = e.message.match(/^NEED_NOTE:(\w+)/);
    if(m) return reasonSheet(m[1], r => doPunch(force, r));
    if(e.message === 'NO_CHECKIN') return confirmSheet('ยังไม่ได้ลงเวลาเข้างานวันนี้', 'ต้องการลงเวลาออกงานเลยหรือไม่? ระบบจะขอให้แจ้งเวลาเข้างานจริงภายหลัง', 'ลงเวลาออกงาน', () => doPunch(true, note));
    toast(e.message);
  }finally{ const b = $('#punchBtn'); b && b.classList.remove('busy'); }
}
function reasonSheet(kind, onOk){
  const cfg = officeCfg();
  const title = kind === 'late' ? `มาหลัง ${cfg.lateCutoff || '09:00'} น.` : 'ออกก่อนเวลาเลิกงาน';
  const sub = kind === 'late' ? 'กรุณาแจ้งเหตุผลประกอบการลงเวลาเข้างาน' : `เวลาเลิกงาน ${cfg.workEnd || '16:30'} น. — กรุณาแจ้งเหตุผลก่อนลงเวลาออก`;
  openSheet(`<form id="reasonForm" class="sheet-form">
    <h3>${ic('note', 20)} ${title}</h3><p class="muted">${sub}</p>
    <div class="chip-pick">${REASON_CHIPS[kind].map(c => `<button type="button" class="chip" data-pick="${esc(c)}">${esc(c)}</button>`).join('')}</div>
    <label class="fld"><span>เหตุผล</span><textarea id="rs_note" rows="2" maxlength="300" placeholder="พิมพ์เหตุผล หรือเลือกด้านบน"></textarea></label>
    <div class="form-err" id="rs_err" hidden></div>
    <div class="row-2"><button type="button" class="btn-ghost" data-close-sheet>ยกเลิก</button><button class="btn-primary" type="submit">ลงเวลา</button></div>
  </form>`);
  $('#reasonForm').addEventListener('submit', e => {
    e.preventDefault();
    const v = $('#rs_note').value.trim();
    if(v.length < 3){ const er = $('#rs_err'); er.textContent = 'กรุณาใส่เหตุผล'; er.hidden = false; return; }
    closeSheet(); onOk(v);
  });
}
function showPunchDone(rec){
  const cfg = officeCfg(), isIn = rec.type === 'in';
  const late = isIn ? Math.max(0, mins(rec.time) - mins(cfg.workStart)) : 0;
  const very = isIn && mins(rec.time) > mins(cfg.lateCutoff || '09:00');
  const early = !isIn ? Math.max(0, mins(cfg.workEnd) - mins(rec.time)) : 0;
  openSheet(`<div class="done">
    <div class="done-badge ${late || early ? 'late' : ''}"><svg viewBox="0 0 52 52"><circle cx="26" cy="26" r="24"/><path d="M15 27l7 7 15-16"/></svg></div>
    <h3>${isIn ? 'ลงเวลาเข้างานแล้ว' : 'ลงเวลาออกงานแล้ว'}</h3>
    <div class="done-time">${esc(rec.time)} <small>น.</small></div>
    <div class="done-meta">
      ${isIn ? (very ? `<span class="pill p-red">สายเกินเวลา ${lateText(late)}</span>` : late ? `<span class="pill p-amber">สาย ${lateText(late)}</span>` : '<span class="pill p-green">ตรงเวลา</span>') : early ? `<span class="pill p-amber">ก่อนเวลาเลิกงาน ${lateText(early)}</span>` : '<span class="pill p-green">ครบเวลาทำงาน</span>'}
      <span class="pill p-gray">${ic('pin', 13)} ห่าง ${fmtDist(rec.distance)}</span>
    </div>
    ${rec.note ? `<p class="done-note">${ic('note', 14)} ${esc(rec.note)}</p>` : ''}
    <p class="muted">${thDate(rec.date, { weekday:true, full:true })} · บันทึกเข้าระบบ HR แล้ว</p>
    <button class="btn-primary btn-block" data-close-sheet>เรียบร้อย</button>
  </div>`);
}

/* explain a past day (forgot in/out, absent, late, early) */
function explainSheet(date, noteFor, flag){
  const meta = Object.values(ISSUE).find(m => m.noteFor === noteFor) || { label:'หมายเหตุ', ask:'หมายเหตุ' };
  const recs = ((App.me && App.me.recent) || []).filter(r => r.date === date);
  const di = dayInfo(date, recs, (App.me && App.me.leaves) || [], officeCfg());
  const cfg = officeCfg();
  openSheet(`<form id="explainForm" class="sheet-form">
    <h3>${ic('note', 20)} ${esc(meta.label)}</h3>
    <p class="muted">${thDate(date, { weekday:true, full:true })}${di.inT ? ` · เข้า ${di.inT}` : ''}${di.outT ? ` · ออก ${di.outT}` : ''}</p>
    ${meta.time ? `<label class="fld"><span>${meta.time}</span><input type="time" id="ex_time" value="${noteFor === 'out' ? esc(cfg.workEnd || '16:30') : esc(cfg.workStart || '08:30')}"></label>` : ''}
    <div class="chip-pick">${(REASON_CHIPS[noteFor] || []).map(c => `<button type="button" class="chip" data-pick="${esc(c)}">${esc(c)}</button>`).join('')}</div>
    <label class="fld"><span>เหตุผล</span><textarea id="ex_note" rows="3" maxlength="300" placeholder="อธิบายเหตุผลให้ฝ่ายบุคคลทราบ"></textarea></label>
    ${noteFor === 'absent' ? `<button type="button" class="btn-ghost btn-block" data-act="new-leave" data-start="${date}">${ic('leave', 18)} ยื่นใบลาย้อนหลังสำหรับวันนี้แทน</button>` : ''}
    <div class="form-err" id="ex_err" hidden></div>
    <div class="row-2"><button type="button" class="btn-ghost" data-close-sheet>ยกเลิก</button><button class="btn-primary" id="ex_submit" type="submit">ส่งหมายเหตุ</button></div>
  </form>`);
  $('#explainForm').addEventListener('submit', async e => {
    e.preventDefault();
    const note = $('#ex_note').value.trim(), err = $('#ex_err'), t = $('#ex_time');
    if(note.length < 3){ err.textContent = 'กรุณาใส่เหตุผล'; err.hidden = false; return; }
    const btn = $('#ex_submit'); btn.disabled = true; btn.classList.add('loading');
    try{
      const r = await api('explain', { date, noteFor, claimTime: t ? t.value : '', note });
      App.me.recent = (App.me.recent || []).concat([normRec(r.record)]);
      App.histCache = {}; saveMeCache(); closeSheet(); renderTab();
      toast('ส่งหมายเหตุให้ฝ่ายบุคคลแล้ว');
    }catch(ex){ err.textContent = ex.message; err.hidden = false; }
    finally{ btn.disabled = false; btn.classList.remove('loading'); }
  });
}

/* ------------------------------------------------------------ HISTORY */
async function loadHistory(ym){
  if(!App.me) return;
  const cur = ymdOf(new Date()).slice(0, 7);
  if(ym === cur){ App.histCache[ym] = (App.me.recent || []).filter(r => r.date.slice(0, 7) === ym); return; }
  try{
    const r = await api('history', { month: ym });
    App.histCache[ym] = (r.records || []).map(normRec);
    if(App.tab === 'history' && App.histMonth === ym) renderTab();
  }catch(e){ toast(e.message); }
}
function dayRowHtml(di, clickable){
  const dt = parseYMD(di.date), d = dt.getDate();
  const explained = di.issues.length && !(di.open || []).length;
  return `<div class="day k-${di.kind}${clickable ? ' tap' : ''}" ${clickable ? `data-act="day" data-date="${di.date}"` : ''}>
      <div class="day-date"><b>${d}</b><small>${THAI_DAYS_SHORT[dt.getDay()]}</small></div>
      <div class="day-body">${di.inT || di.outT ? `<div class="day-times"><span>${ic('in', 14)} ${di.inT || (di.inClaim ? `<i>${di.inClaim}*</i>` : '--:--')}</span><span>${ic('out', 14)} ${di.outT || (di.outClaim ? `<i>${di.outClaim}*</i>` : '--:--')}</span>${di.worked != null ? `<em>${durText(di.worked)}</em>` : ''}</div>` : ''}
        <div class="day-label">${esc(di.label)}${explained ? ` <span class="tag-ok">${ic('check', 12)} แจ้งแล้ว</span>` : (di.open || []).length ? ' <span class="tag-warn">ต้องแจ้งเหตุผล</span>' : ''}</div></div>
      <i class="day-bar"></i></div>`;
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
  const issues = ym === cur ? openIssues() : [];
  const rows = s.days.slice().reverse().filter(di => di.kind !== 'future' && di.kind !== 'before').map(di => dayRowHtml(di, true));
  return head + `
  <section class="card">${statGrid(s)}</section>
  ${issues.length ? `<section class="card alert-card"><div class="card-head"><h2>${ic('alert', 18)} ต้องแจ้งเหตุผล <span class="count">${issues.length}</span></h2></div>${issues.map(issueRow).join('')}</section>` : ''}
  <section class="card day-list">${rows.join('') || '<div class="empty">ยังไม่มีข้อมูลในเดือนนี้</div>'}</section>
  <p class="muted small-note center">แตะวันที่เพื่อดูรายละเอียดหรือแจ้งเหตุผล · * = เวลาที่แจ้งภายหลัง</p>`;
}
function dayDetailSheet(date, recs, leaves, who){
  const cfg = officeCfg(), di = dayInfo(date, recs, leaves, cfg);
  const pr = r => `<div class="dd-row">${ic(r.type === 'in' ? 'in' : 'out', 16)}<b>${r.type === 'in' ? 'เข้างาน' : 'ออกงาน'} ${esc(r.time)} น.</b><small>ห่าง ${fmtDist(+r.distance || 0)}${r.accuracy ? ` · ±${r.accuracy} ม.` : ''}</small>${r.note ? `<p>${ic('note', 13)} ${esc(r.note)}</p>` : ''}</div>`;
  const nr = n => `<div class="dd-row note">${ic('note', 16)}<b>${esc((Object.values(ISSUE).find(m => m.noteFor === n.noteFor) || {}).label || 'หมายเหตุ')}${n.claimTime ? ` · ${esc(n.claimTime)} น.` : ''}</b><small>แจ้งเมื่อ ${esc(String(n.timestamp || '').slice(0, 16).replace('T', ' '))}</small><p>${esc(n.note)}</p></div>`;
  const punches = recs.filter(r => r.type === 'in' || r.type === 'out').sort((a, b) => a.time < b.time ? -1 : 1);
  return `<div class="day-detail">
    ${who ? `<div class="dd-who">${avatar(who, 44)}<div><b>${esc(who.name)}</b><small>${esc(who.position || '')}</small></div></div>` : ''}
    <h3>${thDate(date, { weekday:true, full:true })}</h3>
    <div class="dd-status k-${di.kind}"><i class="day-bar"></i><span>${esc(di.label || '-')}</span></div>
    ${punches.map(pr).join('')}${di.notes.map(nr).join('')}
    ${di.leave ? `<div class="dd-row">${ic('leave', 16)}<b>${esc(leaveTypeName(di.leave.leaveType))}</b><small>${esc(di.leave.reason || '')}</small></div>` : ''}
    ${!who && (di.open || []).length ? di.open.map(x => `<button class="btn-primary btn-block" data-act="explain" data-date="${date}" data-for="${x.noteFor}" data-flag="${x.flag}">${ic('note', 18)} แจ้งเหตุผล: ${esc(x.label)}</button>`).join('') : ''}
    <button class="btn-ghost btn-block" data-close-sheet>ปิด</button>
  </div>`;
}

/* ------------------------------------------------------------ LEAVE */
function leaveRowHtml(l){
  const range = l.startDate === l.endDate ? thDate(l.startDate) : `${thDate(l.startDate)} – ${thDate(l.endDate)}`;
  return `<button class="leave-row lt-${({'ป':'sick','พ':'vac','ก':'per'})[l.leaveType] || 'per'}" data-act="leave-detail" data-id="${esc(l.id)}">
    <span class="lt-ic">${esc((l.leaveType || 'ล').slice(0, 1))}</span>
    <span class="lr-body"><b>${esc(leaveTypeName(l.leaveType))} · ${safeNum(l.days)} วัน</b><small>${range}${l.reason ? ' · ' + esc(l.reason) : ''}</small></span>
    <span class="lr-side">${statusPill(l)}${ic('chevR', 16)}</span>
  </button>`;
}
function leaveDetailSheet(id){
  const l = ((App.me && App.me.leaves) || []).find(x => String(x.id) === String(id)); if(!l) return;
  const s = l.approvalStatus || 'approved';
  const steps = [['ยื่นใบลา', l.submitDate ? thDate(l.submitDate) : '-', true], ['ฝ่ายบุคคลพิจารณา', s === 'pending' ? 'กำลังรอ' : 'เรียบร้อย', s !== 'pending'], [s === 'rejected' ? 'ไม่อนุมัติ' : 'อนุมัติ', s === 'pending' ? '-' : s === 'rejected' ? 'ไม่อนุมัติ' : 'อนุมัติแล้ว', s !== 'pending']];
  const kv = (k, v) => v ? `<div class="kv-row"><small>${k}</small><b>${v}</b></div>` : '';
  openSheet(`<div class="leave-detail lt-${({'ป':'sick','พ':'vac','ก':'per'})[l.leaveType] || 'per'}">
    <div class="ld-head"><span class="lt-ic big">${esc((l.leaveType || 'ล').slice(0, 1))}</span><div><h3>${esc(leaveTypeName(l.leaveType))}</h3>${statusPill(l)}</div><div class="ld-days"><b>${safeNum(l.days)}</b><small>วัน</small></div></div>
    <div class="timeline">${steps.map(([t, sub, done], i) => `<div class="tl ${done ? 'done' : ''} ${s === 'rejected' && i === 2 ? 'bad' : ''}"><i>${done ? ic(s === 'rejected' && i === 2 ? 'x' : 'check', 13) : i + 1}</i><b>${t}</b><small>${sub}</small></div>`).join('')}</div>
    <div class="kv-list">
      ${kv('ช่วงวันที่', l.startDate === l.endDate ? thDate(l.startDate, { weekday:true, full:true }) : `${thDate(l.startDate, { full:true })} – ${thDate(l.endDate, { full:true })}`)}
      ${kv('จำนวน', `${safeNum(l.days)} วันทำการ`)}
      ${kv('เหตุผล', esc(l.reason || ''))}
      ${kv('หมายเหตุ', esc(l.note || ''))}
      ${kv('เบอร์ติดต่อ', esc(l.contactPhone || ''))}
      ${kv('วันที่ยื่น', l.submitDate ? thDate(l.submitDate, { full:true }) : '')}
    </div>
    ${s === 'pending' ? `<button class="btn-ghost btn-block danger-text" data-act="cancel-leave" data-id="${esc(l.id)}">ยกเลิกใบลานี้</button>` : ''}
    <button class="btn-primary btn-block" data-close-sheet>ปิด</button>
  </div>`);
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
    <p class="muted small-note">แตะใบลาเพื่อดูรายละเอียด · ใบลาจากแอปจะไปที่ระบบบริหารงานบุคคลเป็น "รออนุมัติ" เมื่ออนุมัติแล้วสถานะในแอปจะเปลี่ยนเอง</p></section>`;
}
function leaveFormHtml(type, start){
  const t = type || 'พ', today = start || ymdOf(new Date()), p = (App.me && App.me.profile) || {};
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
    App.me.leaves = (r.leaves || []).map(normLeave); state.leaves = App.me.leaves; saveMeCache();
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
    <div class="menu-item static">${ic('pin', 20)}<div><b>${esc(cfg.officeName || 'สำนักงาน')}</b><small>ลงเวลาได้ในรัศมี ${cfg.radius || 100} ม. · เข้า ${esc(cfg.workStart || '')} (สายได้ถึง ${esc(cfg.lateCutoff || '09:00')}) · เลิก ${esc(cfg.workEnd || '')} น.</small></div></div>
    ${standalone ? '' : `<button class="menu-item" data-act="install">${ic('download', 20)}<div><b>ติดตั้งแอปลงหน้าจอโฮม</b><small>${ios ? 'iPhone: กดปุ่มแชร์ แล้วเลือก "เพิ่มไปยังหน้าจอโฮม"' : 'เปิดใช้งานได้เร็วเหมือนแอปทั่วไป'}</small></div></button>`}
    <button class="menu-item" data-act="theme">${ic(dark ? 'sun' : 'moon', 20)}<div><b>${dark ? 'โหมดสว่าง' : 'โหมดมืด'}</b><small>สลับธีมของแอป</small></div></button>
    <button class="menu-item danger" data-act="logout">${ic('logout', 20)}<div><b>ออกจากระบบ</b><small>ต้องใช้เลขบัตรประชาชนเข้าสู่ระบบใหม่</small></div></button>
  </section>
  <div class="foot-brand"><span class="brand-logo lg" data-logo-slot="full"></span></div>
  <p class="muted center small-note">ข้อมูลทั้งหมดซิงค์กับระบบบริหารงานบุคคล${isDemo() ? ' · โหมดทดลอง' : ''}</p>`;
}

/* ------------------------------------------------------------ ADMIN: day */
async function loadAdminDay(){
  const date = App.admin.date || ymdOf(new Date());
  try{
    const r = await api('adminDay', { date });
    r.records = (r.records || []).map(normRec); r.leaves = (r.leaves || []).map(normLeave);
    App.admin.day = r; App.admin.date = r.date; App.session.config = r.config; if(App.tab === 'aToday') renderTab();
  }catch(e){ toast(e.message); }
}
/* ---- department filter (สำนักงานฯ / สถานีฯ …) ---- */
const LS_DEPT = 'att_admin_dept';
const deptOf = s => String((s && s.department) || '').trim() || 'ไม่ระบุกลุ่ม';
function deptList(staff){
  const m = {}; (staff || []).forEach(s => { const d = deptOf(s); m[d] = (m[d] || 0) + 1; });
  return Object.keys(m).sort((a, b) => m[b] - m[a]).map(d => ({ name: d, n: m[d] }));
}
function currentDept(staff){
  let d = App.admin.dept;
  if(d == null){ try{ d = localStorage.getItem(LS_DEPT); }catch(e){} }
  if(d == null) d = ((App.session && App.session.config) || {}).activeDept || 'all';
  if(d !== 'all' && staff && !staff.some(s => deptOf(s) === d)) d = 'all';
  return d;
}
function inDept(staff){ const d = currentDept(staff); return d === 'all' ? staff : staff.filter(s => deptOf(s) === d); }
function deptLabel(staff){ const d = currentDept(staff); return d === 'all' ? 'ทุกกลุ่มงาน' : d; }
function deptBar(staff){
  const list = deptList(staff); if(list.length < 2) return '';
  const cur = currentDept(staff);
  return `<div class="dept-bar" role="tablist">${[{ name:'all', n: staff.length }].concat(list).map(d =>
    `<button class="dept${d.name === cur ? ' on' : ''}" data-act="dept" data-d="${esc(d.name)}">${ic(d.name === 'all' ? 'me' : d.name.includes('สถานี') ? 'target' : 'home', 16)}${esc(d.name === 'all' ? 'ทั้งหมด' : d.name)} <b>${d.n}</b></button>`).join('')}</div>`;
}
function adminRows(data){
  const cfg = data.config || {};
  return inDept(data.staff).map(s => {
    const recs = data.records.filter(r => String(r.employeeId) === String(s.id));
    return { s, recs, di: dayInfo(data.date, recs, data.leaves.filter(l => String(l.employeeId) === String(s.id)), cfg) };
  });
}
const DAY_GROUPS = [
  ['all','ทั้งหมด', () => true],
  ['ok','ตรงเวลา', d => (d.inT || d.outT) && !d.flags.length],
  ['late','สาย', d => d.flags.includes('late')],
  ['verylate','สายเกินเวลา', d => d.flags.includes('verylate')],
  ['early','ออกก่อน', d => d.flags.includes('early')],
  ['forgot','ลืมลงเวลา', d => d.flags.includes('noout') || d.flags.includes('noin')],
  ['leave','ลา', d => d.kind === 'leave'],
  ['none','ไม่ได้ลงเวลา', d => d.kind === 'pending' || d.flags.includes('miss')],
  ['notes','มีหมายเหตุ', d => d.notes.length || (d.inRec && d.inRec.note) || (d.outRec && d.outRec.note)]
];
function viewAdminToday(){
  const A = App.admin, date = A.date || ymdOf(new Date());
  const head = `${isDemo() ? '<div class="demo-bar">โหมดทดลอง · ข้อมูลตัวอย่าง</div>' : ''}<header class="page-head admin-head">${brandRow()}<div><small>ผู้ดูแลระบบ</small><h1>สรุปรายวัน</h1></div>
    <div class="month-nav"><button class="icon-btn" data-act="aday-prev">${ic('chevL', 20)}</button><b>${thDate(date)}</b><button class="icon-btn" data-act="aday-next" ${date >= ymdOf(new Date()) ? 'disabled' : ''}>${ic('chevR', 20)}</button></div></header>`;
  if(!A.day || A.day.date !== date) return head + '<div class="card loading-card"><i class="spin"></i> กำลังโหลด…</div>';
  const rows = adminRows(A.day);
  const cnt = f => rows.filter(r => f(r.di)).length;
  const g = k => DAY_GROUPS.find(x => x[0] === k)[2];
  const f = DAY_GROUPS.find(x => x[0] === A.filter) || DAY_GROUPS[0], q = A.q.trim();
  const shown = rows.filter(r => f[2](r.di) && (!q || (r.s.name + r.s.code + r.s.department).includes(q)))
    .sort((a, b) => (a.di.inT || '99') < (b.di.inT || '99') ? -1 : 1);
  return head + deptBar(A.day.staff) + `
  <section class="card"><div class="stat-row six">
    <div class="stat s-blue"><b>${cnt(d => d.inT || d.outT)}<small>/${rows.length}</small></b><small>มาทำงาน</small></div>
    <div class="stat s-green"><b>${cnt(g('ok'))}</b><small>ตรงเวลา</small></div>
    <div class="stat s-amber"><b>${cnt(g('late'))}</b><small>สาย ≤ ${esc(A.day.config.lateCutoff || '09:00')}</small></div>
    <div class="stat s-red"><b>${cnt(g('verylate'))}</b><small>สายเกินเวลา</small></div>
    <div class="stat s-orange"><b>${cnt(g('early')) + cnt(g('forgot'))}</b><small>ออกก่อน/ลืมลงเวลา</small></div>
    <div class="stat s-violet"><b>${cnt(g('leave'))}</b><small>ลา</small></div>
  </div></section>
  <div class="row-2 tools"><div class="search">${ic('search', 18)}<input id="aSearch" placeholder="ค้นหาชื่อ รหัส" value="${esc(A.q)}"></div><button class="btn-ghost" data-act="pdf-day">${ic('download', 18)} PDF</button><button class="btn-ghost" data-act="export-day">Excel</button></div>
  <div class="chips">${DAY_GROUPS.map(x => `<button class="chip${x[0] === f[0] ? ' on' : ''}" data-act="afilter" data-f="${x[0]}">${x[1]} <b>${cnt(x[2])}</b></button>`).join('')}</div>
  <section class="card staff-list">${shown.map(({ s, di }) => `<button class="staff k-${di.kind}" data-act="staff-day" data-id="${esc(s.id)}">
      ${avatar(s, 40)}<span class="st-body"><b>${esc(s.name)}</b><small>${esc(di.label || '-')}${(di.notes.length || (di.inRec && di.inRec.note) || (di.outRec && di.outRec.note)) ? ` · ${ic('note', 11)} มีหมายเหตุ` : ''}</small></span>
      <span class="st-side">${di.inT || di.outT ? `<span class="st-t">${di.inT || '--:--'}<i>→</i>${di.outT || '--:--'}</span>` : `<span class="st-l">${di.kind === 'leave' ? 'ลา' : di.kind === 'off' ? 'วันหยุด' : '—'}</span>`}</span></button>`).join('') || '<div class="empty">ไม่มีรายการ</div>'}</section>`;
}

/* ------------------------------------------------------------ ADMIN: month */
async function loadAdminMonth(){
  const m = App.admin.month || ymdOf(new Date()).slice(0, 7);
  try{
    const r = await api('adminMonth', { month: m });
    r.records = (r.records || []).map(normRec); r.leaves = (r.leaves || []).map(normLeave);
    App.admin.monthData = r; App.admin.month = r.month; if(App.tab === 'aMonth') renderTab();
  }catch(e){ toast(e.message); }
}
function monthRows(D){
  return inDept(D.staff).map(s => {
    const recs = D.records.filter(r => String(r.employeeId) === String(s.id)), lv = D.leaves.filter(l => String(l.employeeId) === String(s.id));
    return { s, recs, lv, st: monthStats(D.month, recs, lv, D.config || {}) };
  });
}
function viewAdminMonth(){
  const cur = ymdOf(new Date()).slice(0, 7), m = App.admin.month || cur, D = App.admin.monthData;
  const head = `<header class="page-head admin-head">${brandRow()}<div><small>ผู้ดูแลระบบ</small><h1>สรุปรายเดือน</h1></div>
    <div class="month-nav"><button class="icon-btn" data-act="amon-prev">${ic('chevL', 20)}</button><b>${thMonth(m)}</b><button class="icon-btn" data-act="amon-next" ${m >= cur ? 'disabled' : ''}>${ic('chevR', 20)}</button></div></header>`;
  if(!D || D.month !== m) return head + '<div class="card loading-card"><i class="spin"></i> กำลังโหลด…</div>';
  const rows = monthRows(D);
  const sum = k => rows.reduce((a, r) => a + r.st[k], 0);
  const tot = { present: sum('present'), workDays: sum('workDays'), late: sum('late'), lateMin: sum('lateMin'), verylate: sum('verylate'), early: sum('early'), forgot: sum('forgot'), miss: sum('miss'), leave: sum('leave') };
  const sort = App.admin.msort || 'name';
  const sorted = rows.slice().sort((a, b) => sort === 'late' ? b.st.late - a.st.late || b.st.lateMin - a.st.lateMin : sort === 'issue' ? (b.st.verylate + b.st.early + b.st.forgot + b.st.miss) - (a.st.verylate + a.st.early + a.st.forgot + a.st.miss) : 0);
  const b = (n, cls, t) => n ? `<span class="mb ${cls}" title="${t}">${t} ${n}</span>` : '';
  return head + deptBar(D.staff) + `
  <section class="card">${statGrid(tot)}</section>
  <div class="row-2 export-row"><button class="btn-primary" data-act="pdf-month">${ic('download', 18)} รายงาน PDF สำหรับผู้บริหาร</button><button class="btn-ghost" data-act="export-month">Excel</button></div>
  <div class="seg mini3 sort-seg">${[['name','ตามรายชื่อ'],['late','สายมากสุด'],['issue','ปัญหามากสุด']].map(([k, n]) => `<label class="seg-opt"><input type="radio" name="msort" value="${k}" ${k === sort ? 'checked' : ''}><span>${n}</span></label>`).join('')}</div>
  <section class="card month-cards">${sorted.map(({ s, st }) => `<button class="mc" data-act="staff-month" data-id="${esc(s.id)}">
      ${avatar(s, 38)}<span class="mc-body"><b>${esc(s.name)}</b>
      <span class="mc-badges"><span class="mb mb-blue">มา ${st.present}/${st.workDays}</span>${b(st.late, 'mb-amber', 'สาย')}${b(st.verylate, 'mb-red', 'เกินเวลา')}${b(st.early, 'mb-orange', 'ออกก่อน')}${b(st.forgot, 'mb-gray', 'ลืม')}${b(st.miss, 'mb-gray', 'ไม่ลงเวลา')}${b(st.leave, 'mb-violet', 'ลา')}</span>
      ${st.lateMin ? `<small>สายรวม ${lateText(st.lateMin)}</small>` : ''}</span>${ic('chevR', 16)}</button>`).join('')}
  </section>`;
}
function staffMonthSheet(id){
  const D = App.admin.monthData, r = monthRows(D).find(x => String(x.s.id) === String(id)); if(!r) return;
  const days = r.st.days.filter(d => !['future','before'].includes(d.kind)).reverse();
  openSheet(`<div class="day-detail">
    <div class="dd-who">${avatar(r.s, 48)}<div><b>${esc(r.s.name)}</b><small>${esc(r.s.position || '')} · ${thMonth(D.month)}</small></div></div>
    ${statGrid(r.st)}
    <div class="day-list compact">${days.map(di => dayRowHtml(di, false)).join('')}</div>
    <button class="btn-ghost btn-block" data-close-sheet>ปิด</button></div>`);
}
function csvDownload(name, lines){
  const csv = '﻿' + lines.map(r => r.map(v => `"${String(v ?? '').replace(/"/g, '""')}"`).join(',')).join('\r\n');
  const a = document.createElement('a');
  a.href = URL.createObjectURL(new Blob([csv], { type: 'text/csv;charset=utf-8' }));
  a.download = name; document.body.appendChild(a); a.click(); a.remove();
  toast('ดาวน์โหลดแล้ว — เปิดด้วย Excel ได้เลย');
}
const noteText = di => [di.inRec && di.inRec.note, di.outRec && di.outRec.note].concat(di.notes.map(n => (n.claimTime ? n.claimTime + ' ' : '') + n.note)).filter(Boolean).join(' | ');
function exportDay(){
  const D = App.admin.day; if(!D) return;
  const lines = [[`สรุปการลงเวลา ${thDate(D.date, { full:true })} · ${deptLabel(D.staff)}`], ['รหัส','ชื่อ-นามสกุล','ตำแหน่ง','เข้างาน','ออกงาน','สาย (นาที)','ออกก่อน (นาที)','สถานะ','หมายเหตุ','ระยะห่างสูงสุด (ม.)']];
  adminRows(D).forEach(({ s, recs, di }) => lines.push([s.code, s.name, s.position, di.inT || di.inClaim, di.outT || di.outClaim, di.late || '', di.early || '', di.label, noteText(di),
    Math.max(0, ...recs.filter(r => r.distance !== '').map(r => +r.distance || 0))]));
  csvDownload(`ลงเวลา-${D.date}.csv`, lines);
}
function exportMonth(){
  const D = App.admin.monthData; if(!D) return;
  const rows = monthRows(D);
  const lines = [[`สรุปการลงเวลา ${thMonth(D.month)} · ${deptLabel(D.staff)}`], ['รหัส','ชื่อ-นามสกุล','ตำแหน่ง','วันทำการ','วันมาทำงาน','มาสาย (ครั้ง)','สายรวม (นาที)','สายเกินเวลา (ครั้ง)','ออกก่อนเวลา (ครั้ง)','ลืมลงเวลา (ครั้ง)','ไม่ได้ลงเวลา (วัน)','วันลา']];
  rows.forEach(({ s, st }) => lines.push([s.code, s.name, s.position, st.workDays, st.present, st.late, st.lateMin, st.verylate, st.early, st.forgot, st.miss, st.leave]));
  lines.push([]); lines.push(['รายละเอียดรายวัน']); lines.push(['วันที่','รหัส','ชื่อ-นามสกุล','เข้างาน','ออกงาน','สาย (นาที)','ออกก่อน (นาที)','สถานะ','หมายเหตุ']);
  rows.forEach(({ s, st }) => st.days.filter(d => !['future','before','off'].includes(d.kind)).forEach(di =>
    lines.push([di.date, s.code, s.name, di.inT || di.inClaim, di.outT || di.outClaim, di.late || '', di.early || '', di.label, noteText(di)])));
  csvDownload(`ลงเวลา-${D.month}.csv`, lines);
}

/* ------------------------------------------------------------ ADMIN: executive PDF reports */
const REPORT_CSS = `
@page{ size:A4 portrait; margin:12mm 12mm 14mm; }
@page landscape{ size:A4 landscape; margin:10mm 12mm 12mm; }
*{ box-sizing:border-box; -webkit-print-color-adjust:exact; print-color-adjust:exact; }
html,body{ margin:0; background:#E9EEF6; }
body{ font-family:'Sarabun',sans-serif; color:#0F172A; font-size:13px; line-height:1.45; }
.toolbar{ position:sticky; top:0; z-index:5; display:flex; gap:8px; justify-content:center; align-items:center; padding:10px; background:#0B1B47; color:#fff; font-size:14px; }
.toolbar button{ font:inherit; font-weight:700; border:none; border-radius:10px; padding:9px 18px; cursor:pointer; background:#fff; color:#0B1B47; }
.toolbar button.pri{ background:linear-gradient(135deg,#1E3A8A,#2563EB 60%,#38BDF8); color:#fff; }
.toolbar span{ opacity:.8; font-size:12.5px; }
.sheet{ width:210mm; min-height:297mm; margin:14px auto; padding:12mm; background:#fff; box-shadow:0 10px 40px -20px rgba(0,0,0,.4); }
.sheet.land{ width:297mm; min-height:210mm; page:landscape; }
.rh{ display:flex; align-items:center; gap:14px; padding-bottom:10px; border-bottom:2.5px solid #1E3A8A; position:relative; }
.rh img{ width:66px; height:76px; object-fit:contain; }
.rh .t{ flex:1; }
.rh .org{ font-size:13px; color:#475569; font-weight:600; }
.rh h1{ margin:2px 0 2px; font-size:21px; color:#0B1B47; line-height:1.25; }
.rh .sub{ font-size:14px; color:#1E3A8A; font-weight:600; }
.rh .meta{ text-align:right; font-size:11.5px; color:#64748B; line-height:1.6; }
.rh .meta b{ display:inline-block; padding:2px 10px; border-radius:99px; background:#E8F0FF; color:#1D4ED8; font-size:12px; }
.rh::after{ content:""; position:absolute; left:0; bottom:-6px; width:120px; height:2.5px; background:#38BDF8; }
h2{ margin:16px 0 8px; font-size:15px; color:#0B1B47; display:flex; align-items:center; gap:8px; }
h2::before{ content:""; width:5px; height:16px; border-radius:3px; background:linear-gradient(#1E3A8A,#38BDF8); }
.kpis{ display:grid; grid-template-columns:repeat(var(--n,6),1fr); gap:8px; margin-top:14px; }
.kpi{ border:1px solid #E2E8F0; border-radius:12px; padding:9px 10px 8px; position:relative; overflow:hidden; }
.kpi::before{ content:""; position:absolute; left:0; top:0; bottom:0; width:4px; background:var(--c,#2563EB); }
.kpi small{ display:block; color:#64748B; font-size:11.5px; font-weight:600; }
.kpi b{ display:block; font-size:24px; line-height:1.15; color:var(--c,#1E3A8A); }
.kpi b i{ font-style:normal; font-size:13px; color:#94A3B8; font-weight:600; }
.kpi em{ display:block; font-style:normal; font-size:11px; color:#94A3B8; }
.dist{ display:flex; height:16px; border-radius:99px; overflow:hidden; background:#F1F5F9; margin-top:6px; }
.dist span{ height:100%; }
.legend{ display:flex; flex-wrap:wrap; gap:4px 14px; margin-top:7px; font-size:11.5px; color:#475569; }
.legend i{ display:inline-block; width:9px; height:9px; border-radius:3px; margin-right:5px; vertical-align:0; }
table{ width:100%; border-collapse:collapse; table-layout:fixed; }
thead th{ background:#0B1B47; color:#fff; font-weight:600; font-size:11.5px; padding:6px 6px; text-align:left; }
thead th:first-child{ border-radius:8px 0 0 0; } thead th:last-child{ border-radius:0 8px 0 0; }
tbody td{ padding:5px 6px; border-bottom:1px solid #EDF1F7; font-size:12px; vertical-align:top; word-wrap:break-word; }
tbody tr:nth-child(even) td{ background:#F8FAFD; }
tbody tr{ break-inside:avoid; }
td.c, th.c{ text-align:center; } td.r, th.r{ text-align:right; }
td.mono{ font-variant-numeric:tabular-nums; font-weight:600; }
.chip{ display:inline-block; padding:0 8px; border-radius:99px; font-size:11px; font-weight:700; white-space:nowrap; }
.k-ok{ background:#DCFCE7; color:#047857; } .k-late{ background:#FEF3C7; color:#B45309; } .k-verylate,.k-miss{ background:#FEE2E2; color:#B91C1C; }
.k-early{ background:#FFEDD5; color:#C2410C; } .k-noout,.k-noin{ background:#FEF3C7; color:#92400E; } .k-leave{ background:#EDE9FE; color:#6D28D9; }
.k-off,.k-pending,.k-before{ background:#F1F5F9; color:#64748B; }
.note{ color:#475569; font-size:11px; }
.zero{ color:#CBD5E1; }
.cols{ display:grid; grid-template-columns:1fr 1fr; gap:14px; }
.box{ border:1px solid #E2E8F0; border-radius:12px; padding:8px 12px; }
.box ol{ margin:0; padding-left:18px; } .box li{ padding:3px 0; font-size:12.5px; } .box li span{ float:right; font-weight:700; color:#B91C1C; }
.box .empty{ color:#94A3B8; font-size:12px; padding:6px 0; }
.chart{ display:flex; align-items:flex-end; gap:3px; height:110px; padding:6px 4px 0; border-bottom:1.5px solid #CBD5E1; }
.chart .d{ flex:1; display:flex; flex-direction:column; justify-content:flex-end; align-items:center; height:100%; min-width:0; }
.chart .bar{ width:72%; border-radius:4px 4px 0 0; background:#93C5FD; position:relative; }
.chart .bar .lt{ position:absolute; left:0; right:0; bottom:0; background:#F59E0B; border-radius:0; }
.chart .v{ font-size:9.5px; color:#475569; font-weight:700; }
.xl{ display:flex; gap:3px; padding:3px 4px 0; } .xl span{ flex:1; text-align:center; font-size:9.5px; color:#64748B; min-width:0; }
.rate{ display:flex; align-items:center; gap:6px; } .rate .rb{ flex:1; height:6px; border-radius:6px; background:#E2E8F0; overflow:hidden; } .rate .rb i{ display:block; height:100%; background:#22C55E; }
.rate .rb i.mid{ background:#F59E0B; } .rate .rb i.low{ background:#EF4444; }
.sign{ display:grid; grid-template-columns:repeat(3,1fr); gap:18px; margin-top:18px; break-inside:avoid; }
.sign div{ text-align:center; font-size:12.5px; color:#334155; }
.sign .ln{ margin:26px auto 4px; width:80%; border-bottom:1px dotted #64748B; }
.foot{ margin-top:16px; padding-top:8px; border-top:1px solid #E2E8F0; display:flex; justify-content:space-between; font-size:10.5px; color:#94A3B8; }
@media print{ html,body{ background:#fff; } .toolbar{ display:none; } .sheet{ margin:0; padding:0; box-shadow:none; width:auto; min-height:0; } }
@media screen and (max-width:820px){ .sheet{ width:auto; margin:8px; padding:14px; zoom:.55; } }
`;
const REPORT_COLORS = { ok:'#22C55E', late:'#F59E0B', verylate:'#EF4444', early:'#F97316', forgot:'#FBBF24', leave:'#8B5CF6', none:'#94A3B8' };
function reportLogo(){ const l = cachedLogo(); return l && l.data ? l.data : new URL('logo.png', location.href).href; }
function thNow(){ const d = new Date(); return `${thDate(ymdOf(d), { full:true })} เวลา ${pad2(d.getHours())}:${pad2(d.getMinutes())} น.`; }
function reportHead(title, sub, staff){
  return `<header class="rh"><img src="${reportLogo()}" alt="">
    <div class="t"><div class="org">มูลนิธิการศึกษาทางไกลผ่านดาวเทียม ในพระบรมราชูปถัมภ์</div><h1>${esc(title)}</h1><div class="sub">${sub}</div></div>
    <div class="meta"><b>${esc(deptLabel(staff))}</b><br>พิมพ์เมื่อ ${thNow()}<br>ระบบลงเวลาทำงาน (GPS)</div></header>`;
}
function reportSign(){
  return `<div class="sign">${['ผู้จัดทำรายงาน','ผู้ตรวจสอบ','ผู้บังคับบัญชา'].map(t => `<div><div class="ln"></div>(...........................................)<br>${t}<br>วันที่ ....... / ....... / .......</div>`).join('')}</div>`;
}
const kpi = (label, val, c, sub) => `<div class="kpi" style="--c:${c}"><small>${label}</small><b>${val}</b>${sub ? `<em>${sub}</em>` : ''}</div>`;
const pct = (a, b) => b ? Math.round(a * 1000 / b) / 10 : 0;
const chip = di => `<span class="chip k-${di.kind}">${esc(di.kind === 'before' ? '-' : di.label || (di.kind === 'off' ? 'วันหยุด' : '-'))}</span>`;
function distBar(parts){
  const total = parts.reduce((a, p) => a + p.n, 0) || 1;
  return `<div class="dist">${parts.filter(p => p.n).map(p => `<span style="width:${p.n * 100 / total}%;background:${p.c}"></span>`).join('')}</div>
    <div class="legend">${parts.map(p => `<span><i style="background:${p.c}"></i>${p.label} ${p.n} (${pct(p.n, total)}%)</span>`).join('')}</div>`;
}

function dayReportHtml(){
  const D = App.admin.day, cfg = D.config || {}, rows = adminRows(D).sort((a, b) => String(a.s.code).localeCompare(String(b.s.code), 'th', { numeric:true }));
  const n = f => rows.filter(r => f(r.di)).length;
  const came = n(d => d.inT || d.outT), leave = n(d => d.kind === 'leave'), off = n(d => d.kind === 'off');
  const ok = n(d => (d.inT || d.outT) && !d.flags.length), late = n(d => d.flags.includes('late')), very = n(d => d.flags.includes('verylate'));
  const early = n(d => d.flags.includes('early')), forgot = n(d => d.flags.includes('noout') || d.flags.includes('noin')), none = n(d => d.kind === 'pending' || d.flags.includes('miss'));
  const expected = rows.length - leave - off;
  const watch = rows.filter(r => ['verylate','early','noout','noin','miss'].some(f => r.di.flags.includes(f)));
  return `<div class="sheet">
    ${reportHead('รายงานสรุปการลงเวลาปฏิบัติงานประจำวัน', thDate(D.date, { weekday:true, full:true }), D.staff)}
    <div class="kpis" style="--n:6">
      ${kpi('บุคลากรทั้งหมด', `${rows.length}<i> คน</i>`, '#1E3A8A')}
      ${kpi('มาปฏิบัติงาน', `${came}<i> คน</i>`, '#2563EB', `${pct(came, expected)}% ของผู้ที่ต้องมา`)}
      ${kpi('ตรงเวลา', ok, '#16A34A')}
      ${kpi(`มาสาย (≤ ${esc(cfg.lateCutoff || '09:00')})`, late, '#D97706')}
      ${kpi('สายเกินเวลา', very, '#DC2626')}
      ${kpi('ลา', leave, '#7C3AED', none ? `ไม่ได้ลงเวลา ${none} คน` : '')}
    </div>
    <h2>สัดส่วนการลงเวลา</h2>
    ${distBar([{ label:'ตรงเวลา', n: ok, c: REPORT_COLORS.ok }, { label:'สาย', n: late, c: REPORT_COLORS.late }, { label:'สายเกินเวลา', n: very, c: REPORT_COLORS.verylate },
      { label:'ลา', n: leave, c: REPORT_COLORS.leave }, { label:'ไม่ได้ลงเวลา', n: none, c: REPORT_COLORS.none }])}
    <div class="legend" style="margin-top:4px">เกณฑ์: เข้างาน ${esc(cfg.workStart || '08:30')} น. · สายได้ไม่เกิน ${esc(cfg.lateCutoff || '09:00')} น. · เลิกงาน ${esc(cfg.workEnd || '16:30')} น. · ออกก่อนเวลา ${early} คน · ลืมลงเวลา ${forgot} คน</div>
    ${watch.length ? `<h2>รายการที่ควรติดตาม (${watch.length})</h2>
    <table><colgroup><col style="width:5%"><col style="width:26%"><col style="width:10%"><col style="width:10%"><col style="width:22%"><col></colgroup>
      <thead><tr><th class="c">#</th><th>ชื่อ-นามสกุล</th><th class="c">เข้า</th><th class="c">ออก</th><th>สถานะ</th><th>เหตุผลที่แจ้ง</th></tr></thead>
      <tbody>${watch.map((r, i) => `<tr><td class="c">${i + 1}</td><td>${esc(r.s.name)}</td><td class="c mono">${r.di.inT || (r.di.inClaim ? r.di.inClaim + '*' : '-')}</td><td class="c mono">${r.di.outT || (r.di.outClaim ? r.di.outClaim + '*' : '-')}</td><td>${chip(r.di)}</td><td class="note">${esc(noteText(r.di)) || '<span class="zero">ยังไม่แจ้งเหตุผล</span>'}</td></tr>`).join('')}</tbody></table>` : ''}
    <h2>รายละเอียดรายบุคคล</h2>
    <table><colgroup><col style="width:5%"><col style="width:8%"><col style="width:23%"><col style="width:19%"><col style="width:8%"><col style="width:8%"><col style="width:9%"><col></colgroup>
      <thead><tr><th class="c">#</th><th>รหัส</th><th>ชื่อ-นามสกุล</th><th>ตำแหน่ง</th><th class="c">เข้า</th><th class="c">ออก</th><th class="c">ชม.ทำงาน</th><th>สถานะ / หมายเหตุ</th></tr></thead>
      <tbody>${rows.map((r, i) => `<tr><td class="c">${i + 1}</td><td>${esc(r.s.code || '-')}</td><td>${esc(r.s.name)}</td><td class="note">${esc(r.s.position || '')}</td>
        <td class="c mono">${r.di.inT || (r.di.inClaim ? r.di.inClaim + '*' : '-')}</td><td class="c mono">${r.di.outT || (r.di.outClaim ? r.di.outClaim + '*' : '-')}</td>
        <td class="c mono">${r.di.worked != null ? `${Math.floor(r.di.worked / 60)}:${pad2(r.di.worked % 60)}` : '-'}</td><td>${chip(r.di)}${noteText(r.di) ? `<div class="note">${esc(noteText(r.di))}</div>` : ''}</td></tr>`).join('')}</tbody></table>
    <div class="legend" style="margin-top:6px">* เวลาที่พนักงานแจ้งภายหลัง (ลืมลงเวลา)</div>
    ${reportSign()}
    <div class="foot"><span>รายงานจากระบบลงเวลาทำงาน · ข้อมูล ณ ${thNow()}</span><span>${esc(deptLabel(D.staff))}</span></div>
  </div>`;
}

function monthReportHtml(){
  const D = App.admin.monthData, cfg = D.config || {};
  const rows = monthRows(D).sort((a, b) => String(a.s.code).localeCompare(String(b.s.code), 'th', { numeric:true }));
  const sum = k => rows.reduce((a, r) => a + r.st[k], 0);
  const T = { present: sum('present'), workDays: sum('workDays'), late: sum('late'), lateMin: sum('lateMin'), verylate: sum('verylate'), early: sum('early'), forgot: sum('forgot'), miss: sum('miss'), leave: sum('leave') };
  const rate = pct(T.present, T.workDays);
  // daily trend (working days only)
  const [y, m] = D.month.split('-').map(Number), last = new Date(y, m, 0).getDate(), today = ymdOf(new Date()), days = [];
  for(let d = 1; d <= last; d++){
    const ds = `${D.month}-${pad2(d)}`; if(ds > today) break;
    const infos = rows.map(r => r.st.days.find(x => x.date === ds)).filter(Boolean);
    if(!infos.length || infos.every(x => ['off','before','pending'].includes(x.kind))) continue;
    if(ds === today && !infos.some(x => x.inT || x.outT)) continue;
    days.push({ d, came: infos.filter(x => x.inT || x.outT).length, late: infos.filter(x => x.flags.includes('late') || x.flags.includes('verylate')).length });
  }
  const maxC = Math.max(1, ...days.map(x => x.came));
  const issues = r => r.st.verylate + r.st.early + r.st.forgot + r.st.miss;
  const topIssue = rows.filter(r => issues(r)).sort((a, b) => issues(b) - issues(a)).slice(0, 5);
  const topLate = rows.filter(r => r.st.late).sort((a, b) => b.st.late - a.st.late || b.st.lateMin - a.st.lateMin).slice(0, 5);
  const z = v => v ? v : '<span class="zero">0</span>';
  return `<div class="sheet land">
    ${reportHead('รายงานสรุปการลงเวลาปฏิบัติงานประจำเดือน', `ประจำเดือน${thMonth(D.month)}${D.month === today.slice(0, 7) ? ` (ข้อมูลถึงวันที่ ${thDate(today)})` : ''}`, D.staff)}
    <div class="kpis" style="--n:8">
      ${kpi('บุคลากร', `${rows.length}<i> คน</i>`, '#1E3A8A', `${days.length} วันทำการ`)}
      ${kpi('อัตรามาปฏิบัติงาน', `${rate}<i>%</i>`, rate >= 95 ? '#16A34A' : rate >= 85 ? '#D97706' : '#DC2626', `${T.present} / ${T.workDays} คน-วัน`)}
      ${kpi('มาสาย', `${T.late}<i> ครั้ง</i>`, '#D97706', T.lateMin ? `รวม ${lateText(T.lateMin)}` : '')}
      ${kpi('สายเกินเวลา', `${T.verylate}<i> ครั้ง</i>`, '#DC2626', `หลัง ${esc(cfg.lateCutoff || '09:00')} น.`)}
      ${kpi('ออกก่อนเวลา', `${T.early}<i> ครั้ง</i>`, '#EA580C')}
      ${kpi('ลืมลงเวลา', `${T.forgot}<i> ครั้ง</i>`, '#CA8A04')}
      ${kpi('ไม่ได้ลงเวลา', `${T.miss}<i> วัน</i>`, '#64748B')}
      ${kpi('ลา', `${T.leave}<i> วัน</i>`, '#7C3AED')}
    </div>
    <div class="cols" style="grid-template-columns:1.35fr 1fr 1fr; margin-top:4px">
      <div><h2>จำนวนผู้มาปฏิบัติงานรายวัน</h2>
        <div class="chart">${days.map(x => `<div class="d"><span class="v">${x.came}</span><div class="bar" style="height:${x.came * 100 / maxC}%"><div class="lt" style="height:${x.came ? x.late * 100 / x.came : 0}%"></div></div></div>`).join('')}</div>
        <div class="xl">${days.map(x => `<span>${x.d}</span>`).join('')}</div>
        <div class="legend"><span><i style="background:#93C5FD"></i>มาปฏิบัติงาน</span><span><i style="background:#F59E0B"></i>ในจำนวนนี้มาสาย</span></div></div>
      <div><h2>มาสายมากที่สุด</h2><div class="box">${topLate.length ? `<ol>${topLate.map(r => `<li>${esc(r.s.name)}<span>${r.st.late} ครั้ง</span></li>`).join('')}</ol>` : '<div class="empty">ไม่มีผู้มาสาย</div>'}</div></div>
      <div><h2>ควรติดตาม</h2><div class="box">${topIssue.length ? `<ol>${topIssue.map(r => `<li>${esc(r.s.name)}<span>${issues(r)} รายการ</span></li>`).join('')}</ol>` : '<div class="empty">ไม่มีรายการที่ต้องติดตาม</div>'}</div><div class="legend">สายเกินเวลา + ออกก่อน + ลืมลงเวลา + ไม่ได้ลงเวลา</div></div>
    </div>
    <h2>สรุปรายบุคคล</h2>
    <table><colgroup><col style="width:3%"><col style="width:5%"><col style="width:16%"><col style="width:14%"><col style="width:6%"><col style="width:6%"><col style="width:5%"><col style="width:8%"><col style="width:6%"><col style="width:6%"><col style="width:5%"><col style="width:6%"><col style="width:4.5%"><col></colgroup>
      <thead><tr><th class="c">#</th><th>รหัส</th><th>ชื่อ-นามสกุล</th><th>ตำแหน่ง</th><th class="c">วันทำการ</th><th class="c">มาทำงาน</th><th class="c">สาย</th><th class="c">สายรวม</th><th class="c">เกินเวลา</th><th class="c">ออกก่อน</th><th class="c">ลืม</th><th class="c">ไม่ลงเวลา</th><th class="c">ลา</th><th>อัตรามาทำงาน</th></tr></thead>
      <tbody>${rows.map((r, i) => { const rr = pct(r.st.present, r.st.workDays); return `<tr><td class="c">${i + 1}</td><td>${esc(r.s.code || '-')}</td><td>${esc(r.s.name)}</td><td class="note">${esc(r.s.position || '')}</td>
        <td class="c">${r.st.workDays}</td><td class="c mono">${r.st.present}</td><td class="c">${z(r.st.late)}</td><td class="c note">${r.st.lateMin ? lateText(r.st.lateMin) : '<span class="zero">-</span>'}</td>
        <td class="c">${z(r.st.verylate)}</td><td class="c">${z(r.st.early)}</td><td class="c">${z(r.st.forgot)}</td><td class="c">${z(r.st.miss)}</td>
        <td class="c">${z(r.st.leave)}</td>
        <td><div class="rate"><span class="rb"><i class="${rr >= 95 ? '' : rr >= 85 ? 'mid' : 'low'}" style="width:${Math.min(100, rr)}%"></i></span><b style="font-size:11.5px;min-width:38px;text-align:right">${rr}%</b></div></td></tr>`; }).join('')}</tbody></table>
    <div class="legend" style="margin-top:6px">วันทำการไม่นับเสาร์-อาทิตย์ วันหยุดราชการ และวันลา · อัตรามา = วันมาทำงาน ÷ วันทำการ · เกณฑ์ เข้า ${esc(cfg.workStart || '08:30')} / สายได้ถึง ${esc(cfg.lateCutoff || '09:00')} / เลิก ${esc(cfg.workEnd || '16:30')} น.</div>
    ${reportSign()}
    <div class="foot"><span>รายงานจากระบบลงเวลาทำงาน · ข้อมูล ณ ${thNow()}</span><span>${esc(deptLabel(D.staff))}</span></div>
  </div>`;
}
function openReport(kind){
  const D = kind === 'day' ? App.admin.day : App.admin.monthData;
  if(!D) return toast('ยังโหลดข้อมูลไม่เสร็จ');
  const title = kind === 'day' ? `รายงานลงเวลา ${D.date}` : `รายงานลงเวลา ${D.month}`;
  const html = `<!DOCTYPE html><html lang="th"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>${esc(title)} · ${esc(deptLabel(D.staff))}</title>
    <link href="https://fonts.googleapis.com/css2?family=Sarabun:wght@400;500;600;700&display=swap" rel="stylesheet"><style>${REPORT_CSS}</style></head><body>
    <div class="toolbar"><button class="pri" onclick="window.print()">พิมพ์ / บันทึกเป็น PDF</button><button onclick="window.close()">ปิด</button><span>เลือกเครื่องพิมพ์ "บันทึกเป็น PDF" · ${kind === 'day' ? 'แนวตั้ง' : 'แนวนอน'} A4</span></div>
    ${kind === 'day' ? dayReportHtml() : monthReportHtml()}
    <script>(document.fonts && document.fonts.ready ? document.fonts.ready : Promise.resolve()).then(function(){ setTimeout(function(){ if(!/iphone|ipad|android/i.test(navigator.userAgent)) window.print(); }, 400); });<\/script>
    </body></html>`;
  const url = URL.createObjectURL(new Blob([html], { type: 'text/html;charset=utf-8' }));
  const w = window.open(url, '_blank');
  if(!w) location.href = url;
}

/* ------------------------------------------------------------ ADMIN: settings */
function viewAdminSettings(){
  const c = (App.session && App.session.config) || {}, logo = cachedLogo();
  return `<header class="page-head admin-head">${brandRow()}<div><small>ผู้ดูแลระบบ</small><h1>ตั้งค่าการลงเวลา</h1></div></header>
  <section class="card form">
    <h2>${ic('image', 18)} โลโก้มูลนิธิ</h2>
    <div class="logo-edit"><span class="logo-prev"><img src="${logo && logo.data ? logo.data : 'logo.png'}" alt=""></span>
      <div><label class="btn-ghost sm file-btn">${ic('plus', 15)} เลือกไฟล์รูป<input type="file" id="logoFile" accept="image/*"></label>
      ${logo && logo.data ? `<button type="button" class="link danger" data-act="logo-remove">ลบโลโก้</button>` : ''}
      <small class="muted">ตอนนี้ใช้โลโก้มาตรฐานของมูลนิธิที่ติดมากับแอป · อัปโหลดใหม่เมื่ออยากเปลี่ยน (PNG พื้นใส) แอปทุกเครื่องจะเปลี่ยนตาม</small></div></div>
  </section>
  <form id="cfgForm" class="card form">
    <h2>${ic('pin', 18)} จุดลงเวลา (สำนักงาน)</h2>
    <label class="fld"><span>ชื่อสถานที่</span><input id="cf_name" value="${esc(c.officeName || '')}"></label>
    <div class="row-2"><label class="fld"><span>ละติจูด</span><input id="cf_lat" inputmode="decimal" value="${c.lat ?? ''}" placeholder="13.xxxxxx"></label>
      <label class="fld"><span>ลองจิจูด</span><input id="cf_lng" inputmode="decimal" value="${c.lng ?? ''}" placeholder="100.xxxxxx"></label></div>
    <button type="button" class="btn-ghost btn-block" data-act="use-here">${ic('target', 18)} ใช้ตำแหน่งที่ฉันยืนอยู่ตอนนี้</button>
    <label class="fld"><span>รัศมีที่อนุญาตให้ลงเวลา: <b id="cf_rv">${c.radius || 100}</b> เมตร</span><input type="range" id="cf_radius" min="50" max="500" step="10" value="${c.radius || 100}"></label>
    <h2>${ic('history', 18)} เวลาทำงาน</h2>
    <div class="row-3"><label class="fld"><span>เข้างาน</span><input type="time" id="cf_start" value="${esc(c.workStart || '08:30')}"></label>
      <label class="fld"><span>สายได้ไม่เกิน</span><input type="time" id="cf_cut" value="${esc(c.lateCutoff || '09:00')}"></label>
      <label class="fld"><span>เลิกงาน</span><input type="time" id="cf_end" value="${esc(c.workEnd || '16:30')}"></label></div>
    <p class="muted small-note">หลังเวลาเข้างาน = "สาย" · หลังเวลา "สายได้ไม่เกิน" = "สายเกินเวลา" ต้องใส่เหตุผล · ลงเวลาออกก่อนเวลาเลิกงานต้องใส่เหตุผล</p>
    <label class="fld"><span>วันที่เริ่มใช้แอป (ก่อนวันนี้ไม่นับว่า "ไม่ได้ลงเวลา")</span><input type="date" id="cf_since" value="${esc(c.startDate || '')}"></label>
    <label class="fld"><span>กลุ่มงานที่ใช้แอปลงเวลา (ตัวกรองเริ่มต้นของรายงาน และส่งอีเมลเตือนเฉพาะกลุ่มนี้)</span><select id="cf_dept">${deptOptions(c.activeDept)}</select></label>
    <h2>${ic('bell', 18)} การแจ้งเตือนทางอีเมล</h2>
    <label class="fld"><span>อีเมลผู้ดูแลที่รับสรุปทุกวัน 17:30 (คั่นหลายอีเมลด้วย ,)</span><input type="email" id="cf_mail" value="${esc(c.notifyEmail || '')}" placeholder="hr@dltv.ac.th" multiple></label>
    <label class="switch"><input type="checkbox" id="cf_remind" ${c.remindEmployees !== false ? 'checked' : ''}><span></span>ส่งอีเมลเตือนพนักงานที่ลืมลงเวลา (ต้องมีคอลัมน์ email ในแท็บข้อมูลพนักงาน)</label>
    <p class="muted small-note">เปิดใช้ครั้งแรก: ใน Apps Script เลือกฟังก์ชัน installReminders แล้วกด Run 1 ครั้ง</p>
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
function deptOptions(cur){
  const staff = (App.admin.day && App.admin.day.staff) || (App.admin.monthData && App.admin.monthData.staff) || [];
  const names = deptList(staff).map(d => d.name);
  ['สำนักงานฯ','สถานีฯ'].concat(cur ? [cur] : []).forEach(n => { if(!names.includes(n)) names.push(n); });
  return `<option value="">ทุกกลุ่มงาน</option>` + names.map(n => `<option value="${esc(n)}" ${n === cur ? 'selected' : ''}>${esc(n)}</option>`).join('');
}
/* shrink the chosen logo to 256 px so it fits the Apps Script store and loads fast */
function shrinkImage(file){
  return new Promise((resolve, reject) => {
    const img = new Image(), url = URL.createObjectURL(file);
    img.onload = () => {
      const S = 256, k = Math.min(1, S / Math.max(img.width, img.height));
      const w = Math.round(img.width * k), h = Math.round(img.height * k);
      const cv = document.createElement('canvas'); cv.width = w; cv.height = h;
      cv.getContext('2d').drawImage(img, 0, 0, w, h);
      URL.revokeObjectURL(url);
      let out = cv.toDataURL('image/png');
      if(out.length > 110000) out = cv.toDataURL('image/webp', 0.9);
      if(out.length > 110000) out = cv.toDataURL('image/jpeg', 0.85);
      resolve(out);
    };
    img.onerror = () => reject(new Error('เปิดไฟล์รูปไม่ได้'));
    img.src = url;
  });
}
async function uploadLogo(file){
  try{
    const data = await shrinkImage(file);
    const r = await api('adminLogo', { dataUrl: data });
    App.session.config = r.config; saveSession(App.session);
    localStorage.setItem(LS_LOGO, JSON.stringify({ ver: r.config.logoVer, data }));
    renderTab(); toast('บันทึกโลโก้แล้ว — ทุกเครื่องจะเห็นโลโก้ใหม่');
  }catch(e){ toast(e.message); }
}

/* ------------------------------------------------------------ sheet + dialogs */
let sheetTimer = null;
function openSheet(html){
  clearTimeout(sheetTimer);
  $('#sheetBody').innerHTML = html; const s = $('#sheet'); s.hidden = false;
  requestAnimationFrame(() => requestAnimationFrame(() => s.classList.add('open')));
}
function closeSheet(){
  const s = $('#sheet'); if(s.hidden) return;
  s.classList.remove('open');
  clearTimeout(sheetTimer); sheetTimer = setTimeout(() => { s.hidden = true; $('#sheetBody').innerHTML = ''; }, 260);
}
function confirmSheet(title, text, okLabel, onOk, danger){
  openSheet(`<div class="confirm"><h3>${esc(title)}</h3><p class="muted">${esc(text)}</p>
    <div class="row-2"><button class="btn-ghost" data-close-sheet>ยกเลิก</button><button class="btn-primary${danger ? ' danger' : ''}" id="confirmOk">${esc(okLabel)}</button></div></div>`);
  $('#confirmOk').addEventListener('click', () => { closeSheet(); setTimeout(onOk, 280); });
}

/* ------------------------------------------------------------ events */
async function onClick(e){
  const pick = e.target.closest('[data-pick]');
  if(pick){ const ta = pick.closest('form').querySelector('textarea'); ta.value = pick.dataset.pick; $$('[data-pick]', pick.parentElement).forEach(c => c.classList.toggle('on', c === pick)); ta.focus(); return; }
  const close = e.target.closest('[data-close-sheet]'); if(close){ closeSheet(); return; }
  const tab = e.target.closest('[data-tab]'); if(tab){ closeSheet(); goTab(tab.dataset.tab); return; }
  const el = e.target.closest('[data-act]'); if(!el) return;
  const act = el.dataset.act;
  if(act === 'punch') return doPunch(false);
  if(act === 'refresh'){ el.classList.add('spinning'); geoRestart(); await refreshMe(); el.classList.remove('spinning'); return toast('อัปเดตข้อมูลแล้ว'); }
  if(act === 'geo-retry') return geoRestart();
  if(act === 'new-leave'){
    const open = () => { openSheet(leaveFormHtml(el.dataset.type, el.dataset.start)); $('#leaveForm').addEventListener('submit', submitLeaveForm); calcLeaveForm(); };
    if(!$('#sheet').hidden){ closeSheet(); setTimeout(open, 280); } else open();
    return;
  }
  if(act === 'leave-detail') return leaveDetailSheet(el.dataset.id);
  if(act === 'explain'){ const go = () => explainSheet(el.dataset.date, el.dataset.for, el.dataset.flag); if(!$('#sheet').hidden){ closeSheet(); setTimeout(go, 280); } else go(); return; }
  if(act === 'day'){
    const ym = App.histMonth, recs = (App.histCache[ym] || []).filter(r => r.date === el.dataset.date);
    return openSheet(dayDetailSheet(el.dataset.date, recs, (App.me && App.me.leaves) || []));
  }
  if(act === 'cancel-leave') return confirmSheet('ยกเลิกใบลานี้?', 'ใบลาที่ยังรออนุมัติจะถูกลบออกจากระบบ HR', 'ยกเลิกใบลา', async () => {
    try{ const r = await api('cancelLeave', { id: el.dataset.id }); App.me.leaves = (r.leaves || []).map(normLeave); state.leaves = App.me.leaves; saveMeCache(); renderTab(); toast('ยกเลิกใบลาแล้ว'); }catch(ex){ toast(ex.message); }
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
      <a class="btn-ghost btn-block" href="install.html">หน้าดาวน์โหลด + QR สำหรับแชร์ให้เพื่อน</a>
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
  if(act === 'staff-day'){
    const r = adminRows(App.admin.day).find(x => String(x.s.id) === String(el.dataset.id)); if(!r) return;
    return openSheet(dayDetailSheet(App.admin.day.date, r.recs, App.admin.day.leaves.filter(l => String(l.employeeId) === String(r.s.id)), r.s));
  }
  if(act === 'staff-month') return staffMonthSheet(el.dataset.id);
  if(act === 'export-month') return exportMonth();
  if(act === 'export-day') return exportDay();
  if(act === 'pdf-day') return openReport('day');
  if(act === 'pdf-month') return openReport('month');
  if(act === 'dept'){ App.admin.dept = el.dataset.d; try{ localStorage.setItem(LS_DEPT, el.dataset.d); }catch(ex){} return renderTab(); }
  if(act === 'logo-remove') return confirmSheet('ลบโลโก้?', 'แอปจะกลับไปใช้โลโก้มาตรฐานของมูลนิธิ', 'ลบโลโก้', async () => {
    try{ const r = await api('adminLogo', { dataUrl: '' }); App.session.config = r.config; saveSession(App.session); localStorage.removeItem(LS_LOGO); renderTab(); }catch(ex){ toast(ex.message); }
  }, true);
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
  if(e.target.id === 'logoFile' && e.target.files[0]) uploadLogo(e.target.files[0]);
  if(e.target.name === 'msort'){ App.admin.msort = e.target.value; renderTab(); }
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
      radius: +$('#cf_radius').value, workStart: $('#cf_start').value, lateCutoff: $('#cf_cut').value, workEnd: $('#cf_end').value,
      startDate: $('#cf_since').value, activeDept: $('#cf_dept').value, notifyEmail: $('#cf_mail').value.trim(), remindEmployees: $('#cf_remind').checked };
    if(conf.lat && (isNaN(+conf.lat) || Math.abs(+conf.lat) > 90)) return toast('ละติจูดไม่ถูกต้อง');
    if(conf.lng && (isNaN(+conf.lng) || Math.abs(+conf.lng) > 180)) return toast('ลองจิจูดไม่ถูกต้อง');
    if(mins(conf.lateCutoff) < mins(conf.workStart)) return toast('"สายได้ไม่เกิน" ต้องไม่ก่อนเวลาเข้างาน');
    try{ const r = await api('adminConfig', { config: conf }); App.session.config = r.config; saveSession(App.session); App.admin.day = null; App.admin.monthData = null;
      App.admin.dept = conf.activeDept || 'all'; try{ localStorage.setItem(LS_DEPT, App.admin.dept); }catch(ex){} toast('บันทึกการตั้งค่าแล้ว — มีผลกับทุกเครื่องทันที'); }
    catch(ex){ toast(ex.message); }
  }
  if(e.target.id === 'pwForm'){
    e.preventDefault();
    try{ await api('adminPassword', { oldPassword: $('#pw_old').value, newPassword: $('#pw_new').value }); $('#pw_old').value = $('#pw_new').value = ''; toast('เปลี่ยนรหัสผ่านแล้ว'); }
    catch(ex){ toast(ex.message); }
  }
});
