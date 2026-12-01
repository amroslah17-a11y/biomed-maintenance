/* SPDX-License-Identifier: MIT */
const key = 'biomed-maintenance-v1';
const message = document.querySelector('#message');
let items = [];
try { const stored = JSON.parse(localStorage.getItem(key) || '[]'); if (!Array.isArray(stored)) throw Error(); items = stored.map(Biomed.validate); if(new Set(items.map(i=>i.id)).size!==items.length) throw Error(); }
catch { message.textContent = 'Saved data could not be read. No stored data has been overwritten.'; }
function save(next) { try { localStorage.setItem(key, JSON.stringify(next)); items = next; render(); return true; } catch { message.textContent = 'Could not save. Browser storage may be unavailable or full.'; return false; } }
function today() { const d = new Date(); return `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`; }
function render() {
 const date = today(), q = document.querySelector('#search').value.toLowerCase();
 document.querySelector('#summary').textContent = `${items.length} assets · ${items.filter(i=>Biomed.urgency(i,date)==='overdue').length} overdue · ${items.filter(i=>i.status==='out-of-service').length} out of service`;
 const body = document.querySelector('#rows'); body.replaceChildren();
 items.filter(i=>[i.id,i.name,i.location].some(v=>v.toLowerCase().includes(q))).sort((a,b)=>a.due.localeCompare(b.due)).forEach(item=>{
  const row = document.createElement('tr'), state = Biomed.urgency(item,date);
  [item.id,item.name,item.location,item.due,state.replaceAll('-',' ')].forEach(value=>{const td=document.createElement('td');td.textContent=value;row.append(td);}); row.className=state;
  const td=document.createElement('td'), remove=document.createElement('button'); remove.textContent='Remove'; remove.className='secondary'; remove.setAttribute('aria-label',`Remove ${item.id}`); remove.onclick=()=>{if(confirm(`Remove asset ${item.id}?`)) save(items.filter(i=>i.id!==item.id));}; td.append(remove);row.append(td);body.append(row);
 });
}
document.querySelector('#equipment').onsubmit = e => {e.preventDefault();try{const item=Biomed.validate(Object.fromEntries(new FormData(e.target)));if(items.some(i=>i.id===item.id))throw Error('Asset ID already exists.');if(save([...items,item])){e.target.reset();message.textContent='Asset saved.';}}catch(err){message.textContent=err.message;}};
document.querySelector('#search').oninput=render;
document.querySelector('#demo').onclick=()=>{const samples=[{id:'DEMO-001',name:'Patient monitor (fictional)',location:'Training lab',due:today(),status:'active'},{id:'DEMO-002',name:'Infusion pump (fictional)',location:'Workshop',due:today(),status:'out-of-service'}];save([...items,...samples.filter(s=>!items.some(i=>i.id===s.id))]);};
document.querySelector('#export').onclick=()=>{const url=URL.createObjectURL(new Blob([Biomed.csv(items)],{type:'text/csv;charset=utf-8'}));const a=document.createElement('a');a.href=url;a.download='equipment.csv';a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);};
render();
