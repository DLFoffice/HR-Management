/* Demo mode: the same actions as attendance/Code.gs, kept in this browser only.
   Lets HR try the app before the Apps Script is deployed. */
const DemoBackend = (() => {
  const KEY = 'att_demo_db_v2';
  const DEMO_ADMIN = 'demo1234';
  const pad = n => String(n).padStart(2, '0');
  const ymd = d => `${d.getFullYear()}-${pad(d.getMonth()+1)}-${pad(d.getDate())}`;
  const hm = d => `${pad(d.getHours())}:${pad(d.getMinutes())}`;
  const uid = () => (crypto.randomUUID ? crypto.randomUUID() : String(Date.now() + Math.random()));
  const STAFF = [
    { id:'d1', code:'3005', idCard:'1111111111111', name:'นายสมชาย ใจดี', position:'นักวิเคราะห์นโยบายและแผน', department:'บริหารทั่วไป', hireDate:'2018-06-01', sickRight:60, vacationRight:10, personalRight:15, carryVacation:4 },
    { id:'d2', code:'2007', idCard:'2222222222222', name:'นางสาวสุดา รักงาน', position:'นักทรัพยากรบุคคล', department:'บริหารทั่วไป', hireDate:'2017-12-01', sickRight:60, vacationRight:10, personalRight:15, carryVacation:6 },
    { id:'d3', code:'3013', idCard:'3333333333333', name:'นายวิทยา สร้างสรรค์', position:'นักวิชาการคอมพิวเตอร์', department:'สารสนเทศ', hireDate:'2017-11-01', sickRight:60, vacationRight:10, personalRight:15 },
    { id:'d4', code:'2021', idCard:'4444444444444', name:'นางมาลี ตั้งใจ', position:'นักวิชาการเงินและบัญชี', department:'บริหารทั่วไป', hireDate:'2012-06-05', sickRight:60, vacationRight:10, personalRight:15 },
    { id:'d5', code:'4006', idCard:'5555555555555', name:'นางสาวณัฐ เรียนดี', position:'นักวิชาการศึกษา', department:'วิชาการ', hireDate:'2018-11-19', sickRight:60, vacationRight:10, personalRight:15 },
    { id:'d6', code:'2032', idCard:'6666666666666', name:'นางสาวสงวน มั่นคง', position:'แม่บ้าน', department:'บริหารทั่วไป', hireDate:'2007-07-16', sickRight:60, vacationRight:10, personalRight:15 }
  ];

  function load(){
    try{ const d = JSON.parse(localStorage.getItem(KEY) || 'null'); if(d && d.v === 2) return d; }catch(e){}
    return seed();
  }
  function save(d){ try{ localStorage.setItem(KEY, JSON.stringify(d)); }catch(e){} }
  function seed(){
    const start = new Date(); start.setDate(start.getDate() - 30);
    const d = { v:2, config:{ officeName:'สำนักงานมูลนิธิ (ทดลอง)', lat:null, lng:null, radius:100, workStart:'08:30', lateCutoff:'09:00', workEnd:'16:30',
      startDate: ymd(start), notifyEmail:'', remindEmployees:true, logoVer:'' }, att:[], leaves:[], tokens:{}, logo:'' };
    // a few weeks of history so every screen has something to show
    const today = new Date();
    for(let back = 24; back >= 1; back--){
      const day = new Date(today.getFullYear(), today.getMonth(), today.getDate() - back);
      if(day.getDay() === 0 || day.getDay() === 6) continue;
      STAFF.forEach((s, i) => {
        if((back + i) % 11 === 0) return; // absent / on leave
        const lateMin = (back * 7 + i * 13) % 9 === 0 ? 5 + (back % 4) * 9 : (back + i) % 13 === 0 ? 48 : 0;
        const inMin = 8 * 60 + (lateMin ? 30 + lateMin : 5 + ((back + i * 3) % 22));
        const outMin = (back + i * 2) % 10 === 0 ? 15 * 60 + 40 : 16 * 60 + 30 + ((back * 5 + i) % 40);
        const t = m => `${pad(Math.floor(m/60))}:${pad(m%60)}`;
        d.att.push({ id:uid(), employeeId:s.id, employeeName:s.name, date:ymd(day), type:'in', time:t(inMin), distance:20 + (i*7+back)%50, late: lateMin ? inMin - 510 : 0 });
        if((back + i) % 9 !== 0) d.att.push({ id:uid(), employeeId:s.id, employeeName:s.name, date:ymd(day), type:'out', time:t(outMin), distance:18 + (i*5+back)%60, late:0,
          note: outMin < 990 && (back % 2) ? 'ไปประชุมนอกสถานที่' : '' });
      });
    }
    const add = (s, type, from, to, days, reason, status) => d.leaves.push({ id:uid(), submitDate:ymd(new Date(today.getFullYear(), today.getMonth(), today.getDate() - 20)), employeeId:s.id, employeeName:s.name, leaveType:type, startDate:from, endDate:to, days, reason, approvalStatus:status });
    const rel = n => ymd(new Date(today.getFullYear(), today.getMonth(), today.getDate() + n));
    add(STAFF[0], 'พ', rel(-15), rel(-14), 2, 'พาครอบครัวไปต่างจังหวัด', 'approved');
    add(STAFF[0], 'ป', rel(-30), rel(-30), 1, 'ไข้หวัด', 'approved');
    add(STAFF[0], 'ก', rel(6), rel(6), 1, 'ติดต่อราชการที่อำเภอ', 'pending');
    add(STAFF[1], 'พ', rel(0), rel(1), 2, 'พักผ่อน', 'approved');
    add(STAFF[3], 'ป', rel(0), rel(0), 1, 'ปวดศีรษะ', 'pending');
    save(d);
    return d;
  }
  const strip = s => { const o = Object.assign({}, s); delete o.idCard; return o; };
  const pub = c => Object.assign({}, c, { serverTime: new Date().toISOString() });
  function dist(lat1, lng1, lat2, lng2){
    const R = 6371000, r = Math.PI/180, dLa = (lat2-lat1)*r, dLo = (lng2-lng1)*r;
    const a = Math.sin(dLa/2)**2 + Math.cos(lat1*r)*Math.cos(lat2*r)*Math.sin(dLo/2)**2;
    return 2*R*Math.atan2(Math.sqrt(a), Math.sqrt(1-a));
  }
  const mins = t => { const m = String(t).match(/(\d+):(\d+)/); return m ? +m[1]*60 + +m[2] : 0; };
  function auth(d, token, role){
    const t = d.tokens[token];
    if(!t || t.role !== role) throw new Error('SESSION_EXPIRED');
    return role === 'emp' ? STAFF.find(s => s.id === t.id) : true;
  }
  const mine = (d, id) => d.leaves.filter(l => l.employeeId === id);

  async function handle(b){
    await new Promise(r => setTimeout(r, 250));
    const d = load();
    const out = (() => {
      switch(b.action){
        case 'login': {
          const id = String(b.idCard || '').replace(/\D/g, '');
          const s = STAFF.find(x => x.idCard === id);
          if(!s) throw new Error('ไม่พบเลขบัตรประชาชนนี้ (โหมดทดลองใช้ 1111111111111)');
          const token = uid(); d.tokens[token] = { role:'emp', id:s.id };
          return { token, profile: strip(s), config: pub(d.config) };
        }
        case 'me': {
          const s = auth(d, b.token, 'emp'), today = ymd(new Date());
          const att = d.att.filter(r => r.employeeId === s.id);
          return { profile: strip(s), config: pub(d.config), today: att.filter(r => r.date === today), recent: att.slice(-120), leaves: mine(d, s.id) };
        }
        case 'punch': {
          const s = auth(d, b.token, 'emp'), c = d.config;
          if(c.lat == null) throw new Error('ผู้ดูแลยังไม่ได้ตั้งพิกัดสำนักงาน');
          const dm = Math.round(dist(b.lat, b.lng, c.lat, c.lng));
          const allow = b.accuracy && b.accuracy <= 60 ? Math.min(b.accuracy, 30) : 0;
          if(dm - allow > c.radius) throw new Error(`อยู่นอกพื้นที่สำนักงาน (ห่าง ${dm.toLocaleString()} ม. · อนุญาต ${c.radius} ม.)`);
          const now = new Date(), today = ymd(now), time = hm(now);
          const todayRecs = d.att.filter(r => r.employeeId === s.id && r.date === today);
          if(b.type === 'in' && todayRecs.some(r => r.type === 'in')) throw new Error('ลงเวลาเข้างานวันนี้ไปแล้ว');
          if(b.type === 'out' && !todayRecs.some(r => r.type === 'in') && !b.force) throw new Error('NO_CHECKIN');
          const note = String(b.note || '').trim();
          if(b.type === 'in' && mins(time) > mins(c.lateCutoff) && !note) throw new Error('NEED_NOTE:late');
          if(b.type === 'out' && mins(time) < mins(c.workEnd) && !note) throw new Error('NEED_NOTE:early');
          const late = b.type === 'in' ? Math.max(0, mins(time) - mins(c.workStart)) : -Math.max(0, mins(c.workEnd) - mins(time));
          const rec = { id:uid(), employeeId:s.id, employeeName:s.name, date:today, type:b.type, time, timestamp:now.toISOString(), lat:b.lat, lng:b.lng, accuracy:Math.round(b.accuracy||0), distance:dm, late, note };
          d.att.push(rec);
          return { record: rec, today: todayRecs.concat([rec]) };
        }
        case 'submitLeave': {
          const s = auth(d, b.token, 'emp');
          if(!b.reason || !String(b.reason).trim()) throw new Error('กรุณากรอกเหตุผลการลา');
          if(mine(d, s.id).some(l => l.approvalStatus !== 'rejected' && !(l.endDate < b.startDate || l.startDate > b.endDate))) throw new Error('มีใบลาในช่วงวันที่นี้อยู่แล้ว');
          const rec = { id:uid(), submitDate:ymd(new Date()), employeeId:s.id, employeeName:s.name, leaveType:b.leaveType, startDate:b.startDate, endDate:b.endDate,
            days:b.days, reason:b.reason, note:(b.half ? (b.half==='am'?'ลาครึ่งวันเช้า':'ลาครึ่งวันบ่าย') + ' · ' : '') + 'ยื่นผ่านแอป', contactPhone:b.contactPhone || '', approvalStatus:'pending' };
          d.leaves.push(rec);
          return { leave: rec, leaves: mine(d, s.id) };
        }
        case 'cancelLeave': {
          const s = auth(d, b.token, 'emp');
          const l = d.leaves.find(x => x.id === b.id && x.employeeId === s.id);
          if(!l || l.approvalStatus !== 'pending') throw new Error('ยกเลิกได้เฉพาะใบลาที่ยังรออนุมัติ');
          d.leaves = d.leaves.filter(x => x !== l);
          return { leaves: mine(d, s.id) };
        }
        case 'explain': {
          const s = auth(d, b.token, 'emp');
          if(!b.note || String(b.note).trim().length < 3) throw new Error('กรุณาใส่เหตุผล');
          const rec = { id:uid(), employeeId:s.id, employeeName:s.name, date:b.date, type:'note', time:'', timestamp:new Date().toISOString(), note:b.note, noteFor:b.noteFor, claimTime:b.claimTime || '' };
          d.att.push(rec); return { record: rec };
        }
        case 'logo': return { logo: d.logo || '' };
        case 'adminLogo': { auth(d, b.token, 'admin'); d.logo = b.dataUrl || ''; d.config.logoVer = d.logo ? String(Date.now()) : ''; return { config: pub(d.config) }; }
        case 'logout': delete d.tokens[b.token]; return { ok:true };
        case 'adminLogin': {
          if(b.password !== DEMO_ADMIN) throw new Error('รหัสผ่านผู้ดูแลไม่ถูกต้อง (โหมดทดลองใช้ demo1234)');
          const token = uid(); d.tokens[token] = { role:'admin' };
          return { token, config: pub(d.config) };
        }
        case 'adminDay': {
          auth(d, b.token, 'admin'); const date = b.date || ymd(new Date());
          return { date, config: pub(d.config), staff: STAFF.map(strip), records: d.att.filter(r => r.date === date),
            leaves: d.leaves.filter(l => l.approvalStatus !== 'rejected' && l.startDate <= date && l.endDate >= date) };
        }
        case 'adminMonth': {
          auth(d, b.token, 'admin'); const m = b.month || ymd(new Date()).slice(0, 7);
          return { month: m, config: pub(d.config), staff: STAFF.map(strip), records: d.att.filter(r => r.date.slice(0, 7) === m),
            leaves: d.leaves.filter(l => l.startDate.slice(0, 7) <= m && l.endDate.slice(0, 7) >= m) };
        }
        case 'adminConfig': {
          auth(d, b.token, 'admin'); const c = b.config || {};
          ['officeName','workStart','workEnd','lateCutoff','startDate','notifyEmail'].forEach(k => { if(c[k] !== undefined) d.config[k] = c[k]; });
          if(c.remindEmployees !== undefined) d.config.remindEmployees = !!c.remindEmployees;
          ['lat','lng','radius'].forEach(k => { if(c[k] !== undefined && c[k] !== '') d.config[k] = Number(c[k]); });
          return { config: pub(d.config) };
        }
        case 'adminPassword': throw new Error('โหมดทดลองเปลี่ยนรหัสผ่านไม่ได้');
        case 'config': return { config: pub(d.config) };
      }
      throw new Error('ไม่รู้จักคำสั่ง ' + b.action);
    })();
    save(d);
    return out;
  }
  /* demo only: put the office ~40 m from wherever the tester is, so check-in works anywhere */
  function placeOfficeNear(lat, lng){
    const d = load();
    if(d.config.lat != null) return false;
    d.config.lat = +(lat + 0.00030).toFixed(6); d.config.lng = +(lng + 0.00015).toFixed(6);
    save(d); return true;
  }
  function reset(){ try{ localStorage.removeItem(KEY); }catch(e){} }
  return { handle, placeOfficeNear, reset };
})();
