const directory=feeds.EMA.files[0].directory||[]
const holders=[...new Set(directory.map(x=>x.holder).filter(Boolean))].sort()
const brandsList=issuers.flatMap(c=>c.products).sort()
const stages=['Early 1','1','2','3','4','Other']
function stage(r){
 const s=['EARLY_PHASE1','PHASE1','PHASE2','PHASE3','PHASE4'].findLastIndex(p=>r.phases.includes(p))
 return stages[s<0?5:s]
}
function pipeline(){
 view.innerHTML='<div class="top"><div><small>RESEARCH WORKSPACE</small><h1>Pipeline overview</h1></div><a class="action" href="#directory">Explore directory ↗</a></div>'+
 '<section class="metrics">'+[[directory.length,'EU medicines','directory'],[holders.length,'Authorisation holders','directory'],[studies.length,'Sampled trials','trials'],[brandsList.length,'Tracked medicines','monitor']].map(([n,l,h])=>`<a href="#${h}"><span>${l} ↗</span><b>${n.toLocaleString('en-US')}</b></a>`).join('')+'</section>'+
 '<div class="tools"><h2>Trial activity</h2><div class="group"><select aria-label="Medicine" id="drug"><option value="">All tracked medicines</option>'+choices(brandsList)+'</select><select id="state" aria-label="Status"><option value="">All statuses</option>'+choices([...new Set(studies.map(r=>r.status))].sort())+'</select></div></div><div id="analysis"></div>'
 function draw(){
  const rows=studies.filter(r=>(!byId('drug').value||r.matches[byId('drug').value])&&(!byId('state').value||r.status===byId('state').value))
  const counts=stages.map(s=>rows.filter(r=>stage(r)===s).length)
  const open=rows.filter(r=>r.status==='RECRUITING').length
  byId('analysis').innerHTML='<section class="charts"><article><div class="top"><b>Studies by phase</b><small>'+rows.length+' studies</small></div><div class="bars">'+counts.map((n,i)=>`<button aria-label="Filter by ${stages[i]}" style="--height:${115*n/Math.max(...counts,1)}px"><strong>${n}</strong><i></i>${stages[i]}</button>`).join('')+'</div><small>Select a phase to inspect studies. Combined phases use the highest reported phase.</small></article>'+
  '<article class="ringcard"><b>Recruitment</b><div class="ring" style="--share:'+100*open/(rows.length||1)+'%"><strong>'+(rows.length?Math.round(100*open/rows.length)+'%':'—')+'</strong></div><span>'+open+' of '+rows.length+' recruiting</span></article></section>'+
  '<div class="tools"><h2 id="heading"></h2><a href="#trials">Search all studies →</a></div><div id="list"></div>'+note('ClinicalTrials.gov sample · up to 50 recent results per ingredient before filtering. Includes comparators. Counts describe studies, not new drug candidates.')
  function show(s){
   byId('heading').textContent=s?'Study updates · '+s:'Latest study updates'
   const matches=rows.filter(r=>!s||stage(r)===s)
   byId('list').innerHTML=matches.length?table(['Updated','Study','Medicine','Phase','Status'],matches.slice(0,8).map(r=>[date(r.updated),link('https://clinicaltrials.gov/study/'+r.id,r.id)+'<p>'+safe(r.sponsor)+'</p>',safe(Object.keys(r.matches).join(', ')),stage(r),safe(r.status.replaceAll('_',' '))])):'<article>No studies match these filters.</article>'
  }
  show()
  document.querySelectorAll('.bars button').forEach((b,i)=>b.onclick=()=>{document.querySelectorAll('.bars button').forEach(x=>x.classList.toggle('picked',x===b));show(stages[i])})
 }
 byId('drug').onchange=byId('state').onchange=draw;draw()
}
function directoryPage(){
 view.innerHTML='<h1>Medicine directory</h1>'+note('EMA · Authorised human products. Holder names are legal entities and can include subsidiaries.')+
 '<div class="tools"><input type="search" id="lookup" aria-label="Search directory" placeholder="Medicine, ingredient, ID or holder"><select aria-label="Holder" id="holder"><option value="">All holders</option>'+choices(holders)+'</select></div><div id="records"></div>'
 let page=0
 function draw(){
  const q=byId('lookup').value.trim().toLowerCase(),h=byId('holder').value
  const rows=directory.filter(r=>(!h||r.holder===h)&&[r.name,r.id,r.ingredient,r.holder].join(' ').toLowerCase().includes(q))
  byId('records').innerHTML='<div class="tools"><b>'+rows.length+' products · page '+(page+1)+'</b><div class="group"><button id="prev">Previous</button><button id="next">Next</button></div></div>'+table(['Medicine','Active substance','Holder','Authorised · D/M/Y'],rows.slice(page*25,page*25+25).map(r=>[r.url.startsWith('https://www.ema.europa.eu/')?link(encodeURI(r.url),safe(r.name)):safe(r.name),safe(r.ingredient),safe(r.holder),safe(r.authorised)]))
  byId('prev').disabled=!page;byId('next').disabled=(page+1)*25>=rows.length
  byId('prev').onclick=()=>{page--;draw()};byId('next').onclick=()=>{page++;draw()}
 }
 byId('lookup').oninput=byId('holder').onchange=()=>{page=0;draw()};draw()
}
function access(){
 const evidence=events.slice(2).map(e=>['Keytruda',markets[source(e.source).market],e.type,e.date||e.published,e.scope,cite(e.source)])
 evidence.push(['Repatha','United Kingdom','Assessment','2016-06-22','Evolocumab for primary hypercholesterolaemia or mixed dyslipidaemia. Check subgroup criteria.',link('https://www.nice.org.uk/guidance/ta394','NICE TA394')])
 view.innerHTML='<h1>Market access</h1>'+note('Historical decisions by indication. An assessment alone does not establish funded access. Prices and current eligibility are unverified.')+'<div class="tools"><h2>Evidence comparison</h2><select aria-label="Evidence type" id="kind"><option value="">All evidence</option><option>Assessment</option><option>Reimbursement</option></select></div><div id="decisions"></div>'
 const draw=()=>{byId('decisions').innerHTML=table(['Product','Market','Evidence','Event or publication','Scope','Source'],evidence.filter(r=>!byId('kind').value||r[2]===byId('kind').value))}
 byId('kind').onchange=draw;draw()
}
