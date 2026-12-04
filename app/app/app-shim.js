/* Minimal globals so the HR system's shared helpers (utils.js, holidays.js,
   leave-balance.js) run inside the mobile app unchanged. */
var state = { leaves: [], employees: [], settings: {}, currentView: '' };
const LEAVE_TYPES = { 'ป':'ลาป่วย', 'พ':'ลาพักผ่อน', 'ก':'ลากิจ' };
const THAI_MONTHS_FULL = ['มกราคม','กุมภาพันธ์','มีนาคม','เมษายน','พฤษภาคม','มิถุนายน','กรกฎาคม','สิงหาคม','กันยายน','ตุลาคม','พฤศจิกายน','ธันวาคม'];
const THAI_MONTHS_SHORT = ['ม.ค.','ก.พ.','มี.ค.','เม.ย.','พ.ค.','มิ.ย.','ก.ค.','ส.ค.','ก.ย.','ต.ค.','พ.ย.','ธ.ค.'];
const THAI_DAYS = ['อาทิตย์','จันทร์','อังคาร','พุธ','พฤหัสบดี','ศุกร์','เสาร์'];
const THAI_DAYS_SHORT = ['อา','จ','อ','พ','พฤ','ศ','ส'];
function isApproved(r){ return (r.approvalStatus || 'approved') === 'approved'; }
function parseYMD(s){
  const m = String(s || '').match(/(\d{4})\D(\d{1,2})\D(\d{1,2})/);
  return m ? new Date(+m[1], +m[2] - 1, +m[3]) : null;
}
function renderView(){ if(typeof App !== 'undefined' && App.render) App.render(); }
/* holidays.js fetches from "the" Apps Script — point it at the attendance one */
function gasReady(){ return typeof attGasUrl === 'function' && !!attGasUrl(); }
async function gasGet(action){
  const url = attGasUrl() + (attGasUrl().includes('?') ? '&' : '?') + 'action=' + action;
  const r = await fetch(url);
  return r.json();
}
