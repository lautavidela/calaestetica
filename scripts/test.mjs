import {chromium} from 'playwright-core'
import {pathToFileURL} from 'node:url'
import {strict as assert} from 'node:assert'
import {mkdir,readFile} from 'node:fs/promises'
import {createServer} from 'node:http'
import {resolve,sep,extname} from 'node:path'
import {carta,negocio,categorias,experiencias} from '../src/comun.mjs'
import {consulta,filtrar,precio} from '../src/modelo.mjs'

const root=resolve(process.env.CALA_TEST_ROOT||'dist')
const shots='.impeccable/review/cala/'
await mkdir(shots,{recursive:true})
assert.equal(carta.length,57)
assert.equal(categorias.length,11)
assert.equal(carta.filter(s=>s.duracionMin==null).length,7)
assert.deepEqual(filtrar(carta,{q:'nutricion'}).map(s=>s.precioARS),[28000,30000])
const server=createServer(async (req,res)=>{
  const path=new URL(req.url,'http://localhost').pathname
  const file=resolve(root,'.'+path+(path.endsWith('/')?'index.html':''))
  if(!file.startsWith(root+sep)){res.writeHead(403).end(); return}
  try {
    const body=await readFile(file)
    const types={'.html':'text/html','.js':'text/javascript','.css':'text/css','.woff2':'font/woff2','.webp':'image/webp','.svg':'image/svg+xml'}
    res.writeHead(200,{'Content-Type':types[extname(file)]||'application/octet-stream'}).end(body)
  }catch{res.writeHead(404).end()}
})
await new Promise(done=>server.listen(0,'127.0.0.1',done))
const base='http://127.0.0.1:'+server.address().port+'/'
const browser=await chromium.launch({channel:process.env.BROWSER||'chrome'})
const errors=[]
function watch(p){
  p.setDefaultTimeout(4500)
  p.on('console',m=>{if(m.type()==='error')errors.push(m.text())})
  p.on('pageerror',e=>errors.push(e.message))
  p.on('requestfailed',r=>{if(r.failure()?.errorText!=='net::ERR_ABORTED')errors.push(r.url())})
  p.on('response',r=>{if(r.status()>=400)errors.push(r.url())})
  return p.route('**/*',r=>/^(file:|data:|http:\/\/127\.0\.0\.1:)/.test(r.request().url())?r.continue():r.abort())
}
try{
 for(const width of [1366,390]){
  const mobile=width<600
  const p=await browser.newPage({viewport:{width,height:mobile?844:768},hasTouch:mobile,isMobile:mobile,reducedMotion:'reduce'})
  await watch(p)
  const home=mobile?base:pathToFileURL(root+'/index.html').href
  const catalog=new URL(mobile?'servicios/':'servicios/index.html',home).href
  const click=async selector=>mobile?p.tap(selector):p.click(selector)
  const checkPortrait=async (scope,key)=>{
    const img=p.locator(scope+' [data-subject="'+key+'"]')
    await img.waitFor()
    await img.evaluate(im=>im.decode())
    if(!['cala','cristal','pliegue'].includes(key)){
      assert(await img.evaluate(im=>getComputedStyle(im).filter.includes('grayscale(1)')),scope+' '+key)
    }
  }
  const capture=async name=>p.screenshot({path:shots+name+'-'+width+'.png'})
  await p.goto(home)
  await p.evaluate(()=>document.fonts.ready)
  assert.equal(await p.locator('main > section').count(),9)
  assert.equal(await p.locator('#galeria, a[href="#galeria"], .lightbox, img[src*="/galeria/"]').count(),0)
  assert.equal(await p.locator('#tratamientos + #turnos').count(),1)
  for(const link of await p.locator('a[href^="#"]').all()){
    const target=await link.getAttribute('href')
    assert.equal(await p.locator(target).count(),1,target)
  }
  assert.equal(await p.locator('text=Propuestas').count(),0)
  assert.equal(await p.evaluate(()=>document.getAnimations().length),0)
  await p.keyboard.press('Tab')
  assert(await p.locator('.skip-link').evaluate(el=>document.activeElement===el))
  await p.keyboard.press('Enter')
  assert(await p.locator('main').evaluate(el=>document.activeElement===el))
  for(const href of [negocio.instagram,negocio.agendapro,negocio.mapa,consulta(negocio)]){
    assert(await p.locator('a').evaluateAll((as,href)=>as.some(a=>a.href===href),href),href)
  }
  await click('.mast [data-open=menu]')
  await capture('menu')
  await p.keyboard.press('Escape')
  await p.locator('#menu').waitFor({state:'hidden'})
  await click('.mast .services')
  await p.locator('#servicios[open]').waitFor()
  await checkPortrait('#servicios','rostro')
  await capture('servicios')
  assert.equal(await p.locator('#servicios [data-image]').count(),8)
  await click('#servicios [data-close]')
  await click('.discover')
  await p.waitForURL(home+'#experiencias')
  for(const [i,e] of experiencias.entries()){
    await click('[data-choice="'+i+'"]')
    assert.equal(await p.textContent('.selection h3'),e.titulo)
    await checkPortrait('.showcase-art',e.foto)
    const href=await p.locator('.explore').getAttribute('href')
    assert(href.includes(e.categorias.length===1?e.categorias[0]:e.foto))
  }
  await p.keyboard.press('ArrowRight')
  await click('[data-choice="2"]')
  await click('.explore')
  await p.waitForURL('**/*#categoria=belleza-de-manos-y-pies')
  assert.equal(await p.locator('.row').count(),7)
  await p.goBack()
  await p.waitForSelector('.petal')
  await click('.petal [data-step="1"]')
  assert.equal(await p.textContent('.flower-choice p'),'Cabello')
  await click('.petal [data-step="-1"]')
  const flower=p.locator('.petal')
  await flower.evaluate(el=>el.scrollIntoView({block:'center',behavior:'instant'}))
  assert.equal(await p.textContent('.flower-choice p'),'Mirada')
  if(mobile){
    const cdp=await p.context().newCDPSession(p)
    await p.waitForFunction(()=>document.elementFromPoint(295,400)?.closest('.petal') != null)
    await p.evaluate(()=>new Promise(done=>requestAnimationFrame(()=>requestAnimationFrame(()=>done()))))
    for(const [type,x] of [['touchStart',295],['touchMove',130],['touchEnd',0]]){
      await cdp.send('Input.dispatchTouchEvent',{type,touchPoints:x?[{x,y:400}]:[]})
    }
    await p.waitForFunction(()=>document.querySelector('.flower-choice p').textContent==='Cabello')
  }else await p.keyboard.press('ArrowRight')
  assert.equal(await p.textContent('.flower-choice p'),'Cabello')
  await p.locator('.petal [data-step="1"]').focus()
  await p.keyboard.press('ArrowLeft')
  assert.equal(await p.textContent('.flower-choice p'),'Mirada')
  await click('.door')
  await p.waitForURL(catalog)
  const search=p.locator('input[type=search]')
  const rows=p.locator('.row')
  assert.equal(await rows.count(),57)
  for(const c of categorias){
    if(mobile)await p.selectOption('[name=categoria]',c.slug)
    else await click('[data-cat="'+c.slug+'"]')
    assert.equal(await rows.count(),c.servicios.length,c.nombre)
    await search.fill('zzzzz')
    assert(await p.isVisible('#empty'))
    await click('#erase')
    assert.equal(await rows.count(),c.servicios.length)
  }
  await click('.state .reset')
  for(const q of ['Peeling','Láser','laser','ESMALTADO','Masaje','Cejas','Color','Exilis','Nutricion','Nutrición']){
    await search.fill(q)
    const n=await rows.count()
    assert(n>0&&n===filtrar(carta,{q}).length,q)
    if(q==='Nutricion')assert.deepEqual(await p.locator('.price').allTextContents(),['$28.000','$30.000'])
  }
  await click('#erase')
  await click('#filter-button')
  await p.selectOption('[name=tiempo]','60')
  await p.selectOption('[name=importe]','20000')
  await p.selectOption('[name=orden]','mayor')
  const expected=carta.filter(s=>s.duracionMin!=null&&s.duracionMin<=60&&s.precioARS<=20000)
    .sort((a,b)=>b.precioARS-a.precioARS)
  assert.deepEqual(await p.locator('.price').allTextContents(),expected.map(precio))
  await capture('filtros')
  await p.reload()
  assert.equal(await rows.count(),expected.length)
  await click('.state .reset')
  for(const id of ['11-2','1-7','7-1','2-2','3-2','5-5','8-6','8-7','10-2']){
    const s=carta.find(s=>s.id===id)
    const selector='[data-slug="'+s.slug+'"]'
    await search.fill(s.nombre)
    await click(selector)
    await p.waitForSelector('dialog[open]')
    await checkPortrait('.detail-photo',s.foto)
    const url=new URL(await p.getAttribute('#ask','href'))
    assert.equal(url.origin+url.pathname,negocio.whatsapp)
    assert.equal(url.searchParams.get('text'),negocio.consulta.replace('{nombre}',s.nombre))
    assert.equal(await p.getAttribute('.detail .btn','href'),negocio.agendapro)
    assert.equal(await p.textContent('#amount'),precio(s))
    if(s.duracionMin===null)assert.equal(await p.textContent('#duration'),'A consultar')
    if(id==='1-7'){
      await p.goBack()
      await p.waitForSelector('dialog',{state:'hidden'})
      assert.equal(await search.inputValue(),s.nombre)
      await p.goForward()
      await p.waitForSelector('dialog[open]')
      await p.reload()
      assert.equal(await p.textContent('#detail-title'),s.nombre)
    }
    if(id==='3-2')await click('[data-close]')
    else await p.keyboard.press('Escape')
    await p.waitForSelector('dialog',{state:'hidden'})
    assert.equal(await search.inputValue(),s.nombre)
    if(id==='11-2')assert(await p.locator(selector).evaluate(el=>el===document.activeElement))
  }
  await p.goto(catalog+'#tratamiento=peeling-11-5')
  await p.waitForSelector('dialog[open]')
  assert.equal(await p.textContent('#detail-title'),'Peeling')
  await click('[data-close]')
  await p.waitForSelector('dialog',{state:'hidden'})
  await p.goto(catalog+'#universo=laser')
  await p.waitForFunction(()=>document.querySelectorAll('.row').length===15)
  if(mobile){
    assert.equal(await p.inputValue('select[name=categoria]'),'universo')
    await p.selectOption('select[name=categoria]','')
    assert.equal(await rows.count(),57)
  }
  await click('.top .return')
  await p.waitForSelector('.bloom')
  console.log('OK',width,home)
  await p.close()
 }
 const p=await browser.newPage({viewport:{width:1366,height:768}})
 await watch(p)
 await p.goto(base)
 await p.waitForTimeout(250)
 assert(await p.evaluate(()=>document.getAnimations().length>0))
 await p.waitForTimeout(2000)
 await p.screenshot({path:shots+'hero-live.png'})
 for(const name of ['cala','flor','detalles','tratamientos']){
   await p.evaluate(id=>{const el=document.getElementById(id);scrollTo({top:el.offsetTop-(id==='detalles'?-innerHeight:60),behavior:'instant'})},name)
   await p.waitForTimeout(850)
   await p.screenshot({path:shots+name+'-live.png'})
 }
 await p.click('.door')
 await p.waitForURL(base+'servicios/')
 await p.goBack()
 await p.waitForSelector('.door:not(.opening)')
 await p.emulateMedia({reducedMotion:'reduce'})
 await p.locator('.macro.is-live').waitFor({state:'detached'})
 assert.equal(await p.locator('.macro.is-live').count(),0)
 assert.deepEqual([...new Set(errors)],[])
 console.log('OK · consola, teclado, táctil, historial, carga, interacciones, búsquedas, datos, filtros y enlaces')
}finally{
 await browser.close()
 server.close()
}
