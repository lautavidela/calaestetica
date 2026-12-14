import data from '../datos/cala.json' with { type: 'json' }

const { negocio, experiencias, categorias } = data
const servicios = new Map(categorias.flatMap(c => c.servicios.map(s => [s.id, s.nombre])))
const ubicacion = negocio.lugar
const links = { ...negocio, whatsapp: negocio.whatsapp + '?text=' + encodeURIComponent(negocio.mensaje) }
const external = (id, content, cls = 'link') =>
  `<a class="${cls}" href="${links[id]}" target="_blank" rel="noopener noreferrer">${content}</a>`

const svg = (drawing, w = 24, h = 24) =>
  `<svg aria-hidden="true" focusable="false" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" fill="none" stroke="currentColor" stroke-width="1.45" stroke-linecap="round" stroke-linejoin="round">${drawing}</svg>`
const arrow = svg('<path d="M1 9h32m-7-7 7 7-7 7"/>',35,18)
const outward = svg('<path d="M4 13 13 4M4 4h9v9"/>',17,17)
const back = svg('<path d="M21 12H3m7-7-7 7 7 7"/>')
const pin = svg('<path d="M20 10c0 5.5-8 12-8 12S4 15.5 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.8"/>')
const grid = svg('<path d="M2 2h7v7H2zm13 0h7v7h-7zM2 15h7v7H2zm13 0h7v7h-7z"/>')
const plus = svg('<path d="M4 12h16M12 4v16"/>')
const close = svg('<path d="M4 4l16 16M20 4 4 20"/>')
const number = n => String(n).padStart(2, '0')
const address = external('mapa', pin + `<span>${ubicacion}</span>`, 'location link')
const socials = `<div class="socials">${external('instagram','Instagram' + outward)}${external('whatsapp','WhatsApp' + outward)}</div>`
const reserve = (label='Reservá tu turno') => external('agendapro', label + outward, 'btn btn--primary')
const category = key => experiencias.find(c => c.foto === key)
const sample = key => category(key).seleccion.map(id => servicios.get(id))
const logo = dark => `<img class="logo" src="assets/marca/cala${dark ? '-blanco':''}.svg" width="182" height="76" alt="CALA Beauty &amp; Spa">`
const photo = (key, sizes, extra = '') => {
  const alt = key === 'cala' ? 'Una cala blanca iluminada sobre fondo negro' : category(key).alt
  const base = 'assets/fotos/' + key
  return `<img data-source="stand-in" data-subject="${key}" alt="${alt}" width="1024" height="1536" src="${base}-640.webp"
    srcset="${base}-320.webp 320w, ${base}-640.webp 640w, ${base}-1024.webp 1024w" sizes="${sizes}" ${extra}>`
}
const offers = key => `<h2>${category(key).nombre}</h2><ul>${sample(key).map(n=>`<li>${n}</li>`).join('')}</ul>`
const trigger = (text, cls='link') => `<button type="button" class="${cls}" data-open aria-haspopup="dialog">${text}</button>`
const skip = '<a class="skip-link" href="#top">Saltar al contenido</a>'

export const pages = [
  ['index','Propuestas web',null,'rostro','#faf9f6'],
  ['belleza','La belleza','de ser vos.','rostro','#29170e'],
  ['esencia','Florecé en','tu esencia.','cala','#030303'],
  ['momento','Un momento.','Para vos.','cabello','#f5efe7']
]

function selector() {
  return `${skip}<header class="mast wrap">
    <h1 class="caps">${grid}Propuestas web</h1>
    ${logo(false)}
    ${address}
  </header>
  <main id="top" class="covers wrap" tabindex="-1">
    ${pages.slice(1).map(([file,a,b,key],i)=>`<a href="${file}.html" class="cover cover-${file}" aria-label="Ver propuesta ${i+1}. ${a} ${b}">
      ${photo(key,'(max-width: 680px) 100vw, (max-aspect-ratio: 1/1) 65vw, 45vw','fetchpriority="high"')}
      <span class="folio">${number(i+1)}</span>
      <span class="cover-copy">
        <span class="cover-title">${a}<em>${b}</em></span>
        <span class="view caps">Ver propuesta ${arrow}</span>
      </span>
    </a>`).join('')}
  </main>
  ${footer(true)}`
}

function footer(index = false) {
  const tag = index ? 'footer' : 'div'
  return `<${tag} class="credits${index ? ' wrap' : ''}">
    ${index ? '' : address}
    <small>${index ? 'Propuesta web' : 'Demo'} no oficial <span>·</span> Imágenes conceptuales</small>
    ${socials}
  </${tag}>`
}

function header(dark) {
  return `<header class="nav"><div class="mast wrap">${skip}
    <a class="return link" href="index.html">${back}Propuestas</a>
    ${logo(dark)}
    ${trigger('Servicios' + plus,'services link')}
  </div></header>`
}

function options(keys, type, initial) {
  return `<div class="options ${type}" role="group" aria-label="Elegí tu experiencia">
    ${keys.map((key,i) => {
      const {nombre} = category(key)
      const label = type === 'universes' ? key[0].toUpperCase()+key.slice(1) : nombre
      return `<button type="button" data-key="${key}" aria-pressed="${key===initial}">
        ${type==='universes' ? '' : `<span aria-hidden="true" class="num">${number(i+1)}</span>`}
        <span>${label}</span>${type==='universes' ? '' : arrow}
      </button>`
    }).join('')}
  </div>`
}

const keys = experiencias.map(c=>c.foto)
function dialog() {
  return `<dialog aria-labelledby="services-title">
    <div class="showcase">
      <div class="dialog-visual swap"></div>
      <div class="dialog-body">
        <div class="dialog-top">
          <h2 id="services-title">Servicios de CALA</h2>
          <button type="button" aria-label="Cerrar servicios" data-close autofocus>${close}</button>
        </div>
        <div class="dialog-list">
        ${experiencias.map(({foto,nombre})=>`<button type="button" data-key="${foto}" aria-pressed="false">
          <span>${nombre}</span>${arrow}
          <span class="examples">${sample(foto).join(' · ')}</span>
        </button>`).join('')}
        </div>
        <div class="dialog-actions">${reserve()}${external('whatsapp','WhatsApp' + outward)}</div>
      </div>
    </div>
  </dialog>`
}

function belleza() {
  return `<div class="layer portrait swap" data-moment="picture-develops">
    <img src="assets/fotos/portada-1672.webp" fetchpriority="high" width="1672" height="941" data-source="stand-in" data-subject="rostro" alt="Retrato a contraluz con los ojos cerrados y un mechón sobre el rostro">
  </div>
  <div class="wrap composition">
    <h1 data-enter-whole><span>La <em>belleza</em></span> <span>de ser <em>vos.</em></span></h1>
    <div class="portrait-book">
      <p>Estética integral y bienestar <br>en General Alvear.</p>
      ${reserve('Reservá tu momento')}
    </div>
    <div class="portrait-nav">
      ${options(['rostro','cabello','manos','cuerpo'],'universes','rostro')}
      <div class="portrait-detail" aria-live="polite" aria-atomic="true">
        <p>${sample('rostro').join(' · ')}</p>
      </div>
    </div>
    ${footer()}
  </div>`
}

function esencia() {
  return `<div class="bloom" aria-hidden="true">
    ${photo('cala','(max-width: 760px) 96vw, 70vh','fetchpriority="high"')}
    <div class="glimpse">${photo('rostro','(max-width: 760px) 96vw, 70vh','fetchpriority="low"')}</div>
  </div>
  <div class="wrap composition">
    <h1 data-enter-whole><span>Florecé</span> <span><i>en tu</i> esencia.</span></h1>
    <div class="botanical-book">
      <p>Estética integral, belleza<br>y bienestar en General Alvear.</p>
      ${reserve()}
    </div>
    ${trigger(`<span class="bud">${photo('cuerpo','96px')}</span><span>Descubrí tu momento</span>${arrow}`,'discover')}
    ${footer()}
  </div>`
}

function momento() {
  return `<div class="wrap composition">
    <h1 data-enter-whole>Un momento. <em>Para vos.</em></h1>
    <div class="experience-list">
      <p class="caps">Elegí tu experiencia</p>
      ${options(keys,'experience','cabello')}
    </div>
    <div class="spread">
      <div class="main-photo swap" data-moment="picture-develops">
        ${photo('cabello','(max-width:720px) 65vw, 36vw','fetchpriority="high"')}
      </div>
      <div class="inset-photo swap">${photo('manos','(max-width:680px) 45vw, (max-width:960px) 19vw, 26vw')}</div>
    </div>
    <div class="appointment">
      <div class="selection" aria-live="polite" aria-atomic="true">${offers('cabello')}</div>
      ${reserve()}
    </div>
    <p class="place-line">Estética integral y bienestar</p>
    ${footer()}
  </div>`
}

export function render([file, a, b, key, color]) {
  const title = [a,b].filter(Boolean).join(' ') + ' | ' + negocio.nombre
  const desc = 'Propuesta web no oficial de estética integral y bienestar en ' + ubicacion + '. Imágenes conceptuales.'
  const content = {belleza, esencia, momento}[file]
  const index = file==='index'
  const current = file==='momento' ? 'cabello' : 'rostro'
  return `<!doctype html>
<html lang="es-AR" data-type="place" data-radius="sharp" data-buttons="arrow" data-motion="live">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
  <meta name="robots" content="noindex,nofollow,noarchive,noimageindex">
  <meta name="page-type" content="place">
  <meta name="page-kind" content="place">
  <meta name="site-kind" content="other">
  <title>${title}</title>
  <meta name="description" content="${desc}">
  <meta name="theme-color" content="${color}">
  <meta property="og:title" content="${title}">
  <meta property="og:description" content="${desc}">
  <meta property="og:type" content="website">
  <meta property="og:image" content="assets/fotos/${key}-1024.webp">
  <meta name="twitter:card" content="summary_large_image">
  <link rel="icon" type="image/svg+xml" href="assets/marca/flor.svg">
  <link rel="stylesheet" href="assets/motion/motion.css">
  <link rel="stylesheet" href="assets/cala.css">
  ${index?'':`<script>document.documentElement.classList.add('m-enter');setTimeout(()=>document.documentElement.classList.add('m-enter-done'),700)</script>
  <script defer src="assets/cala.js"></script>`}
</head>
<body class="${file}" data-current="${current}">
  ${index ? selector() : `${header(file!=='momento')}
  <main id="top" tabindex="-1">
    <section class="hero" data-enter>
      ${content()}
    </section>
  </main>
  ${dialog()}
  <script type="application/json" id="experiences">${JSON.stringify(experiencias.map(({foto,nombre,alt})=>({foto,nombre,alt,items:sample(foto)})))}</script>`}
</body>
</html>`
}
