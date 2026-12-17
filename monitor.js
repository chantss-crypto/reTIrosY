// The generated file holds only structured data. Escape upstream text before display.
const safe = value => String(value).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;')
const agencyNames = ['FDA','EMA','AIFA']
const feedLinks = {
 FDA:'https://open.fda.gov/apis/drug/drugsfda/',
 EMA:'https://www.ema.europa.eu/en/about-us/about-website/download-website-data-json-data-format',
 AIFA:'https://www.aifa.gov.it/liste-dei-farmaci'
}
function monitor(){
 const all = agencyNames.flatMap(agency=>(feeds[agency]?.rows||[]).map(r=>({...r,agency})))
 const names = [...new Set(all.map(r=>r.name))]
 view.innerHTML=hero('Regulatory intelligence','Agency monitor',
  'Original US approvals, EU marketing authorisations and Italian medicine packs.',
  [names.length+' medicines',all.length+' records','Weekly local collection'])+
  '<div class="cards">'+agencyNames.map(a=>{
   const f=feeds[a]||{}
   const old=!f.success||Date.now()-Date.parse(f.success)>8*86400000
   const health=f.error?'Refresh failed':old?'Refresh overdue':'Collected'
   return card(a+' · '+health,(f.rows||[]).length+(a==='AIFA'?' packs':' medicines'),
    'Last success · '+(f.success?safe(f.success.slice(0,16).replace('T',' '))+' UTC':'None')+
    (f.error?'<br>Last attempt · '+safe(f.attempted.slice(0,16))+' UTC. Showing available records.':''),
    link(feedLinks[a],a+' source'))
  }).join('')+'</div>'+
  '<div class="tools"><h2 id="matches"></h2><div class="group">'+
  '<select id="agency" aria-label="Agency"><option value="">All agencies</option>'+agencyNames.map(a=>'<option>'+a+'</option>').join('')+'</select>'+
  '<input type="search" id="medicine" aria-label="Medicine or identifier" placeholder="Medicine, ingredient or ID">'+
  '<button id="exportFeed">Export JSON ↓</button></div></div>'+
  note('FDA dates reflect original approvals. EMA dates reflect initial authorisation. Italian pack registration alone cannot establish reimbursement, availability or price.')+
  '<div class="tools">'+link(feedLinks.AIFA,'AIFA · Anagrafica Farmaci')+' · Filtered and reformatted under '+link('https://creativecommons.org/licenses/by/4.0/','CC BY 4.0')+'</div><div id="results"></div>'
 function draw(){
  const q=byId('medicine').value.trim().toLowerCase(), agency=byId('agency').value
  const rows=all.filter(r=>(!agency||r.agency===agency)&&[r.name,r.id,r.ingredient].join(' ').toLowerCase().includes(q))
  byId('matches').textContent=rows.length+' records'
  byId('results').innerHTML=rows.length?table(['Agency','Medicine','Identifier','Initial date','Record'],rows.map(r=>[
   r.agency,'<b>'+safe(r.name)+'</b><p>'+safe(r.ingredient)+'</p>',safe(r.id),
   r.date?date(r.date):'Not supplied','<div style="white-space:normal">'+safe(r.status)+
   (r.pack?'<p>'+safe(r.pack)+'</p><details><summary>Supply conditions</summary><p>'+safe(r.supply)+'</p></details>':'')+'</div>'
  ])):'<article>No matching records.</article>'
 }
 byId('medicine').oninput=byId('agency').onchange=draw
 byId('exportFeed').onclick=()=>{
  const a=document.createElement('a')
  a.href=URL.createObjectURL(new Blob([JSON.stringify(feeds,null,2)],{type:'application/json'}))
  a.download='reTIrosY-feeds.json';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),1000)
 }
 draw()
}
