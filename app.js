const {markets,sources,events}=audit
const byId=id=>document.getElementById(id)
const source=id=>sources.find(s=>s.id===id)
const link=(url,name)=>`<a href="${url}" target="_blank" rel="noopener noreferrer">${name} ↗</a>`
const cite=id=>link(source(id).url,source(id).name)
const date=d=>d?new Date(d+'T00:00Z').toLocaleDateString('en-GB',{day:'numeric',month:'short',year:'numeric',timeZone:'UTC'}):'Unknown'
const market=m=>`<span class="code">${m}</span>${markets[m]}`
const card=(label,title,body,more='')=>`<article><div class="label">${label}</div><b>${title}</b><p>${body}</p>${more}</article>`
const table=(cols,rows)=>`<div class="sheet"><table><thead><tr>${cols.map(c=>'<th>'+c+'</th>').join('')}</tr></thead><tbody>${rows.map(r=>'<tr>'+r.map((v,i)=>'<td data-label="'+cols[i]+'">'+v+'</td>').join('')+'</tr>').join('')}</tbody></table></div>`
function helix(){
 let out=''
 for(let i=0;i<42;i++){
  const x=i*13,y=115-0.24*(x-250),a=i*.23,z=Math.cos(a),dy=64*Math.sin(a)
  out+=`<path d="M${x} ${y-dy}V${y+dy}" stroke="#c3ffff" opacity=".29"/>`
  for(const sign of [-1,1]) out+=`<circle cx="${x}" cy="${y+dy*sign}" r="${4.7+2*sign*z}" fill="${sign===1?'#68f3cf':'#acd9ff'}" opacity="${.7+.3*sign*z}"/>`
 }
 return '<svg aria-hidden="true" viewBox="0 0 530 230" preserveAspectRatio="xMidYMid slice">'+out+'</svg>'
}
const hero=(label,title,body,stats)=>`<section class="hero">${helix()}<div><div class="label">${label}</div><h1>${title}</h1><p>${body}</p><div class="meta">${stats.map(s=>'<span>'+s+'</span>').join('')}</div></div></section>`
const picker=()=>'<select id="region" aria-label="Market"><option value="">All markets</option>'+Object.entries(markets).map(([m,n])=>`<option value="${m}">${n}</option>`).join('')+'</select>'
const note=s=>'<p class="note">'+s+'</p>'
const view=byId('view')
function passport(){
 view.innerHTML=hero('Global drug passport   /   Oncology','Keytruda','Pembrolizumab  ·  Merck & Co.  ·  Advanced melanoma', ['6 markets','6 milestones','2014 – 2016'])+
 '<div class="tools"><h2>Market milestones</h2><div class="group">'+picker()+'<select id="type" aria-label="Event type"><option value="">All event types</option><option>Approval</option><option>Assessment</option><option>Reimbursement</option></select><button id="reset">Reset</button></div></div><div id="rows"></div>'+
 note('Dates refer to different decisions and populations. Gaps mean no record in this snapshot. No local prices or current coverage conclusions are included.')+
 '<div class="cards">'+card('Related clinical evidence','KEYNOTE-006','Advanced melanoma study comparing pembrolizumab with ipilimumab. Linked by indication only.',cite('trial'))+
 card('Worldwide sales · FY 2024','$29.482 billion','All Keytruda indications combined. Merck reports $29,482 million in its product sales table.',cite('merck'))+
 card('Coverage gaps','4 markets pending','Switzerland, Canada, Japan and China have candidate sources awaiting product review.','<a href="#regions">Explore regional sources →</a>')+'</div>'
 function draw(){
  const m=byId('region').value,t=byId('type').value
  const filtered=events.filter(e=>(!m||source(e.source).market===m)&&(!t||e.type===t))
  byId('rows').innerHTML=filtered.length?table(['Market','Event','Decision or publication','Evidence','Source'],filtered.map(e=>[
   market(source(e.source).market),`<span class="tag ${e.type}">${e.type}</span>`,
   `<div class="date">${date(e.date||e.published)}</div><small>${e.date?'Event':'Publication only'}</small>`,
   '<b>'+e.title+'</b><p>'+e.scope+'</p>',cite(e.source)
  ])):'<article>No matching record in this sample. <a href="#regions">Review market sources →</a></article>'
 }
 byId('region').onchange=byId('type').onchange=draw
 byId('reset').onclick=()=>{byId('region').value=byId('type').value='';draw()}
 draw()
}
const focusAreas={EU:'Central authorisation · National access separate',IT:'SSN reimbursement · Monitoring registries',DE:'AMNOG · Benefit assessment',FR:'Economic evaluation · HTA',UK:'Medicines licences · NICE guidance',US:'FDA decisions · Trials · Corporate filings',CH:'Authorised medicines · Pack lists',CA:'Drug identification · Reimbursement reviews',JP:'Drug reviews · Translation coverage',CN:'Regulatory announcements · Local verification'}
const hospital=['ed','trust','ae','beds']
function regions(){
 view.innerHTML=hero('Regional intelligence','Market coverage','Each market retains its own evidence and review schedule.',['10 jurisdictions','6 with product records'])+
 '<div class="cards">'+Object.keys(markets).map(m=>{
  const e=events.find(e=>source(e.source).market===m)
  return card(m+' / '+(e?'Sample available':'Source review only'),markets[m],focusAreas[m],
   '<p>'+(e?e.title+' · '+date(e.date||e.published):'No product event recorded.')+'</p>'+
   (['FR','DE','IT'].includes(m)?cite('ema'):'')+
   sources.filter(s=>s.market===m&&!hospital.includes(s.id)).map(s=>cite(s.id)).join(''))
 }).join('')+'</div>'
}
function centre(){
 view.innerHTML=hero('Data intelligence centre','Source register','Review dates, coverage and reuse constraints for the original research audit.',[sources.length+' sources','4 automated feeds','Reviewed '+date(audit.reviewed)])+
 '<div class="tools"><h2 id="count"></h2><div class="group">'+picker()+'<input id="query" type="search" aria-label="Search sources" placeholder="Search sources"><button id="download">Export JSON ↓</button></div></div>'+
 '<div id="rows"></div>'+note('Check intervals are proposed. See the Agency monitor for automated retrieval dates. Rights links require review before redistribution. Dates are event and publication dates respectively. Export includes the full audit.')
 byId('download').onclick=()=>{
  const a=document.createElement('a')
  a.href=URL.createObjectURL(new Blob([JSON.stringify(audit,null,2)],{type:'application/json'}))
  a.download='reTIrosY-audit.json';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),1000)
 }
 function draw(){
  const rows=sources.filter(s=>(!byId('region').value||byId('region').value===s.market)&&[s.name,s.gap,s.format].join(' ').toLowerCase().includes(byId('query').value.trim().toLowerCase()))
  byId('count').textContent=rows.length+' matching sources'
  byId('rows').innerHTML=rows.length?table(['Market','Source & format','Event / published','Frequency / check','Limitations','Licence'],rows.map(s=>{
   const e=events.find(e=>e.source===s.id)
   return [s.market,cite(s.id)+'<br>'+s.format,e?date(e.date)+'<br>'+date(e.published):'No milestone', (s.frequency||'Unknown')+'<br>Check · '+s.check,s.gap,s.rights?link(s.rights,'Terms'):'Unverified']
  })):'<article>No matches. Try another market or search term.</article>'
 }
 byId('region').onchange=byId('query').oninput=draw;draw()
}
function medtwin(){
 view.innerHTML=hero('Supplement   /   Hospital feasibility','Harrogate District Hospital','Independent example of site and provider data in England. Separate from the Sant&#39;Orsola model.',['1 candidate site','4 sources','Calibration pending'])+
 '<div class="cards">'+card('Site · Undated estimate','120–180 patients a day','The department reports a daily range. It gives no hourly arrival pattern or sampling period.',cite('ed'))+
 card('Trust · 2024/25','60,000 ED attendances','Rounded annual figure covering the reporting organisation. It cannot establish the hospital’s precise arrival rate.',cite('trust'))+
 card('Trust · 2024/25','22,000 emergency admissions','Includes assessment stays. The report does not link these admissions to individual ED visits.',cite('trust'))+'</div>'+
 '<div class="tools"><h2>Calibration requirements</h2></div>'+table(['Input','Available evidence','Remaining gap'],[
 ['Demand',cite('ae'),'Reconcile monthly provider counts with the site and separate department types.'],
 ['Capacity',cite('beds'),'Obtain staffed beds by shift. Quarterly bed days cannot describe queues.'],
 ['Patient flow','No linked records reviewed','Obtain aggregate hourly arrivals, service durations, disposition and boarding times.'],
 ['Validation','No holdout tested','Reserve later months to test waits, throughput and admissions before comparing staffing scenarios.']
 ])+note('No simulated activity is displayed. Any future benchmark assumptions should be labelled separately from site observations.')
}
function route(){
 const page=location.hash.slice(1).split('/')[0]
 const pages={pipeline,directory:directoryPage,access,passport,monitor,companies,trials,regions,sources:centre,medtwin}
 const key=Object.hasOwn(pages,page)?page:'pipeline'
 document.querySelectorAll('nav a').forEach(a=>{a.classList.toggle('active',a.hash==='#'+key);a.setAttribute('aria-current',a.hash==='#'+key?'page':'false')})
 pages[key]();window.scrollTo(0,0)
}
window.onhashchange=route;route()
