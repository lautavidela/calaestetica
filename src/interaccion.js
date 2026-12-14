export const find = (selector,scope=document)=>scope.querySelector(selector)
export const all = (selector,scope=document)=>[...scope.querySelectorAll(selector)]
export const reduced = matchMedia('(prefers-reduced-motion:reduce)')
export const data = JSON.parse(find('#contenido').textContent)
export function swipe(host,handle){
  let start
  host.addEventListener('touchstart',event=>{start=event.touches.length===1?event.touches[0]:null},{passive:true})
  host.addEventListener('touchend',event=>{
    if(!start)return
    const dx=event.changedTouches[0].clientX-start.clientX,dy=event.changedTouches[0].clientY-start.clientY
    start=null
    if(Math.abs(dx)>48 && Math.abs(dx)>Math.abs(dy)*1.4)handle(dx<0?1:-1)
  })
}
export function setPressed(buttons,active) {
  for(const btn of buttons)btn.setAttribute('aria-pressed',String(btn===active))
}
export function keys(group,selector){
  group.addEventListener('keydown',event=>{
    const step={ArrowLeft:-1,ArrowRight:1,ArrowDown:1,ArrowUp:-1}[event.key]
    if(!step&&!['Home','End'].includes(event.key))return
    const buttons=all(selector,group)
    event.preventDefault()
    const i=buttons.indexOf(event.target)
    const next=event.key==='Home'?0:event.key==='End'?buttons.length-1:(i+step+buttons.length)%buttons.length
    buttons[next].focus()
    buttons[next].click()
  })
}
export const ease='cubic-bezier(.22,1,.36,1)'
export function swap(host,key,alt,base='assets/fotos/'){
  if(host.dataset.next===key)return
  host.dataset.next=key
  if(host.lastElementChild?.dataset.subject===key)return
  const image=new Image()
  image.src=base+key+'-1024.webp'
  image.alt=alt
  image.dataset.subject=key
  image.dataset.source='stand-in'
  image.decode().then(()=>{
    if(host.dataset.next!==key)return
    const old=[...host.children]
    host.append(image)
    const clear=()=>old.forEach(node=>node.remove())
    if(reduced.matches||!old.length)return clear()
    const anim=image.animate([{clipPath:'inset(100% 0 0)',scale:1.06},{clipPath:'inset(0)',scale:1}],{duration:670,easing:ease})
    anim.finished.then(clear,clear)
  }).catch(()=>{if(host.dataset.next===key)host.dataset.next=''})
}
