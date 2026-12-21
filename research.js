const issuers=feeds.SEC.rows
const studies=feeds.Trials?.rows||[]
const choices=values=>values.map(v=>'<option>'+safe(v)+'</option>').join('')
const annual=c=>[...new Map([...c.annual,...(c.facts||[])].map(r=>[r.year,r])).values()]
const numberUSD=n=>n.toLocaleString('en-US',{maximumFractionDigits:2})
const pct=n=>(100*n).toFixed(1)+'%'
function companies(){
 const years=[...new Set(issuers.flatMap(c=>annual(c).map(r=>r.year)))].sort().reverse()
 view.innerHTML=hero('Company database','Company screener','Compare consolidated revenue and research spending in USD millions.',
 [issuers.length+' issuers','SEC Form 10-K','Calendar fiscal years'])+
 '<div class="tools"><h2>Financial results</h2><div class="group"><select id="fy" aria-label="Fiscal year">'+choices(years)+'</select>'+
 '<input id="issuer" type="search" aria-label="Company or product" placeholder="Company, ticker or drug"><select id="sort" aria-label="Order"><option>Revenue</option><option>R&D</option><option>R&D share</option></select></div></div><div id="results"></div>'+
 note('R&D share equals research and development expense divided by annual revenue. Company totals cover all businesses. The medicine links show a selection from each portfolio. Trials can involve other sponsors.')+
 note('Reviewed figures come from FY 2025 filings, including comparative FY 2023 and 2024 values. SEC CompanyFacts updates require a configured contact. The source link identifies the filing used for each row.')
 function draw(){
  const q=byId('issuer').value.toLowerCase().trim(),year=Number(byId('fy').value)
  const rows=issuers.filter(c=>[c.id,c.name,c.cik,...c.products].join(' ').toLowerCase().includes(q))
   .map(c=>({c,r:annual(c).find(v=>v.year===year)}))
  const score=({r})=>r?[r.revenue,r.rd,r.rd/r.revenue][byId('sort').selectedIndex]:-1
  rows.sort((a,b)=>score(b)-score(a))
  const growth=(c,r)=>{
   const prior=annual(c).find(v=>v.year===year-1)
   if(!prior?.revenue||!r)return '—'
   return (r.revenue>prior.revenue?'+':'')+pct(r.revenue/prior.revenue-1)
  }
  const max=Math.max(1,...rows.map(score))
  const chart='<article class="ranking"><b>'+safe(byId('sort').value)+' · '+year+'</b>'+rows.filter(x=>x.r).map(x=>
    '<button data-id="'+x.c.id+'">'+x.c.id+'<i style="width:'+100*score(x)/max+'%"></i><span>'+
    (byId('sort').selectedIndex===2?pct(score(x)):'$'+numberUSD(score(x))+'m')+'</span></button>').join('')+
    '<small>Select a ticker to focus the table. Select again to clear.</small></article>'
  byId('results').innerHTML=rows.length?chart+table(['Company','Revenue','YoY','R&D','R&D share','Related trials','Filing'],rows.map(({c,r})=>[
    '<b>'+safe(c.name)+'</b><p>'+c.id+' · CIK '+c.cik+'</p>',r?numberUSD(r.revenue):'—',growth(c,r),r?numberUSD(r.rd):'—',r?pct(r.rd/r.revenue):'—',
    c.products.map(p=>'<a href="#trials/'+p+'">'+p+' →</a>').join('<br>'),
    (r?link(r.filing||c.filing,'10-K')+'<br>'+(r.accession?'CompanyFacts':'Reviewed'):'Unavailable')+
    (c.error?'<br>Refresh failed':'')+(r?.accession?'<br>'+safe(c.success.slice(0,10)):'')
  ])):'<article>No matching company.</article>'
  document.querySelectorAll('.ranking button').forEach(b=>b.onclick=()=>{
   byId('issuer').value=q===b.dataset.id.toLowerCase()?'':b.dataset.id
   draw()
  })
 }
 byId('issuer').oninput=byId('fy').onchange=byId('sort').onchange=draw
 draw()
}
function trials(){
 const brands=[...new Set(issuers.flatMap(c=>c.products))].sort(),selected=location.hash.split('/')[1]
 const f=feeds.Trials
 view.innerHTML=hero('ClinicalTrials.gov','Clinical trials','Recent interventional studies with a named drug or biological intervention.',
 [studies.length+' unique studies',f?.success?'Retrieved '+date(f.success.slice(0,10)):'No successful retrieval',f?.error?'Refresh failed':'Weekly collection'])+
 '<div class="tools"><h2 id="matches"></h2><div class="group"><select id="brand" aria-label="Watchlist medicine"><option value="">All medicines</option>'+choices(brands)+'</select>'+
 '<select id="phase" aria-label="Phase"><option value="">All phases</option>'+choices([...new Set(studies.flatMap(s=>s.phases))].sort())+'</select>'+
 '<input type="search" id="term" placeholder="Sponsor, title or NCT ID" aria-label="Search studies"></div></div>'+
 note('Sampled from the 50 most recently updated search results per ingredient. A match can be a comparator or combination. Brand labels identify watchlist ingredients. They do not establish use of that brand, company sponsorship or regulatory evidence.')+
 '<div id="results" class="study-list"></div>'
 if(brands.includes(selected))byId('brand').value=selected
 function draw(){
  const brand=byId('brand').value,phase=byId('phase').value,q=byId('term').value.toLowerCase().trim()
  const rows=studies.filter(r=>(!brand||r.matches[brand])&&(!phase||r.phases.includes(phase))&&
   [r.sponsor,r.title,r.id,...Object.values(r.matches).flat()].join(' ').toLowerCase().includes(q))
  byId('matches').textContent=rows.length+' studies'
  byId('results').innerHTML=rows.length?table(['Study','Intervention match','Lead sponsor','Phase / status','Updated'],rows.map(r=>[
   link('https://clinicaltrials.gov/study/'+r.id,r.id)+'<p>'+safe(r.title)+'</p>',
   Object.entries(r.matches).map(([b,n])=>'<b>'+safe(b)+'</b><p>'+safe(n.join(', '))+'</p>').join(''),
   safe(r.sponsor),safe(r.phases.join(' / ')||'Unreported')+'<p>'+safe(r.status.replaceAll('_',' '))+'</p>',date(r.updated)
  ])):'<article>No matching study in this sample.</article>'
 }
 byId('brand').onchange=byId('phase').onchange=byId('term').oninput=draw
 draw()
}
