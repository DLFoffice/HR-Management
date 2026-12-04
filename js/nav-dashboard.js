/* ===== nav-dashboard.js ===== */
/* label = menu text; group = section heading in the sidebar */
const NAV_ADMIN = [
  {id:'dashboard', label:'ภาพรวม', short:'หน้าแรก', group:''},
  {id:'employees', label:'ข้อมูลพนักงาน', short:'พนักงาน', group:'บุคลากร'},
  {id:'orgchart', label:'โครงสร้างองค์กร', short:'โครงสร้าง', group:'บุคลากร'},
  {id:'leaves', label:'บันทึกวันลา', short:'วันลา', group:'งานประจำวัน'},
  {id:'loans', label:'เงินกู้', short:'เงินกู้', group:'งานประจำวัน'},
  {id:'welfare', label:'สวัสดิการ / ประกันสังคม', short:'สวัสดิการ', group:'งานประจำวัน'},
  {id:'attendance', label:'แอปลงเวลาทำงาน', short:'ลงเวลา', group:'งานประจำวัน', href:'app/'},
  {id:'kpi', label:'ประเมินผล KPI', short:'KPI', group:'พัฒนาบุคลากร'},
  {id:'training', label:'ฝึกอบรม', short:'อบรม', group:'พัฒนาบุคลากร'},
  {id:'reports', label:'รายงาน / PDF', short:'รายงาน', group:'รายงานและระบบ'},
  {id:'payroll', label:'เงินสะสม / เงินเดือน', short:'เงินเดือน', group:'รายงานและระบบ', href:'payroll.html'},
  {id:'settings', label:'ตั้งค่าระบบ', short:'ตั้งค่า', group:'รายงานและระบบ'}
];
const NAV_SELF = [
  {id:'myhome', label:'หน้าแรกของฉัน', short:'หน้าแรก', group:''},
  {id:'myleaves', label:'วันลาของฉัน', short:'วันลา', group:'คำขอของฉัน'},
  {id:'myloans', label:'เงินกู้ของฉัน', short:'เงินกู้', group:'คำขอของฉัน'},
  {id:'mywelfare', label:'สวัสดิการของฉัน', short:'สวัสดิการ', group:'คำขอของฉัน'},
  {id:'attendance', label:'แอปลงเวลาทำงาน', short:'ลงเวลา', group:'คำขอของฉัน', href:'app/'},
  {id:'mykpi', label:'ผลประเมิน KPI', short:'KPI', group:'ผลงานและการพัฒนา'},
  {id:'mytraining', label:'ประวัติการอบรม', short:'อบรม', group:'ผลงานและการพัฒนา'}
];
function currentNav(){ return isAdminUser() ? NAV_ADMIN : NAV_SELF; }

function navPendingCount(id){
  if(!isAdminUser()) return 0;
  const pend = r => (r.approvalStatus||'approved')==='pending';
  if(id==='leaves') return state.leaves.filter(pend).length;
  if(id==='loans') return state.loans.filter(pend).length;
  if(id==='welfare') return state.welfare.filter(pend).length;
  return 0;
}

function renderNav(){
  const nav = document.getElementById('navlist');
  const list = currentNav();
  let lastGroup = null, html = '<div class="nav-indicator"></div>';
  list.forEach(n=>{
    if(n.group !== lastGroup){
      if(n.group) html += `<div class="nav-group"><span>${esc(n.group)}</span></div>`;
      lastGroup = n.group;
    }
    const c = navPendingCount(n.id);
    const inner = `<span class="nav-ic">${navIconSvg(n.id)}${c?`<i class="nav-dot"></i>`:''}</span>
      <span class="nav-text">${esc(n.label)}</span>
      ${n.href ? '<span class="nav-ext" aria-hidden="true">↗</span>' : c ? `<span class="nav-count" title="รออนุมัติ ${c} รายการ">${c}</span>` : ''}`;
    html += n.href
      ? `<a class="nav-item" href="${n.href}" target="_blank" rel="noopener" data-tip="${esc(n.label)}" title="${esc(n.label)} (เปิดแท็บใหม่)">${inner}</a>`
      : `<button class="nav-item${state.currentView===n.id?' active':''}" data-view="${n.id}" data-tip="${esc(n.label)}${c?` · รออนุมัติ ${c}`:''}">${inner}</button>`;
  });
  nav.innerHTML = html;
  nav.querySelectorAll('button[data-view]').forEach(b=>{
    b.addEventListener('click', ()=>{
      if(state.currentView === b.dataset.view){ closeNavDrawer(); return; }
      state.currentView = b.dataset.view;
      nav.querySelectorAll('button[data-view]').forEach(x=>x.classList.toggle('active', x===b));
      moveNavIndicator(false);
      closeNavDrawer();
      renderView();
      window.scrollTo({top:0, behavior: prefersReducedMotion()?'auto':'smooth'});
    });
  });
  moveNavIndicator(true);
  requestAnimationFrame(()=>moveNavIndicator(true));
  renderUserBadge();
}

function renderView(){
  const root = document.getElementById('viewRoot');
  const v = state.currentView;
  const viewChanged = root.dataset.view !== v;
  const scrollY = window.scrollY;
  if(v==='dashboard') root.innerHTML = viewDashboard();
  else if(v==='employees') root.innerHTML = viewEmployees();
  else if(v==='orgchart') root.innerHTML = viewOrgChart();
  else if(v==='leaves') root.innerHTML = viewLeaves();
  else if(v==='loans') root.innerHTML = viewLoans();
  else if(v==='welfare') root.innerHTML = viewWelfare();
  else if(v==='kpi') root.innerHTML = viewKpi();
  else if(v==='training') root.innerHTML = viewTraining();
  else if(v==='reports') root.innerHTML = viewReports();
  else if(v==='settings') root.innerHTML = viewSettings();
  else if(v==='myhome') root.innerHTML = viewMyHome();
  else if(v==='myleaves') root.innerHTML = viewMyLeaves();
  else if(v==='myloans') root.innerHTML = viewMyLoans();
  else if(v==='mywelfare') root.innerHTML = viewMyWelfare();
  else if(v==='mykpi') root.innerHTML = viewMyKpi();
  else if(v==='mytraining') root.innerHTML = viewMyTraining();
  root.dataset.view = v;
  bindViewEvents(v);
  updateTopbar();
  // keep pending badges in the sidebar fresh after approvals / sync
  const nav = document.getElementById('navlist');
  if(nav) nav.querySelectorAll('button[data-view]').forEach(b=>{
    const c = navPendingCount(b.dataset.view);
    let badge = b.querySelector('.nav-count');
    if(c && !badge){ badge = document.createElement('span'); badge.className='nav-count'; b.appendChild(badge); }
    if(badge){ if(c) badge.textContent = c; else badge.remove(); }
    let dot = b.querySelector('.nav-dot');
    if(c && !dot){ dot = document.createElement('i'); dot.className='nav-dot'; b.querySelector('.nav-ic')?.appendChild(dot); }
    if(!c && dot) dot.remove();
  });
  if(viewChanged) playViewEnter(root); else window.scrollTo(0, scrollY);
  if(v==='dashboard'){
    setTimeout(renderDashboardCharts, 0);
    document.querySelectorAll('.stat .value[data-to]').forEach(el=>{
      if(viewChanged) animateValue(el, Number(el.dataset.to||0), Number(el.dataset.dec||0));
      else el.textContent = Number(el.dataset.to||0).toLocaleString('th-TH',{maximumFractionDigits:Number(el.dataset.dec||0), minimumFractionDigits:Number(el.dataset.dec||0)});
    });
  }
}

/* ================= DASHBOARD ================= */
const THAI_MONTHS_SHORT = ['ม.ค.','ก.พ.','มี.ค.','เม.ย.','พ.ค.','มิ.ย.','ก.ค.','ส.ค.','ก.ย.','ต.ค.','พ.ย.','ธ.ค.'];

function leavesActiveOn(dateD){
  return state.leaves.filter(l=>{
    if(!isApproved(l)) return false;
    const s = parseYMD(l.startDate); if(!s) return false;
    const e = parseYMD(l.endDate) || s;
    return dateD >= s && dateD <= e;
  });
}

function monthlyLeaveTrend(fy){
  const buckets = [];
  let cursor = new Date(fy.start.getFullYear(), fy.start.getMonth(), 1);
  for(let i=0;i<12;i++){
    buckets.push({ y:cursor.getFullYear(), m:cursor.getMonth(), total:0 });
    cursor = new Date(cursor.getFullYear(), cursor.getMonth()+1, 1);
  }
  state.leaves.forEach(l=>{
    if(!isApproved(l) || !l.startDate) return;
    const d = localDate(l.startDate);
    if(!d) return;
    const b = buckets.find(x=>x.y===d.getFullYear() && x.m===d.getMonth());
    if(b) b.total += Number(l.days||0);
  });
  return buckets;
}

/* Anyone whose remaining leave balance (right + carry - used, for this fiscal
   year) has run low or gone negative — lets HR follow up before it becomes
   a payroll/policy problem instead of after. */
function leaveBalanceWarnings(){
  const LOW_THRESHOLD = 2;
  const out = [];
  state.employees.forEach(e=>{
    const sum = computeEmployeeSummary(e.id);
    if(!sum) return;
    sum.leaveSummary.forEach(ls=>{
      if(ls.total>0 && ls.remaining<=LOW_THRESHOLD){
        out.push({ emp:e, label:ls.label, remaining:ls.remaining, total:ls.total });
      }
    });
  });
  return out.sort((a,b)=> a.remaining-b.remaining);
}

const PROBATION_DAYS = 120;
function employeesOnProbation(){
  const now = new Date();
  return state.employees.filter(e=>{
    if(!e.hireDate) return false;
    const d = localDate(e.hireDate);
    if(!d) return false;
    const days = (now-d)/(1000*60*60*24);
    return days>=0 && days<=PROBATION_DAYS;
  }).sort((a,b)=> new Date(b.hireDate)-new Date(a.hireDate));
}


/* ---------- dashboard building blocks ---------- */
const HERO_IC = {
  sync:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12a9 9 0 0 1-15.5 6.2M3 12A9 9 0 0 1 18.5 5.8"/><path d="M21 4v5h-5M3 20v-5h5"/></svg>',
  plus:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M12 5v14M5 12h14"/></svg>',
  doc:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"/><path d="M14 3v5h5"/></svg>'
};
const PANEL_IC = {
  bolt:'<path d="M13 2 4 14h7l-1 8 9-12h-7z"/>',
  bell:'<path d="M6 8a6 6 0 1 1 12 0c0 7 3 9 3 9H3s3-2 3-9"/><path d="M10.3 21a1.9 1.9 0 0 0 3.4 0"/>',
  clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
  cake:'<path d="M4 21h16v-7a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2z"/><path d="M4 16c2 1.5 4 1.5 6 0s4-1.5 6 0 3 1 4 0M12 12V8M12 4.5v.01"/>',
  alert:'<path d="M12 3 2 20h20z"/><path d="M12 10v4M12 17v.01"/>',
  flag:'<path d="M5 21V4M5 4h11l-2 4 2 4H5"/>'
};
function panelIc(id){
  const body = PANEL_IC[id] || NAV_ICONS[id] || '';
  return `<span class="h-ic"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round">${body}</svg></span>`;
}
function statIc(id){ return `<div class="stat-ic">${navIconSvg(id).replace('<svg','<svg stroke="currentColor"')}</div>`; }
function quickAppHtml(view, label, tone, then){
  const target = isAdminUser() ? view : ({leaves:'myleaves',loans:'myloans',welfare:'mywelfare'}[view]||view);
  return `<button type="button" class="quick-app" data-goto="${target}"${then?` data-then="${then}"`:''}>
    <span class="qa-ic ${tone}">${navIconSvg(view).replace('<svg','<svg stroke="currentColor"')}</span><span>${label}</span></button>`;
}
function greetingText(){
  const h = new Date().getHours();
  return h < 12 ? 'อรุณสวัสดิ์' : h < 17 ? 'สวัสดีตอนบ่าย' : 'สวัสดีตอนเย็น';
}
/* Decorative illustration: leave calendar + approval check + bar chart */
const HERO_ART = `<svg class="hero-svg" viewBox="0 0 300 170" fill="none" aria-hidden="true">
  <ellipse cx="160" cy="160" rx="130" ry="8" fill="#000" opacity=".18"/>
  <g class="ha-bars">
    <rect x="196" y="78" width="22" height="78" rx="6" fill="#fff" opacity=".28"/>
    <rect x="224" y="56" width="22" height="100" rx="6" fill="#fff" opacity=".38"/>
    <rect x="252" y="30" width="22" height="126" rx="6" fill="url(#hb)"/>
  </g>
  <g class="ha-card">
    <rect x="58" y="34" width="120" height="112" rx="16" fill="#fff"/>
    <rect x="58" y="34" width="120" height="30" rx="16" fill="url(#hc)"/>
    <rect x="58" y="50" width="120" height="14" fill="url(#hc)"/>
    <circle cx="84" cy="34" r="5" fill="#0B1B47"/><circle cx="152" cy="34" r="5" fill="#0B1B47"/>
    <g fill="#DCE6FB">${[0,1,2,3].map(r=>[0,1,2,3].map(c=>`<rect x="${72+c*24}" y="${74+r*17}" width="16" height="11" rx="3"/>`).join('')).join('')}</g>
    <rect x="96" y="91" width="16" height="11" rx="3" fill="#3B82F6"/><rect x="120" y="91" width="16" height="11" rx="3" fill="#3B82F6"/>
    <rect x="144" y="108" width="16" height="11" rx="3" fill="#F5B83D"/>
  </g>
  <g class="ha-check"><circle cx="186" cy="40" r="18" fill="#fff"/><path d="m177 40 6 6 12-12" stroke="#16A34A" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round"/></g>
  <g class="ha-coin"><circle cx="40" cy="112" r="17" fill="#F5B83D"/><circle cx="40" cy="112" r="11" fill="#FCD34D"/><path d="M36 106h6a3 3 0 0 1 0 6h-6v6h6" stroke="#B45309" stroke-width="2.2" stroke-linecap="round"/></g>
  <defs>
    <linearGradient id="hb" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#7DD3FC"/><stop offset="1" stop-color="#22D3EE" stop-opacity=".7"/></linearGradient>
    <linearGradient id="hc" x1="0" y1="0" x2="1" y2="0"><stop stop-color="#2563EB"/><stop offset="1" stop-color="#38BDF8"/></linearGradient>
  </defs>
</svg>`;
function heroBannerHtml(o){
  return `<section class="hero">
    <div class="hero-glow g1"></div><div class="hero-glow g2"></div><div class="hero-dots"></div>
    <div class="hero-text">
      ${o.kicker ? `<div class="hero-kicker">${o.kicker}</div>` : ''}
      <h1>${o.title}</h1>
      ${o.text ? `<p>${o.text}</p>` : ''}
      ${o.actions ? `<div class="hero-actions">${o.actions}</div>` : ''}
    </div>
    <div class="hero-art">${o.art || HERO_ART}</div>
  </section>`;
}

function viewDashboard(){
  const fy = fiscalYearRange();
  const totalEmp = state.employees.length;
  const byDept = {};
  state.employees.forEach(e=>{ byDept[e.department||'ไม่ระบุ'] = (byDept[e.department||'ไม่ระบุ']||0)+1; });

  const leavesFY = state.leaves.filter(l=>l.startDate && inRange(l.startDate, fy.start, fy.end) && isApproved(l));
  const leaveDaysTotal = leavesFY.reduce((s,l)=>s+Number(l.days||0),0);
  const leaveByType = {'ป':0,'พ':0,'ก':0};
  leavesFY.forEach(l=>{ if(leaveByType[l.leaveType]!==undefined) leaveByType[l.leaveType]+=Number(l.days||0); });

  const activeLoans = state.loans.filter(l=>l.status!=='closed' && isApproved(l));
  const loanOutstanding = activeLoans.reduce((s,l)=>{
    const paid = Number(l.paidInstallments||0)*Number(l.installment||0);
    return s + Math.max(Number(l.approvedAmount||0)-paid,0);
  },0);
  const loanByType = {};
  LOAN_TYPES.forEach(t=>{ loanByType[t] = activeLoans.filter(l=>l.loanType===t).length; });
  const loanBreakdownText = LOAN_TYPES.map(t=>`${t.replace('เงินกู้','')} ${loanByType[t]}`).join(' · ');

  const welfareFY = state.welfare.filter(w=>w.submitDate && inRange(w.submitDate, fy.start, fy.end) && isApproved(w));
  const welfareUsed = welfareFY.reduce((s,w)=>s+Number(w.approvedAmount||0),0);
  const welfareByCat = {};
  WELFARE_CATS.forEach(c=>{ welfareByCat[c.label] = 0; });
  welfareFY.forEach(w=>{ if(welfareByCat[w.category]!==undefined) welfareByCat[w.category]+=Number(w.approvedAmount||0); });

  const pendingLeaves = state.leaves.filter(l=>(l.approvalStatus||'approved')==='pending');
  const pendingLoans = state.loans.filter(l=>(l.approvalStatus||'approved')==='pending');
  const pendingWelfare = state.welfare.filter(w=>(w.approvalStatus||'approved')==='pending');
  const pendingTotal = pendingLeaves.length + pendingLoans.length + pendingWelfare.length;

  const now = new Date();
  const in12mo = new Date(); in12mo.setMonth(in12mo.getMonth()+12);
  const upcomingRetire = state.employees.filter(e=>e.retireDate && localDate(e.retireDate) && localDate(e.retireDate)>=now && localDate(e.retireDate)<=in12mo)
    .sort((a,b)=> new Date(a.retireDate)-new Date(b.retireDate));

  const thisMonth = now.getMonth();
  const birthdays = birthdaysInMonth(now.getFullYear(), thisMonth);

  const recentLeaves = [...state.leaves].sort((a,b)=> new Date(b.submitDate||b.startDate)-new Date(a.submitDate||a.startDate)).slice(0,6);

  const kpiYear = String(now.getFullYear()+543);
  const kpiThisYear = state.kpi.filter(k=>String(k.year)===kpiYear);
  const kpiAvg = kpiThisYear.length ? kpiThisYear.reduce((s,k)=>s+safeNum(k.overallScore),0)/kpiThisYear.length : 0;
  const kpiEvaluatedCount = new Set(kpiThisYear.map(k=>k.employeeId)).size;

  const trainingFY = state.training.filter(t=>t.startDate && inRange(t.startDate, fy.start, fy.end));
  const trainingHours = trainingFY.reduce((s,t)=>s+safeNum(t.hours),0);
  const trainingEmpCount = new Set(trainingFY.map(t=>t.employeeId)).size;

  const todayD = parseYMD(todayStr());
  const onLeaveToday = leavesActiveOn(todayD);

  const leaveTrend = monthlyLeaveTrend(fy);
  const balanceWarnings = leaveBalanceWarnings();
  const probationEmps = employeesOnProbation();

  return `
  ${heroBannerHtml({
      kicker: 'ปีงบประมาณ ' + fiscalYearBE(),
      title: 'สวัสดี คุณ' + esc(state.currentUser && state.currentUser.name || 'ผู้ดูแลระบบ'),
      text: `${greetingText()} — พนักงาน ${totalEmp} คน · ลาวันนี้ ${onLeaveToday.length} คน · รออนุมัติ ${pendingTotal} รายการ`,
      actions: `<button class="hero-btn" id="btnSyncTop">${HERO_IC.sync}ซิงค์ข้อมูลล่าสุด</button>
                <button class="hero-btn" data-goto="leaves" data-then="newLeave">${HERO_IC.plus}บันทึกวันลา</button>
                <button class="hero-btn ghost" data-goto="reports">${HERO_IC.doc}รายงาน / PDF</button>`
  })}

  <div class="grid grid-4" style="margin-bottom:16px;">
    <div class="stat tone-blue">${statIc('employees')}<div class="label">พนักงานทั้งหมด</div><div class="value" id="statEmp" data-to="${totalEmp}" data-dec="0">0</div><div class="foot">${Object.entries(byDept).map(([k,v])=>k+' '+v).join(' · ')}</div></div>
    <div class="stat tone-sky">${statIc('leaves')}<div class="label">วันลาที่อนุมัติ (ปีงบนี้)</div><div class="value" id="statLeave" data-to="${leaveDaysTotal}" data-dec="1">0</div><div class="foot">วัน จากทั้งหมด ${leavesFY.length} รายการ</div></div>
    <div class="stat tone-amber">${statIc('loans')}<div class="label">เงินกู้คงค้าง (บาท)</div><div class="value" id="statLoan" data-to="${loanOutstanding}" data-dec="0">0</div><div class="foot">${activeLoans.length} สัญญาที่ยังผ่อนอยู่ ${activeLoans.length?'('+loanBreakdownText+')':''}</div></div>
    <div class="stat tone-rose">${statIc('welfare')}<div class="label">สวัสดิการเบิกใช้ (บาท)</div><div class="value" id="statWelfare" data-to="${welfareUsed}" data-dec="0">0</div><div class="foot">${welfareFY.length} รายการเบิกในปีงบนี้</div></div>
  </div>

  <div class="dash-row">
    <div class="panel quick-panel">
      <h2>${panelIc('bolt')}เมนูลัด</h2>
      <div class="quick-grid">
        ${quickAppHtml('leaves','บันทึกวันลา','g-blue','newLeave')}
        ${quickAppHtml('employees','เพิ่มพนักงาน','g-violet','newEmp')}
        ${quickAppHtml('loans','บันทึกเงินกู้','g-amber','newLoan')}
        ${quickAppHtml('welfare','เบิกสวัสดิการ','g-rose','newWelfare')}
        ${quickAppHtml('reports','รายงาน','g-teal')}
        ${quickAppHtml('orgchart','โครงสร้าง','g-indigo')}
      </div>
    </div>
    <div class="grid grid-3 mini-stats">
      <div class="stat tone-rose">${statIc('leaves')}<div class="label">พนักงานลาวันนี้</div><div class="value" id="statOnLeave" data-to="${onLeaveToday.length}" data-dec="0">0</div><div class="foot">${onLeaveToday.length? 'ดูรายชื่อด้านล่าง' : 'ไม่มีใครลาวันนี้'}</div></div>
      <div class="stat tone-violet">${statIc('kpi')}<div class="label">KPI เฉลี่ย (ปี ${kpiYear})</div><div class="value" id="statKpi" data-to="${kpiAvg}" data-dec="1">0</div><div class="foot">ประเมินแล้ว ${kpiEvaluatedCount} จาก ${totalEmp} คน</div></div>
      <div class="stat tone-teal">${statIc('training')}<div class="label">ชั่วโมงอบรม (ปีงบนี้)</div><div class="value" id="statTraining" data-to="${trainingHours}" data-dec="1">0</div><div class="foot">${trainingFY.length} รายการ · ${trainingEmpCount} คน</div></div>
    </div>
  </div>

  ${pendingTotal>0 ? `
  <div class="panel pending-panel">
    <h2>${panelIc('bell')}รายการรออนุมัติ <span class="h-count">${pendingTotal} รายการ</span></h2>
    <div class="table-wrap"><table class="reg">
      <thead><tr><th>ประเภท</th><th>พนักงาน</th><th>รายละเอียด</th><th class="num">วันที่ยื่น</th><th>จัดการ</th></tr></thead>
      <tbody>
        ${pendingLeaves.map(l=>`<tr class="row-clickable" data-pending-leave="${l.id}"><td><span class="tag tag-navy">วันลา</span></td><td>${esc(l.employeeName)}</td><td>${LEAVE_TYPES[l.leaveType]||''} ${l.days} วัน</td><td class="num">${buddhistDate(l.submitDate)}</td><td style="white-space:nowrap;">${approvalActionsHtml('leaves', l)}</td></tr>`).join('')}
        ${pendingLoans.map(l=>`<tr class="row-clickable" data-pending-loan="${l.id}"><td><span class="tag tag-navy">เงินกู้</span></td><td>${esc(l.employeeName)}</td><td>${esc(l.loanType)} ${money(l.approvedAmount)} บาท</td><td class="num">${buddhistDate(l.submitDate)}</td><td style="white-space:nowrap;">${approvalActionsHtml('loans', l)}</td></tr>`).join('')}
        ${pendingWelfare.map(w=>`<tr class="row-clickable" data-pending-welf="${w.id}"><td><span class="tag tag-navy">สวัสดิการ</span></td><td>${esc(w.employeeName)}</td><td>${esc(w.category)} ${money(w.approvedAmount)} บาท</td><td class="num">${buddhistDate(w.submitDate)}</td><td style="white-space:nowrap;">${approvalActionsHtml('welfare', w)}</td></tr>`).join('')}
      </tbody>
    </table></div>
    ${!isAdminUser() ? '<div class="muted" style="font-size:12.5px; margin-top:10px;">เข้าสู่โหมดแอดมินเพื่ออนุมัติ/ไม่อนุมัติรายการเหล่านี้</div>' : ''}
  </div>` : ''}

  <div class="grid grid-2" style="align-items:start;">
    <div class="panel">
      <h2>${panelIc('leaves')}วันลาแยกตามประเภท (ปีงบประมาณนี้)</h2>
      <div style="position:relative; height:220px;">
        <canvas id="chartLeaveType" role="img" aria-label="กราฟแท่งแสดงจำนวนวันลาแยกตามประเภท">ลาป่วย ${leaveByType['ป']} วัน, ลาพักผ่อน ${leaveByType['พ']} วัน, ลากิจ ${leaveByType['ก']} วัน</canvas>
      </div>
    </div>
    <div class="panel">
      <h2>${panelIc('employees')}พนักงานแยกตามกลุ่มงาน</h2>
      <div style="position:relative; height:220px;">
        <canvas id="chartDept" role="img" aria-label="กราฟแท่งแสดงจำนวนพนักงานแยกตามกลุ่มงาน">${Object.entries(byDept).map(([k,v])=>k+' '+v+' คน').join(', ')}</canvas>
      </div>
    </div>
  </div>

  <div class="grid grid-2" style="align-items:start;">
    <div class="panel">
      <h2>${panelIc('kpi')}แนวโน้มวันลารายเดือน (ปีงบประมาณนี้)</h2>
      <div style="position:relative; height:220px;">
        <canvas id="chartLeaveTrend" role="img" aria-label="กราฟเส้นแสดงแนวโน้มวันลารายเดือน">${leaveTrend.map(b=>THAI_MONTHS_SHORT[b.m]+' '+b.total+' วัน').join(', ')}</canvas>
      </div>
    </div>
    <div class="panel">
      <h2>${panelIc('welfare')}สวัสดิการแยกตามหมวด (ปีงบนี้)</h2>
      <div style="position:relative; height:220px;">
        <canvas id="chartWelfareCat" role="img" aria-label="กราฟแท่งแสดงยอดเบิกสวัสดิการแยกตามหมวด">${Object.entries(welfareByCat).map(([k,v])=>k+' '+money(v)+' บาท').join(', ')}</canvas>
      </div>
    </div>
  </div>

  <div class="grid grid-3" style="align-items:start;">
    <div class="panel">
      <h2>${panelIc('clock')}ใกล้เกษียณอายุ (12 เดือนข้างหน้า)</h2>
      ${upcomingRetire.length? upcomingRetire.map(e=>`
        <div class="list-row"><span class="who">${avatarHtml(e,26)}<span>${esc(e.name)}</span></span><span class="muted">${buddhistDate(e.retireDate)}</span></div>`).join('') : '<div class="empty-note">ไม่มีพนักงานใกล้เกษียณ</div>'}
    </div>
    <div class="panel">
      <h2>${panelIc('cake')}วันเกิดเดือน${THAI_MONTHS_FULL[thisMonth]} <span class="h-count">${birthdays.length} คน</span></h2>
      ${birthdays.length? `<div class="bday-list">${birthdays.map(b=>`
        <div class="bday-row row-clickable ${b.isToday?'is-today':''} ${b.isPast&&!b.isToday?'is-past':''}" data-bday-emp="${b.emp.id}">
          <div class="bday-date"><b>${b.day}</b><small>${THAI_MONTHS_SHORT[b.month]}</small></div>
          <div class="bday-info"><div class="bday-name">${esc(b.emp.name)}</div><div class="bday-sub">${esc(b.emp.position||'')}</div></div>
          ${b.isToday ? '<span class="bday-tag">วันนี้ 🎂</span>' : `<span class="muted" style="font-size:12px; white-space:nowrap;">ครบ ${b.turning} ปี</span>`}
        </div>`).join('')}</div>` : '<div class="empty-note">ไม่มีพนักงานเกิดเดือนนี้</div>'}
    </div>
    <div class="panel">
      <h2>${panelIc('leaves')}รายการลาล่าสุด</h2>
      ${recentLeaves.length? recentLeaves.map(l=>`
        <div class="list-row row-clickable" data-recent-leave="${l.id}"><span class="who">${avatarHtml(employeeById(l.employeeId),26)}<span>${esc(l.employeeName)}</span></span>${leaveTypeTag(l.leaveType)}</div>`).join('') : '<div class="empty-note">ยังไม่มีรายการลา</div>'}
    </div>
  </div>

  <div class="grid grid-3" style="align-items:start;">
    <div class="panel">
      <h2>${panelIc('employees')}พนักงานลาวันนี้ (${onLeaveToday.length})</h2>
      ${onLeaveToday.length? onLeaveToday.map(l=>`
        <div class="list-row row-clickable" data-recent-leave="${l.id}"><span class="who">${avatarHtml(employeeById(l.employeeId),26)}<span>${esc(l.employeeName)}</span></span>${leaveTypeTag(l.leaveType)}</div>`).join('') : '<div class="empty-note">ไม่มีใครลาวันนี้</div>'}
    </div>
    <div class="panel">
      <h2>${panelIc('alert')}วันลาใกล้หมด/เกินสิทธิ์</h2>
      ${balanceWarnings.length? balanceWarnings.slice(0,8).map(b=>`
        <div class="list-row"><span class="who">${avatarHtml(b.emp,26)}<span>${esc(b.emp.name)} <span class="muted">· ${esc(b.label)}</span></span></span>
          <span class="tag ${b.remaining<0?'tag-red':'tag-amber'}">${b.remaining<0? 'เกิน '+Math.abs(b.remaining)+' วัน' : 'เหลือ '+b.remaining+' วัน'}</span>
        </div>`).join('') : '<div class="empty-note">ไม่มีใครใกล้หมดสิทธิ์วันลา</div>'}
    </div>
    <div class="panel">
      <h2>${panelIc('employees')}บรรจุใหม่ / ทดลองงาน (≤${PROBATION_DAYS} วัน)</h2>
      ${probationEmps.length? probationEmps.map(e=>`
        <div class="list-row"><span class="who">${avatarHtml(e,26)}<span>${esc(e.name)}</span></span><span class="muted">${buddhistDate(e.hireDate)}</span>
        </div>`).join('') : '<div class="empty-note">ไม่มีพนักงานอยู่ระหว่างทดลองงาน</div>'}
    </div>
  </div>
  `;
}

function renderDashboardCharts(){
  if(typeof Chart==='undefined') return; // CDN unavailable — keep the rest of the dashboard working
  applyChartTheme();
  const cp = chartPalette();
  const gridOpt = { grid:{ color:cp.line, drawTicks:false }, border:{ display:false }, ticks:{ padding:8 } };
  const fy = fiscalYearRange();
  const leavesFY = state.leaves.filter(l=>l.startDate && inRange(l.startDate, fy.start, fy.end) && isApproved(l));
  const leaveByType = {'ป':0,'พ':0,'ก':0};
  leavesFY.forEach(l=>{ if(leaveByType[l.leaveType]!==undefined) leaveByType[l.leaveType]+=Number(l.days||0); });

  const c1 = document.getElementById('chartLeaveType');
  if(c1){
    if(charts.leaveType) charts.leaveType.destroy();
    charts.leaveType = new Chart(c1, {
      type:'bar',
      data:{ labels:['ลาป่วย','ลาพักผ่อน','ลากิจ'], datasets:[{ label:'วันลา', data:[leaveByType['ป'],leaveByType['พ'],leaveByType['ก']], backgroundColor:[cp.rose, cp.accent, cp.marigold], borderRadius:8, borderSkipped:false, maxBarThickness:52 }] },
      options:{ responsive:true, maintainAspectRatio:false, plugins:{legend:{display:false}}, scales:{ x:{ grid:{display:false}, border:{display:false} }, y:{...gridOpt, beginAtZero:true, ticks:{precision:0, padding:8}} } }
    });
  }
  const byDept = {};
  state.employees.forEach(e=>{ byDept[e.department||'ไม่ระบุ'] = (byDept[e.department||'ไม่ระบุ']||0)+1; });
  const c2 = document.getElementById('chartDept');
  if(c2){
    if(charts.dept) charts.dept.destroy();
    charts.dept = new Chart(c2, {
      type:'bar',
      data:{ labels:Object.keys(byDept), datasets:[{ label:'จำนวนพนักงาน', data:Object.values(byDept), backgroundColor:cp.accent, borderRadius:8, borderSkipped:false, maxBarThickness:30 }] },
      options:{ indexAxis:'y', responsive:true, maintainAspectRatio:false, plugins:{legend:{display:false}}, scales:{ y:{ grid:{display:false}, border:{display:false} }, x:{...gridOpt, beginAtZero:true, ticks:{precision:0, padding:8}} } }
    });
  }

  const trend = monthlyLeaveTrend(fy);
  const c3 = document.getElementById('chartLeaveTrend');
  if(c3){
    if(charts.leaveTrend) charts.leaveTrend.destroy();
    charts.leaveTrend = new Chart(c3, {
      type:'line',
      data:{ labels:trend.map(b=>THAI_MONTHS_SHORT[b.m]), datasets:[{ label:'วันลา', data:trend.map(b=>b.total), borderColor:cp.accent, backgroundColor:(ctx)=>{ const {chart}=ctx; const a=chart.chartArea; if(!a) return cp.accentSoft; const g=chart.ctx.createLinearGradient(0,a.top,0,a.bottom); g.addColorStop(0, cp.accent+'55'); g.addColorStop(1, cp.accent+'00'); return g; }, fill:true, tension:.4, pointRadius:0, pointHoverRadius:5, pointBackgroundColor:cp.accent, borderWidth:2.5 }] },
      options:{ responsive:true, maintainAspectRatio:false, plugins:{legend:{display:false}}, scales:{ x:{ grid:{display:false}, border:{display:false} }, y:{...gridOpt, beginAtZero:true, ticks:{precision:0, padding:8}} } }
    });
  }

  const welfareFY = state.welfare.filter(w=>w.submitDate && inRange(w.submitDate, fy.start, fy.end) && isApproved(w));
  const welfareByCat = {};
  WELFARE_CATS.forEach(c=>{ welfareByCat[c.label] = 0; });
  welfareFY.forEach(w=>{ if(welfareByCat[w.category]!==undefined) welfareByCat[w.category]+=Number(w.approvedAmount||0); });
  const c4 = document.getElementById('chartWelfareCat');
  if(c4){
    if(charts.welfareCat) charts.welfareCat.destroy();
    charts.welfareCat = new Chart(c4, {
      type:'bar',
      data:{ labels:Object.keys(welfareByCat), datasets:[{ label:'บาท', data:Object.values(welfareByCat), backgroundColor:cp.marigold, borderRadius:8, borderSkipped:false, maxBarThickness:26 }] },
      options:{ indexAxis:'y', responsive:true, maintainAspectRatio:false, plugins:{legend:{display:false}}, scales:{ y:{ grid:{display:false}, border:{display:false} }, x:{...gridOpt, beginAtZero:true, ticks:{precision:0, padding:8}} } }
    });
  }
}

