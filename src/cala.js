import './vendor/motion.js'
import * as motion from './vendor/lib.js'
import highlight from './vendor/word-highlight/moment.js'
import chapters from './vendor/photo-chapters/moment.js'
import {find,all,reduced,data,keys,swipe,setPressed,swap,ease} from './interaccion.js'
import './estilos.css'

const landing = location.protocol!=='file:'
function path(url){return landing?url.replace('servicios/index.html','servicios/'):url}
for(const a of all('a[href^="servicios/index.html"]'))a.setAttribute('href',path(a.getAttribute('href')))
const ribbon=find('.ribbon')
const bloom=find('.bloom')
const hero=find('.hero')
let visible=true
new IntersectionObserver(([entry])=>{
  visible=entry.isIntersecting
  ribbon.hidden=visible
}).observe(hero)
for(const btn of all('[data-open]')){
  const panel=find('#'+btn.dataset.open)
  btn.addEventListener('click',()=>{
    btn.setAttribute('aria-expanded','true')
    panel.showModal()
    find('.panel-content',panel).scrollTop=0
  })
  panel.addEventListener('close',()=>btn.setAttribute('aria-expanded','false'))
}
for(const modal of all('dialog')){
  modal.addEventListener('click',e=>{
    if(e.target===modal || e.target.closest('a,[data-close]'))modal.close()
  })
}
for(const a of all('[data-image]')){
  const reveal=()=>{
    const exp=data.find(e=>e.foto===a.dataset.image)
    swap(find('#servicios .panel-art'),exp.foto,exp.alt)
  }
  a.addEventListener('pointerenter',reveal)
  a.addEventListener('focus',reveal)
}

if(matchMedia('(hover:hover) and (pointer:fine)').matches){
  document.body.addEventListener('pointermove',e=>{
    if(!visible||reduced.matches||find('dialog[open]'))return
    bloom.style.translate=(e.clientX/innerWidth-.5)*16+'px '+(e.clientY/innerHeight-.5)*10+'px'
  },{passive:true})
  document.body.addEventListener('pointerleave',()=>{bloom.style.translate='none'})
}

const choices=all('[data-choice]')
keys(find('.universes'),'button')
choices.forEach((button,i)=>button.addEventListener('click',()=>{
  const exp=data[i]
  setPressed(choices,button)
  swap(find('.showcase-art'),exp.foto,exp.alt)
  const details=find('.selection')
  find('h3',details).textContent=exp.titulo
  find('p',details).textContent=exp.descripcion
  find('.samples').replaceChildren(...exp.ejemplos.map(s=>{
    const a=document.createElement('a')
    a.href=path(s.url)
    a.textContent=s.nombre
    return a
  }))
  find('.explore').href=path(exp.url)
  if(!reduced.matches)details.animate([{opacity:.45,translate:'0 8px'},{opacity:1,translate:'0 0'}],{duration:430,easing:ease})
}))

function pager(scope,move){
  all('[data-step]',scope).forEach(b=>b.addEventListener('click',()=>move(Number(b.dataset.step))))
  scope.addEventListener('keydown',e=>{
    if(e.key==='ArrowLeft'||e.key==='ArrowRight'){
      e.preventDefault()
      move(e.key==='ArrowRight'?1:-1)
    }
  })
  swipe(scope,move)
}
const two=n=>String(n).padStart(2,'0')
const petals=[data[1],data[3],data[2],data[5],data[0],data[6],data[4],data[7]]
let current=0
const flower=find('.petal')
pager(flower,step=>{
  current=(current+step+petals.length)%petals.length
  const exp=petals[current]
  find('.counter',flower).textContent=two(current+1)+' / '+two(petals.length)
  find('.flower-choice p').textContent=exp.titulo
  find('.flower-choice a').href=path(exp.url)
  swap(find('.petal-window'),exp.foto,exp.alt)
  flower.classList.add('touched')
})
motion.scrub(flower,(_,rect)=>{
  const amount=motion.clamp(1-rect.top/innerHeight)
  flower.style.setProperty('--open',amount.toFixed(3))
},{mode:'view'})

const door=find('.door')
door.addEventListener('click',event=>{
  if(reduced.matches||event.button!==0||event.ctrlKey||event.metaKey||event.shiftKey||event.altKey)return
  if(!door.animate)return
  const visit=()=>location.assign(door.href)
  const timer=setTimeout(visit,650)
  event.preventDefault()
  door.classList.add('opening')
  door.animate([{scale:1},{scale:1.045}],{duration:520,easing:ease}).finished.then(()=>{
    clearTimeout(timer)
    visit()
  },()=>{})
})
window.addEventListener('pageshow',()=>door.classList.remove('opening'))
reduced.addEventListener('change',()=>{
  if(reduced.matches){
    bloom.style.translate='none'
    document.getAnimations().forEach(a=>{if(a.playState==='running')a.finish()})
  }
})
highlight(find('.intro'),{from:.93,to:.58},motion)
chapters(find('.macro'),{zoom:1.05},motion)
