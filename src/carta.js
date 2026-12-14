import {data,find,all,swap,swipe,setPressed,keys} from './interaccion.js'
import {consulta,crearCarta,filtrar,duracion,precio} from './modelo.mjs'
import './styles/base.css'
import './styles/site.css'
import './styles/carta.css'
import './styles/reduced.css'

const {negocio,categorias,experiencias,fotos}=data
const servicios=crearCarta(data)
const form=find('#search')
const modal=find('.detail')
const buttons=all('[data-cat]')
const more=find('#more')
const heading=find('#count')
const results=find('#results')
let state={},previewKey,returnTarget
const extras=['tiempo','importe']
const fields=['categoria','q','orden',...extras]
const input=key=>form.elements.namedItem(key)
const label=(selector,text,scope=document)=>{find(selector,scope).textContent=text}
const valid=(key,value)=>[...input(key).options].some(o=>o.value===value)
const rows=new Map()

// Un fragmento permite compartir la misma ruta en disco y en un servidor estático.
function read(){
  const next={}
  for(const [key,value] of new URLSearchParams(location.hash.slice(1))){
    if(key==='q'||(fields.includes(key)&&valid(key,value)))next[key]=value
    if(key==='universo'&&experiencias.some(e=>e.foto===value))next.universo=value
    if(key==='tratamiento'&&servicios.some(s=>s.slug===value))next.tratamiento=value
  }
  if(next.categoria)delete next.universo
  return next
}
function commit(changes,replace=false,detail=false){
  const params=new URLSearchParams(Object.entries({...state,...changes}).filter(([,v])=>Boolean(v)))
  const href=location.href.split('#')[0]+(params.size?'#'+params:'')
  history[replace?'replaceState':'pushState']({detail},'',href)
  sync()
}
function showPreview(key){
  if(key===previewKey)return
  previewKey=key
  if(!matchMedia('(max-width:1000px)').matches)swap(find('.preview .swap'),key,fotos[key].alt,'../assets/fotos/')
}
function createRow(s){
  const btn=find('#row').content.firstElementChild.cloneNode(true)
  btn.dataset.slug=s.slug
  label('.name',s.nombre,btn)
  label('.price',precio(s),btn)
  label('.time',duracion(s.duracionMin),btn)
  const parts=[]
  if(state.orden)parts.push(s.grupo)
  if(s.publicacion==='demo-revision')parts.push('Categoría a confirmar')
  else if(s.validar && s.duracionMin!=null)parts.push('Combo a confirmar')
  if(parts.length){
    const note=document.createElement('small')
    note.textContent=parts.join(' · ')
    find('.name',btn).append(note)
  }
  btn.addEventListener('click',()=>{
    returnTarget=s.slug
    commit({tratamiento:s.slug},false,true)
  })
  for(const event of ['pointerenter','focus'])btn.addEventListener(event,()=>showPreview(s.foto))
  rows.set(s.slug,btn)
  return btn
}
function toggleFilters(open){
  more.hidden=!open
  find('#filter-button').setAttribute('aria-expanded',String(open))
}
function render(){
  const universo=experiencias.find(e=>e.foto===state.universo)
  const select=input('categoria')
  select.querySelector('[data-universo]')?.remove()
  if(universo){
    const active=new Option(universo.nombre,'universo')
    active.disabled=true
    active.dataset.universo=''
    select.prepend(active)
  }
  for(const name of fields){
    const current=name==='categoria' && universo?'universo':state[name]||''
    if(input(name).value!==current)input(name).value=current
  }
  find('#erase').hidden=!state.q
  const n=extras.filter(key=>state[key]).length
  label('#filter-button span',n?'Filtros ('+n+')':'Filtros')
  const category=categorias.find(c=>c.slug===state.categoria)
  setPressed(buttons,universo?null:buttons.find(b=>b.dataset.cat===(state.categoria||'')))
  const filtered=filtrar(servicios,state)
  const title=universo?.nombre||category?.nombre
  heading.textContent=(title?title+' · ':'')+filtered.length+' '+(filtered.length===1?'servicio':'servicios')
  find('.state .reset').hidden=!Object.keys(state).some(k=>k!=='tratamiento'&&state[k])
  const list=document.createDocumentFragment()
  rows.clear()
  let group
  for(const item of filtered){
    if(!state.orden&&item.categoria!==group){
      group=item.categoria
      const h=document.createElement('h2')
      h.textContent=item.grupo
      list.append(h)
    }
    list.append(createRow(item))
  }
  results.replaceChildren(list)
  find('#empty').hidden=filtered.length>0
  showPreview(filtered[0]?.foto||'pliegue')
}
function openDetail(s){
  label('#detail-title',s.nombre)
  label('#detail-cat',s.grupo)
  label('#duration',duracion(s.duracionMin))
  label('#amount',precio(s))
  label('#price-label',s.precioConfirmadoARS!=null?'Precio confirmado':'Precio orientativo')
  label('.description',s.descripcion?'Zonas a confirmar · '+s.descripcion:'')
  let note=''
  if(s.publicacion==='demo-revision')note='La agenda ubica esta entrada en Masajes. Confirmá el nombre y la categoría con CALA.'
  else if(s.duracionMin==null)note='Consultá la duración con CALA.'
  else if(s.validar)note='Confirmá las zonas incluidas con CALA.'
  label('.review',note)
  const img=find('.detail-photo img')
  img.src='../assets/fotos/'+s.foto+'-1024.webp'
  img.dataset.subject=s.foto
  img.alt=fotos[s.foto].alt
  find('#ask').href=consulta(negocio,s)
  find('.detail .btn').href=s.enlaceAgendaPro||negocio.agendapro
  if(!modal.open)modal.showModal()
  modal.scrollTop=0
  find('.detail-body').scrollTop=0
  find('[data-close]').focus({preventScroll:true})
}
function sync(){
  const next=read()
  const sameList=fields.concat('universo').every(k=>state[k]===next[k])
  state=next
  if(!sameList||!heading.textContent)render()
  const selected=servicios.find(s=>s.slug===state.tratamiento)
  if(selected)openDetail(selected)
  else if(modal.open){
    modal.close()
    const target=rows.get(returnTarget)||input('q')
    target.focus({preventScroll:true})
    returnTarget=null
  }
}
function closeDetail(){
  if(history.state?.detail)history.back()
  else commit({tratamiento:''},true)
}
modal.addEventListener('cancel',e=>{e.preventDefault();closeDetail()})
modal.addEventListener('click',e=>{
  if(e.target.closest('[data-close]'))return closeDetail()
  const box=modal.getBoundingClientRect()
  if(e.clientX<box.left||e.clientY<box.top||e.clientX>box.right||e.clientY>box.bottom)closeDetail()
})
swipe(find('.detail-photo'),()=>closeDetail())
window.addEventListener('popstate',sync)
window.addEventListener('hashchange',sync)
function category(slug){
  commit({categoria:slug,universo:''})
  if(form.getBoundingClientRect().top<0)form.scrollIntoView({block:'start'})
}
buttons.forEach(btn=>btn.addEventListener('click',()=>category(btn.dataset.cat)))
keys(find('.cats [role=group]'),'button')
input('q').addEventListener('input',e=>commit({q:e.target.value},true))
find('#erase').addEventListener('click',()=>{commit({q:''},true);input('q').focus()})
form.addEventListener('submit',e=>{e.preventDefault();input('q').blur()})
form.addEventListener('change',e=>{
  const {name,value}=e.target
  if(name==='categoria')category(value)
  else if(name!=='q')commit({[name]:value})
})
find('#filter-button').addEventListener('click',()=>toggleFilters(more.hidden))
find('#clear-extra').addEventListener('click',()=>commit({tiempo:'',importe:''}))
for(const btn of all('.reset'))btn.addEventListener('click',()=>{
  state={}
  heading.textContent=''
  commit({})
  toggleFilters(false)
  input('q').focus()
})
find('.skip-link').addEventListener('click',e=>{e.preventDefault();input('q').focus()})
sync()
