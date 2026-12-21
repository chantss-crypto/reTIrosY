const {chromium}=require('playwright')
const assert=require('node:assert/strict')
const {pathToFileURL}=require('node:url')
;(async()=>{
 const browser=await chromium.launch({channel:process.env.BROWSER_CHANNEL||'msedge'})
 try{
 for(const width of [1440,390]){
 const page=await browser.newPage({viewport:{width,height:1024}})
 const errors=[]
 page.on('pageerror',e=>errors.push(e.message))
 await page.goto(pathToFileURL(require('node:path').resolve('index.html')).href)
 const count=()=>page.locator('tbody tr').count()
 if(width===1440)await page.screenshot({path:'preview.png',fullPage:true})
 await page.click('.bars button:nth-child(3)')
 await page.click('a[href="#directory"]')
 await page.fill('#lookup','Ozempic')
 assert(await count()>0)
 await page.click('a[href="#access"]')
 await page.selectOption('#kind','Reimbursement')
 assert.equal(await count(),1)
 await page.click('a[href="#passport"]')
 await page.selectOption('#region','IT')
 assert.equal(await count(),1)
 await page.selectOption('#type','Approval')
 assert.equal(await count(),0)
 await page.click('#reset')
 assert.equal(await count(),6)
 for(const key of ['monitor','companies','trials','regions','sources','medtwin','passport']){
 await page.click('a[href="#'+key+'"]')
 await page.waitForSelector('nav a.active[href="#'+key+'"]')
 assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth))
 if(key==='monitor'){
  assert(await count()>6)
  await page.fill('#medicine','pembrolizumab')
  await page.selectOption('#agency','FDA')
  assert.equal(await count(),1)
  assert.match(await page.locator('tbody').textContent(),/BLA125514/)
  await page.selectOption('#agency','EMA')
  assert.match(await page.locator('tbody').textContent(),/003820/)
  await page.selectOption('#agency','AIFA')
  assert(await count()>0)
  await page.fill('#medicine','044386023')
  assert.equal(await count(),1)
  const [file]=await Promise.all([page.waitForEvent('download'),page.click('#exportFeed')])
  const feeds=JSON.parse(require('node:fs').readFileSync(await file.path(),'utf8'))
  for(const key of ['FDA','EMA','AIFA']) assert(feeds[key].success)
 }
 if(key==='companies'){
  assert.equal(await count(),5)
  await page.selectOption('#fy','2024')
  await page.fill('#issuer','Keytruda')
  assert.match(await page.locator('tbody').textContent(),/64,168/)
  await page.click('a[href="#trials/Keytruda"]')
  await page.waitForSelector('#brand')
  assert.equal(await page.inputValue('#brand'),'Keytruda')
  assert(await count()>0)
 }
 if(key==='trials'){
  assert(await count()>0)
  const id=(await page.locator('tbody a').first().textContent()).match(/NCT\d{8}/)[0]
  await page.fill('#term',id)
  assert.equal(await count(),1)
  await page.fill('#term','zz-no-match')
  assert.equal(await count(),0)
 }
 if(key==='regions')assert.equal(await page.locator('article').count(),10)
 if(key==='sources'){
 assert.equal(await count(),21)
 await page.fill('#query','aifa')
 assert.equal(await count(),1)
 const [file]=await Promise.all([page.waitForEvent('download'),page.click('#download')])
 const audit=JSON.parse(require('node:fs').readFileSync(await file.path(),'utf8'))
 assert.equal(new Set(audit.sources.map(s=>s.id)).size,21)
 for(const e of audit.events) assert(audit.sources.some(s=>s.id===e.source))
 }
 }
 assert.deepEqual(errors,[])
 console.log(width,'passed')
 await page.close()
 }
 }finally{await browser.close()}
})()
