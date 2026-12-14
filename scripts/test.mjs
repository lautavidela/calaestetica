import {chromium} from 'playwright-core'
import {pathToFileURL} from 'node:url'
import {mkdir} from 'node:fs/promises'
import {strict as assert} from 'node:assert'
import sharp from 'sharp'
import {pages} from '../src/vistas.mjs'
import data from '../datos/cala.json' with {type:'json'}

const shots = '.impeccable/review'
const url = name => pathToFileURL('dist/' + name + '.html').href
const errors = []
const sizes = [[1366,768],[390,844],[768,1024],[360,800],[1920,1080],[320,640],[1024,768],[820,1180],[1440,900],[710,760],[430,932]]
await mkdir(shots,{recursive:true})
assert.equal(data.categorias.length,11)
assert.equal(data.categorias.flatMap(c => c.servicios).length,57)
const browser = await chromium.launch({channel:process.env.BROWSER || 'chrome', headless:true})
try {
  const p = await browser.newPage({reducedMotion:'reduce'})
  p.setDefaultTimeout(3500)
  p.on('pageerror', e => errors.push(e.message))
  p.on('console', msg => {if(msg.type()==='error') errors.push(msg.text())})
  p.on('requestfailed', req => {if(req.failure()?.errorText!=='net::ERR_ABORTED')errors.push(req.url())})
  await p.context().route(/^https?:/,route=>route.abort())
  async function capture(file, width) {
    await p.evaluate(async () => {
      await document.fonts.ready
      await Promise.all(Array.from(document.images, img => img.decode()))
    })
    const name = shots + '/' + file + '-' + width
    const png = await p.screenshot({path:name+'.png',fullPage:true})
    await sharp(png).resize({width:Math.min(width,940)}).jpeg({quality:89}).toFile(name+'.jpg')
  }
  for (const [file] of pages) {
    for (const [width,height] of sizes) {
      await p.setViewportSize({width,height})
      await p.goto(url(file))
      await capture(file,width)
      const issues = await p.evaluate(() => {
        const notes = []
        if ([...document.fonts].some(font => font.status==='error')) notes.push('font')
        if (document.getAnimations().length > 0) notes.push('reduced-motion')
        if(document.documentElement.scrollWidth > innerWidth) notes.push('overflow')
        if(document.documentElement.scrollHeight > innerHeight+1) notes.push('height ' + document.documentElement.scrollHeight)
        const controls = []
        for (const el of document.querySelectorAll('a,button,h1,small')) {
          if (!el.getClientRects().length || el.classList.contains('skip-link')) continue
          const {left,right,top,bottom,height} = el.getBoundingClientRect()
          if (el.matches('button,a,small')) {
            for (const box of controls) {
              if (Math.min(right,box.right)-Math.max(left,box.left)>1 &&
                  Math.min(bottom,box.bottom)-Math.max(top,box.top)>1) {
                notes.push('superposición entre ' + box.label + ' y ' + el.innerText)
              }
            }
            controls.push({left,right,top,bottom,label:el.innerText})
          }
          if(left < -1 || right > innerWidth + 1 || (el.matches('button,a') && height < 43.99) ||
             (el.matches('.btn') && bottom > innerHeight)) notes.push(el.textContent.trim() + ' ' + [left,right,bottom,height].map(Math.round))
        }
        return notes
      })
      if (issues.length) console.log(file,width,issues)
      for (const note of issues) if (!note.startsWith('height ')) errors.push(file+' '+width+' '+note)
      if (file !== 'index') {
        const hrefs = await p.locator('a[target=_blank]').evaluateAll(els => els.map(a=>a.href))
        const n = data.negocio
        for(const url of [n.instagram,n.mapa,n.agendapro,n.whatsapp+'?text='+encodeURIComponent(n.mensaje)]) assert(hrefs.includes(url),url)
      }
    }
    console.log(file,'✓')
  }

  for(const [width,height] of [sizes[0],sizes[1],sizes[3]]) {
    await p.setViewportSize({width,height})
    await p.goto(url('index'))
    for (const [file] of pages.slice(1)) {
      await p.locator('.cover-'+file).click()
      await p.waitForURL(url(file))
      await p.keyboard.press('Tab')
      assert(await p.locator('.skip-link').evaluate(el=>el===document.activeElement))
      const buttons = p.locator('main .options button')
      const positions = () => p.locator('.universes button').evaluateAll(nodes=>nodes.map(node => {
        const {x,y,width,height} = node.getBoundingClientRect()
        return [x,y,width,height]
      }))
      const baseline = await positions()
      for (const button of await buttons.all()) {
        await button.click()
        const key = await button.getAttribute('data-key')
        const info = data.experiencias.find(c=>c.foto===key)
        assert.equal(await button.getAttribute('aria-pressed'),'true')
        await p.locator('main .swap:first-child img[data-subject="'+key+'"]').first().waitFor()
        const content = await p.locator('.portrait-detail,.selection').textContent()
        for(const id of info.seleccion) assert(content.includes(data.categorias.flatMap(c=>c.servicios).find(s=>s.id===id).nombre))
        if(width<=390 || ['manos','cuerpo'].includes(key)) await capture(file+'-'+key,width)
        if (file==='belleza') assert.deepEqual(await positions(),baseline, 'posición de controles '+key+' '+width)
      }
      if(await buttons.count()) {
        await p.keyboard.press('ArrowRight')
        assert.equal(await buttons.first().getAttribute('aria-pressed'),'true')
      }
      const opener = file==='esencia' ? '.discover' : '.services'
      await p.locator(opener).click()
      await p.locator('dialog[open]').waitFor()
      for(const row of await p.locator('dialog [data-key]').all()) {
        await row.click()
        const key = await row.getAttribute('data-key')
        await p.locator('dialog img[data-subject="'+key+'"]').waitFor()
        assert(await row.locator('.examples').isVisible())
      }
      await capture('servicios',width)
      await p.keyboard.press('Escape')
      assert(await p.locator(opener).evaluate(el=>el===document.activeElement))
      await p.locator('.services').click()
      await p.locator('[data-close]').click()
      await p.locator('.return').click()
      await p.waitForURL(url('index'))
    }
  }
  await p.emulateMedia({reducedMotion:'no-preference'})
  await p.setViewportSize({width:1366,height:768})
  for(const [file] of pages) {
    await p.goto(url(file))
    await p.waitForTimeout(260)
    const count = await p.evaluate(()=>document.getAnimations().length)
    assert(count > 0, file+' entrance')
    await p.waitForTimeout(2000)
    await capture(file+'-motion',1366)
    if (file==='esencia') {
      await p.locator('.discover').hover()
      await p.waitForTimeout(900)
      await capture('petalo',1366)
    }
    if (await p.locator('.options').count()) {
      for(const b of await p.locator('.options button').all()) await b.click()
      await p.waitForTimeout(950)
      assert.equal(await p.locator('main .swap:first-child img').count(),1)
    }
  }
  assert.deepEqual([...new Set(errors)],[])
  console.log('OK · pantallas, enlaces, categorías, diálogos, teclado, movimiento y consola')
} finally {
  await browser.close()
}
