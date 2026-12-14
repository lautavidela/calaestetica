import {
  negocio,categorias,experiencias,carta,fotos,catLink,urlExperiencia,
  num,icon,arrow,out,plus,exitButton,pin,external,reserve,logo,skip,disclaimer,line,photo,json,documentPage,html
} from './comun.mjs'

const locationLink=external('mapa',pin+'<span>'+negocio.lugar+'</span>','location link')
const socials=`<div class="socials">${external('instagram','Instagram'+out)}${external('whatsapp','WhatsApp'+out)}</div>`
const navigation=[
  ['#inicio','Inicio'],['#cala','CALA'],['#experiencias','Experiencias'],
  [catLink(),'Tratamientos'],['#contacto','Contacto']
]
const navItems=navigation.map(([href,label])=>`<a href="${href}">${label}</a>`).join('')
const menu=icon('<path d="M2 8h20M2 16h14"/>')
const openButton=(id,label,cls)=>`<button class="${cls} link" aria-haspopup="dialog" aria-expanded="false" aria-controls="${id}" data-open="${id}">${label}</button>`
const header=`<header class="nav" id="inicio"><div class="mast wrap">${skip}
  ${openButton('menu',menu+'Menú','return')}
  ${logo()}
  ${openButton('servicios','Servicios'+plus,'services')}
</div></header>
<div class="ribbon" hidden>
  <div class="wrap">${openButton('menu',menu+'Menú','return')}
    <a href="#inicio" aria-label="CALA · Volver al inicio">${logo()}</a>
    ${external('agendapro','Reservar'+out)}
  </div>
</div>`

function panel(id,title,items,key){
  return `<dialog id="${id}" class="panel" aria-labelledby="${id}-title">
    <div class="panel-grid">
      <div class="swap panel-art">${photo(key)}</div>
      <div class="panel-content">
        <div class="panel-top"><h2 id="${id}-title">${title}</h2>${exitButton('Cerrar '+title)}</div>
        <nav aria-label="${title}">${items}</nav>
        <div class="panel-bottom">${reserve()}${id==='menu'?external('whatsapp','WhatsApp'+out):line(catLink(),'Ver todos')}</div>
      </div>
    </div>
  </dialog>`
}

function hero(){
  return `<section class="hero" data-enter>
  <div class="bloom" aria-hidden="true">
    ${photo('cala','(max-width: 760px) 96vw, 70vh','fetchpriority="high"')}
    <div class="glimpse">${photo('rostro-inicio','(max-width: 760px) 96vw, 70vh','fetchpriority="low"')}</div>
  </div>
  <div class="wrap composition">
    <h1 data-enter-whole><span>Florecé</span> <span><i>en tu</i> esencia.</span></h1>
    <div class="botanical-book">
      <p>Estética integral, belleza<br>y bienestar en General Alvear.</p>
      ${reserve()}
    </div>
    <a href="#experiencias" class="discover"><span class="bud">${photo('cuerpo','96px')}</span><span>Descubrí tu momento</span>${arrow}</a>
    <div class="credits">${locationLink}${disclaimer}${socials}</div>
  </div>
</section>`
}

function introduction(){
  return `<section class="paper intro" id="cala" data-moment="word-highlight">
    <div class="wrap">
      <h2>La esencia <em>de CALA.</em></h2>
      <div class="intro-petal">${photo('pliegue','(max-width:680px) 40vw, 23vw')}</div>
      <div class="intro-face">${photo('rostro','(max-width:680px) 66vw, 33vw')}</div>
      <div class="intro-copy">
        <p class="mo-wh__text">Un corte de pelo, el cuidado de tu piel o una pausa para un masaje. <strong>Un lugar para vos.</strong></p>
        <p>En General Alvear reunimos estética facial y corporal, peluquería unisex y belleza de manos y pies en un mismo espacio.</p>
        ${line('#experiencias','Conocé las experiencias')}
      </div>
    </div>
  </section>`
}

const universos=experiencias.map(e=>({
  ...e,alt:fotos[e.foto].alt,url:urlExperiencia(e),
  ejemplos:e.seleccion.map(id=>carta.find(s=>s.id===id)).map(s=>({nombre:s.nombre,url:catLink('tratamiento',s.slug)}))
}))
function showcase(){
  const first=universos.find(e=>e.foto==='cabello')
  return `<section class="paper showcase" id="experiencias">
    <div class="wrap">
      <h2>El arte de <em>cuidarte.</em></h2>
      <div class="universes" role="group" aria-label="Elegí una experiencia">
        ${universos.map((e,i)=>`<button data-choice="${i}" aria-pressed="${e===first}"><span>${num(i+1)}</span>${e.nombre}${arrow}</button>`).join('')}
      </div>
      <div class="swap showcase-art">${photo(first.foto,'(max-width:680px) 100vw, 35vw')}</div>
      <div class="showcase-description">
        <div class="selection" aria-live="polite" aria-atomic="true">
          <h3>${first.titulo}</h3>
          <p>${first.descripcion}</p>
          <div class="samples">${first.ejemplos.map(s=>`<a href="${s.url}">${s.nombre}</a>`).join('')}</div>
        </div>
        ${line(first.url,'Ver tratamientos','explore')}
        ${external('whatsapp','Consultar por WhatsApp'+out)}
      </div>
    </div>
  </section>`
}
const carouselControls=(label)=>`<button aria-label="${label} anterior" data-step="-1">${arrow}</button><button aria-label="${label} siguiente" data-step="1">${arrow}</button>`
function sculpture(){
  return `<section class="petal dark" id="flor">
    <div class="wrap">
      <h2>Cada pétalo,<br> <em>una experiencia.</em></h2>
      <div class="sculpture" aria-hidden="true">
        ${photo('cala','(max-width:680px) 99vw, 70vw')}
        <div class="petal-window swap">${photo('mirada','(max-width:680px) 120vw, 75vw')}</div>
      </div>
      <div class="flower-choice">
        <div class="controls">${carouselControls('Experiencia')}<span class="counter">01 / 08</span></div>
        <p aria-live="polite">Mirada</p>
        ${line(universos[1].url,'Explorá esta experiencia')}
      </div>
    </div>
  </section>`
}

function details(){
  const chapters=[['mirada','El trazo de una ceja'],['manos','El brillo del esmalte'],['cabello','La luz entre las ondas']]
  return `<section class="paper macro" id="detalles" data-moment="photo-chapters">
    <div class="wrap mo-ph">
      <h2 class="mo-ph__head">La belleza está en <em>los detalles.</em></h2>
      <ol class="mo-ph__list">${chapters.map(([key,label])=>`<li class="mo-ph__ch">
        <div class="mo-ph__pic">${photo(key,'92vw')}</div>
        <h3>${label}</h3></li>`).join('')}</ol>
    </div>
  </section>`
}

function technology(){
  return `<section class="dark tech" id="tecnologia">
    <div class="wrap">
      <div class="tech-image">${photo('cristal','(max-width:680px) 98vw, 48vw')}</div>
      <h2>Cuidado <em>y tecnología.</em></h2>
      <div class="tech-text">
        <p>Explorá las opciones por zona o consultá con CALA qué tratamiento es adecuado para vos.</p>
        <div class="tech-index">${[6,1,5,4,9,10].map(i=>line(catLink('categoria',categorias[i].slug),categorias[i].nombre)).join('')}</div>
        ${external('whatsapp','Consultar con CALA'+out)}
      </div>
    </div>
  </section>`
}

function portal(){
  return `<section class="portal" id="tratamientos">
    <div class="wrap">
      <a class="door" href="${catLink()}">
        <span class="door-art" aria-hidden="true">${photo('pliegue','(max-width:680px) 95vw, 58vw')}${photo('cuerpo','(max-width:680px) 95vw, 58vw')}</span>
        <h2>Descubrí <em>tu momento.</em></h2>
        <span class="enter">Entrá a la carta ${arrow}</span>
      </a>
      ${line(catLink(),'Ver todos los tratamientos')}
    </div>
  </section>`
}
function booking(){
  return `<section class="paper booking" id="turnos">
    <div class="wrap">
      <div class="book-photo">${photo('portada')}</div>
      <h2>Tu momento <em>empieza acá.</em></h2>
      <div class="booking-copy">
        <p>Elegí tu tratamiento y consultá los horarios disponibles en AgendaPro. Ahí podés confirmar tu turno.</p>
        ${reserve()}
        ${external('whatsapp','¿Tenés alguna consulta?'+out)}
      </div>
    </div>
  </section>`
}

function contact(){
  return `<section class="dark contact" id="contacto">
    <div class="wrap">
      <h2>Encontranos <em>en General Alvear.</em></h2>
      <div class="last-flower">${photo('cala','(max-width:680px) 100vw, 55vw')}</div>
      <div class="contact-links">
        ${external('mapa','Google Maps'+out)}
        ${external('whatsapp','WhatsApp · '+negocio.telefono+out)}
        ${external('instagram','Instagram'+out)}
        ${reserve('Reservá en AgendaPro')}
      </div>
      <p>Mendoza, Argentina</p>
    </div>
  </section>`
}

export function landing(){
  const serviceLinks=universos.map((e,i)=>`<a data-image="${e.foto}" href="${e.url}"><span>${num(i+1)}</span>${html(e.nombre)}${arrow}</a>`).join('')
  return documentPage(false,`${header}
  <main id="top" tabindex="-1">
    ${hero()}${introduction()}${showcase()}${sculpture()}${details()}
    ${technology()}${portal()}${booking()}${contact()}
  </main>
  <footer class="end dark"><div class="wrap">
    <nav aria-label="Pie de página">${navItems}</nav>
    <a href="#inicio" class="wordmark">${logo(true,'',true)}</a>
    <div class="end-contact">
      <div><p>Estética integral, belleza y bienestar</p><p>${negocio.lugar}, Argentina</p></div>
      ${external('mapa','Google Maps'+out)}
      ${external('whatsapp','WhatsApp · '+negocio.telefono+out)}
      ${external('instagram','Instagram'+out)}
      ${external('agendapro','AgendaPro'+out)}
    </div>
    <div class="legal">${disclaimer}${line('#inicio','Volver arriba')}</div>
  </div></footer>
  ${panel('menu','Menú',navItems,'perfil')}
  ${panel('servicios','Servicios',serviceLinks,'rostro')}
  ${json(universos)}`)
}
