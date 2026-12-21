// Each record describes one policy event. Version links apply within one jurisdiction.
const ta1162='https://www.nice.org.uk/guidance/ta1162/resources/nusinersen-and-risdiplam-for-treating-spinal-muscular-atrophy-pdf-2973530749515973'
const policyUpdates=[
 ['Spinraza','Italy','Registry update','2024-01-02','Post-gene-therapy pathway expanded for documented deterioration after at least 12 months.','AIFA registry','https://www.aifa.gov.it/-/modifica-registri-spinraza-ed-evrysdi','5q SMA','Amends the 2017 pathway'],
 ['Repatha','Italy','Registry update','2024-03-14','Web-based therapeutic plan introduced for covered groups. This changes monitoring and does not establish a new funding date.','AIFA registry','https://www.aifa.gov.it/-/modifiche-monitoraggio-repatha-e-passaggio-a-piano-terapeutico-web-based','Familial hypercholesterolaemia','Monitoring change'],
 ['Spinraza','England','Reimbursement','2026-05-14','Routine commissioning from this date for eligible groups. See the commercial and clinical conditions in TA1162.','NHS England · NICE p. 5',ta1162+'#page=5','5q SMA','Routine commissioning'],
 ['Spinraza','United Kingdom','Assessment','2026-06-04','Conditional option for 5q SMA. Restrictions cover prior gene therapy, concurrent treatment and commercial terms.','NICE TA1162',ta1162+'#page=4','5q SMA','Replaces TA588'],
 ['Mounjaro','Italy','Reimbursement','2025-02-23','Type 2 diabetes under Note 100. This notice does not determine obesity coverage.','AIFA · Note 100','https://www.aifa.gov.it/-/attivazione-prescrizione-informatizzata-tramite-sistema-ts-nuovo-principio-attivo-tirzepatide-nota-100','Type 2 diabetes','Note 100'],
 ['Mounjaro','England','Reimbursement','2025-03-24','Specialist weight management services for people meeting TA1026 criteria with prescriber approval. Primary care has a separate phased rollout.','NHS England · ICBs','https://www.england.nhs.uk/long-read/interim-commissioning-guidance-nice-ta1026-tirzepatide/','Obesity','Specialist services']
]
function policyRecords(){
 const scopes={Keytruda:'Advanced melanoma',Opdivo:'Advanced melanoma',Repatha:'Lipid disorders',Ibrance:'Breast cancer',Spinraza:'5q SMA',Trodelvy:'Breast cancer'}
 const records=events.filter(e=>e.type!=='Approval').map(e=>
  ['Keytruda',markets[source(e.source).market],e.type,e.date||e.published,e.scope,source(e.source).name,source(e.source).url])
 for(const [drug,day,indication,scope,url] of funding)
  records.push([drug,'Italy','Reimbursement',day,scope,'AIFA · SSN',url,indication])
 for(const [drug,day,scope,id] of assessments)
  records.push([drug,'United Kingdom','Assessment',day,scope,'NICE TA'+id,'https://www.nice.org.uk/guidance/ta'+id])
 return records.concat(policyUpdates).map(([drug,market,type,day,scope,title,url,indication,revision])=>{
  const payer=market==='Italy'?'Italian SSN':market==='England'?'NHS England':'Assessment only'
  const activeAtPublication=drug==='Spinraza'&&day.startsWith('2026-')
  const state=title==='NICE TA588'?'Superseded':activeAtPublication?'Active at 4 Jun 2026':revision?'Latest documented':'Historical'
  const version=title==='NICE TA588'?{replacedBy:'NICE TA1162',supersededOn:'2026-06-04'}:
    title==='NICE TA1162'?{replaces:'NICE TA588'}:{}
  return {drug,market,type,day,scope,title,url,payer,state,...version,indication:indication||scopes[drug],
    revision:revision||(state==='Superseded'?'Replaced by TA1162':'Original record')}
 }).sort((a,b)=>b.day.localeCompare(a.day))
}
function access(){
 const records=policyRecords()
 const filters={drug:'All medicines',market:'All markets',type:'All evidence',payer:'All pathways',state:'All versions',indication:'All indications'}
 const pick=Object.entries(filters).map(([id,label])=>'<select id="access-'+id+'" aria-label="'+label+'"><option value="">'+label+'</option>'+choices([...new Set(records.map(r=>r[id]))].sort())+'</select>').join('')
 view.innerHTML='<h1>Market access</h1>'+note('Compare dated policy records. Latest documented means the most recent update reviewed for a pathway here. Current eligibility and net prices remain unverified.')+
 '<div class="tools">'+pick+'<button id="clearAccess">Reset</button><button id="exportAccess">Export selection ↓</button></div><div id="decisions"></div>'
 const input=id=>byId('access-'+id)
 const selected=()=>records.filter(r=>Object.keys(filters).every(k=>!input(k).value||input(k).value===r[k]))
 function draw(){
  const rows=selected()
  const count=t=>rows.filter(r=>r.type===t).length
  byId('decisions').innerHTML='<div class="cards">'+card('Payer evidence',count('Reimbursement')+' funding records','Effective dates for specific groups')+card('HTA and guidance',count('Assessment')+' assessments','Decision or publication dates')+card('Monitoring',count('Registry update')+' registry updates','Changes to existing pathways')+'</div><div class="tools"><h2>Decision history</h2><small>'+rows.length+' records</small></div>'+
  (rows.length?table(['Product','Pathway','Date','Indication and conditions','Version','Source'],rows.map(r=>[
   '<a href="#trials/'+r.drug+'">'+r.drug+' →</a>',r.market+'<p>'+r.payer+'</p>',date(r.day)+'<p>'+r.type+'</p>',
   '<b>'+r.indication+'</b><p>'+r.scope+'</p>',r.state+'<p>'+r.revision+'</p>',link(r.url,r.title)])):
   '<article>No matching record. Missing evidence does not mean funding was refused.</article>')
  byId('exportAccess').disabled=!rows.length
 }
 for(const id of Object.keys(filters))input(id).onchange=draw
 const selectedBrand=location.hash.split('/')[1]
 if(records.some(r=>r.drug===selectedBrand))input('drug').value=selectedBrand
 byId('clearAccess').onclick=()=>{
  if(selectedBrand)location.hash='access'
  else access()
 }
 byId('exportAccess').onclick=()=>{
  const a=document.createElement('a')
  a.href=URL.createObjectURL(new Blob([JSON.stringify(selected(),null,2)],{type:'application/json'}))
  a.download='reTIrosY-access.json';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),1000)
 }
 draw()
}
