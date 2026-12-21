const directory=feeds.EMA.files[0].directory||[]
const holders=[...new Set(directory.map(x=>x.holder).filter(Boolean))].sort()
const brandsList=[...new Set(issuers.flatMap(c=>c.products))].sort()
const stages=['Early 1','1','2','3','4','Other']
function stage(r){
 const s=['EARLY_PHASE1','PHASE1','PHASE2','PHASE3','PHASE4'].findLastIndex(p=>r.phases.includes(p))
 return stages[s<0?5:s]
}
function pipeline(){
 view.innerHTML='<div class="top"><div><small>RESEARCH WORKSPACE</small><h1>Pipeline overview</h1></div><a class="action" href="#directory">Explore directory ↗</a></div>'+
 '<section class="metrics">'+[[directory.length,'EU medicines','directory'],[holders.length,'Authorisation holders','directory'],[studies.length,'Sampled trials','trials'],[brandsList.length,'Trial watchlist','trials']].map(([n,l,h])=>`<a href="#${h}"><span>${l} ↗</span><b>${n.toLocaleString('en-US')}</b></a>`).join('')+'</section>'+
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
const funding=[
 ['Opdivo','2024-06-18','Advanced melanoma','Monotherapy for unresectable or metastatic melanoma from age 12.','https://www.aifa.gov.it/-/schede-monitoraggio-registro-opdivo-mel-metastatico'],
 ['Spinraza','2017-09-28','5q spinal muscular atrophy','Registry notice for nusinersen in 5q SMA.','https://www.aifa.gov.it/en/-/pubblicazione-schede-di-monitoraggio-registro-spinraza-28-09-2017-'],
 ['Ibrance','2018-01-06','HR-positive, HER2-negative breast cancer','Locally advanced or metastatic disease with an aromatase inhibitor, or with fulvestrant after prior endocrine therapy in women.','https://www.aifa.gov.it/en/-/pubblicazione-schede-di-monitoraggio-registro-ibrance-27-12-2017-'],
 ['Trodelvy','2025-03-04','HR-positive, HER2-negative breast cancer','Adults with unresectable or metastatic disease and visceral metastases after endocrine treatment and at least two other systemic therapies for advanced disease.','https://www.aifa.gov.it/-/attivazione-web-e-pubblicazione-schede-di-monitoraggio-registro-trodelvy-carcinoma-mammario-hr-/her2-'],
 ['Repatha','2019-12-13','Familial hypercholesterolaemia','Extension including homozygous familial hypercholesterolaemia through age 80. Other groups have separate criteria.','https://www.aifa.gov.it/-/attivazione-web-e-pubblicazione-schede-di-monitoraggio-registro-repatha-est-']
]
const assessments=[
 ['Repatha','2016-06-22','Primary hypercholesterolaemia or mixed dyslipidaemia. Check cardiovascular risk and LDL criteria.',394],
 ['Opdivo','2016-02-18','Monotherapy for advanced unresectable or metastatic melanoma.',384],
 ['Ibrance','2017-12-20','With an aromatase inhibitor for previously untreated HR-positive, HER2-negative locally advanced or metastatic breast cancer.',495],
 ['Spinraza','2019-07-24','5q spinal muscular atrophy under managed access conditions at publication.',588]
]
function access(){
 const evidence=events.filter(e=>e.type!=='Approval').map(e=>['Keytruda',markets[source(e.source).market],e.type,e.date||e.published,e.scope,cite(e.source)])
 for(const [drug,day,indication,scope,url] of funding)evidence.push([drug,'Italy','Reimbursement',day,'<b>'+indication+'</b><p>'+scope+'</p>',link(url,'AIFA · SSN')])
 for(const [drug,day,scope,id] of assessments)evidence.push([drug,'United Kingdom','Assessment',day,scope,link('https://www.nice.org.uk/guidance/ta'+id,'NICE TA'+id)])
 evidence.sort((a,b)=>a[0].localeCompare(b[0])||a[3].localeCompare(b[3]))
 const list=(id,title,i)=>'<select aria-label="'+title+'" id="'+id+'"><option value="">'+title+'</option>'+choices([...new Set(evidence.map(r=>r[i]))].sort())+'</select>'
 view.innerHTML='<h1>Market access</h1>'+note('Historical evidence by indication. Italian dates show when SSN reimbursement applied to the stated population. NICE dates show guidance publication. These milestones cannot establish current eligibility or time to access.')+
 '<div class="tools">'+list('product','All medicines',0)+list('country','All markets',1)+list('kind','All evidence',2)+'<button id="clearAccess">Reset</button></div><div id="decisions"></div>'
 function draw(){
  const rows=evidence.filter(r=>['product','country','kind'].every((id,i)=>!byId(id).value||byId(id).value===r[i]))
  const funded=rows.filter(r=>r[2]==='Reimbursement').length
  byId('decisions').innerHTML='<div class="cards">'+card('Italian SSN',funded+' funding records','Indication-specific decisions')+card('HTA and guidance',(rows.length-funded)+' assessments','Separate from funding')+card('Coverage',new Set(rows.map(r=>r[0])).size+' medicines','No verified net prices')+'</div><div class="tools"><h2>Decision history</h2></div>'+
  (rows.length?table(['Product','Market','Evidence','Date','Population and restrictions','Source'],rows.map(([brand,m,type,d,scope,url])=>['<a href="#trials/'+brand+'">'+brand+' →</a>',m,type,date(d),scope,url])):'<article>No record in this sample. Missing evidence does not mean funding was refused.</article>')
 }
 for(const id of ['product','country','kind'])byId(id).onchange=draw
 byId('clearAccess').onclick=access
 draw()
}
