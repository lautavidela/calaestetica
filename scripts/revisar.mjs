import {chromium} from 'playwright-core'
import {pathToFileURL} from 'node:url'
import {mkdir} from 'node:fs/promises'
import sharp from 'sharp'
const dir='.impeccable/review/cala/'
await mkdir(dir,{recursive:true})
const browser=await chromium.launch({channel:process.env.BROWSER||'chrome'})
const sizes=[[1366,768],[390,844],[768,1024],[360,800],[1920,1080],[320,640],[1024,768],[820,1180],[1440,900],[710,760]]
try {
 const p=await browser.newPage({reducedMotion:'reduce'})
 p.setDefaultTimeout(4500)
 p.on('pageerror',e=>console.error(e.message))
 p.on('console',m=>{if(m.type()==='error')console.log(m.text())})
 for(const [width,height] of sizes){
  await p.setViewportSize({width,height})
  const shots=[]
  async function capture(label,element){
    const file=dir+label+'-'+width
    const img=await element.screenshot({path:file+'.png',animations:'disabled'})
    const thumb=await sharp(img).resize({width:Math.min(width,950)}).jpeg({quality:89}).toFile(file+'.jpg')
    shots.push({file:file+'.jpg',thumb})
  }
  for(const page of ['','servicios/']){
    await p.goto(pathToFileURL('dist/'+page+'index.html').href)
    await p.evaluate(async()=>{
      await document.fonts.ready
      await Promise.all([...document.images].filter(img=>img.hasAttribute('src')).map(img=>{img.loading='eager';return img.decode()}))
    })
    const problems=await p.evaluate(()=>{
      const bad=[]
      if(document.documentElement.scrollWidth>innerWidth)bad.push('horizontal '+document.documentElement.scrollWidth)
      const nav=document.querySelector('.ribbon')
      if(nav)nav.style.display='none'
      for(const el of document.querySelectorAll('h1,h2,h3,a,button,select,input,small')){
        if(!el.getClientRects().length||el.closest('dialog')||el.classList.contains('skip-link'))continue
        const r=el.getBoundingClientRect()
        if(r.x< -2||r.right>innerWidth+2 || r.height<43.9&&el.matches('a,button,select,input'))bad.push(el.tagName+' '+el.className+' '+el.innerText.slice(0,25)+' '+Math.round(r.height))
      }
      return [...new Set(bad)]
    })
    if(problems.length)console.log(width,page,problems.slice(0,6))
    if(!page){
      if(width>=360&&[1366,390,768,360,1920].includes(width)){
        for(const item of await p.locator('main > section,footer').all()){
          const id=await item.evaluate(el=>el.id||el.tagName.toLowerCase())
          await capture(id,item)
        }
      }
    }else if([1366,390,768,360,1920].includes(width)){
      await capture('catalogo',p)
      await p.locator('.row').first().click()
      await capture('ficha',p)
    }
  }
  if(shots.length){
    const w=width<500?209:365
    const panels=await Promise.all(shots.map(async ({file})=>sharp(file).resize(w).png().toBuffer({resolveWithObject:true})))
    const cols=width<500?5:3
    let top=0
    for(let j=0;j<panels.length;j+=cols){
      const row=panels.slice(j,j+cols)
      row.forEach((el,k)=>{el.left=k*(w+6);el.top=top})
      top+=Math.max(...row.map(el=>el.info.height))+6
    }
    await sharp({create:{width:cols*(w+6),height:top,channels:3,background:'#807772'}})
      .composite(panels.map(({data,left,top})=>({input:data,left,top}))).jpeg({quality:91}).toFile(dir+'todo-'+width+'.jpg')
  }
  console.log('OK',width)
 }
}finally{await browser.close()}
