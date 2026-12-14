import data from '../datos/cala.json' with {type:'json'}
import {consulta,crearCarta} from './modelo.mjs'
export const {negocio, fotos, categorias, experiencias} = data
export const carta = crearCarta(data)
export const num = n=>String(n).padStart(2,'0')
export const catLink = (key='',value='')=>'servicios/index.html'+(key?'#'+new URLSearchParams({[key]:value}):'')
export const urlExperiencia = exp=> exp.categorias.length===1 ? catLink('categoria',exp.categorias[0]) : catLink('universo',exp.foto)
export const html = s=>String(s).replaceAll('&','&amp;').replaceAll('"','&quot;').replaceAll('<','&lt;').replaceAll('>','&gt;')
export const json = obj=>`<script type="application/json" id="contenido">${JSON.stringify(obj).replaceAll('<','\\u003c')}</script>`
export const icon = (d,w=24,h=24)=>`<svg aria-hidden="true" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" fill="none" stroke="currentColor" stroke-width="1.35" stroke-linecap="round" stroke-linejoin="round">${d}</svg>`
export const arrow = icon('<path d="M1 9h32m-7-7 7 7-7 7"/>',35,18)
export const out = icon('<path d="M4 13 13 4M4 4h9v9"/>',17,17)
export const back = icon('<path d="M21 12H3m7-7-7 7 7 7"/>')
export const plus = icon('<path d="M4 12h16M12 4v16"/>')
export const close = icon('<path d="M4 4l16 16M20 4 4 20"/>')
export const pin = icon('<path d="M20 10c0 5.5-8 12-8 12S4 15.5 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.8"/>')
export const exitButton = label=>`<button type="button" class="dismiss" data-close aria-label="${label}" autofocus>${close}</button>`
export const external = (id,content,cls='link')=>`<a class="${cls}" href="${html(id==='whatsapp'?consulta(negocio):negocio[id])}" target="_blank" rel="noopener noreferrer">${content}</a>`
export const reserve = (label='Reservá tu turno')=>external('agendapro',label+out,'btn btn--primary')
export const logo = (dark=true,path='',lazy=false)=>`<img class="logo" src="${path}assets/marca/cala${dark?'-blanco':''}.svg" width="182" height="76" alt="${html(negocio.nombre)}" ${lazy?'loading="lazy"':''}>`
export const skip = '<a class="skip-link" href="#top">Saltar al contenido</a>'
export const disclaimer = '<small>Demo no oficial <span>·</span> Imágenes conceptuales</small>'
export const line = (href,label,cls='')=>`<a class="line ${cls}" href="${href}">${label}${arrow}</a>`
export function photo(key,sizes='45vw',extra='loading="lazy"',path=''){
  const base = path+'assets/fotos/'+key
  const wide=key==='portada'
  const srcset=wide?'':`srcset="${base}-320.webp 320w, ${base}-640.webp 640w, ${base}-1024.webp 1024w" sizes="${sizes}"`
  return `<img data-source="stand-in" data-subject="${key}" alt="${html(fotos[key].alt)}" width="${wide?1672:1024}" height="${wide?941:1536}" src="${base}-${wide?1672:640}.webp" ${srcset} ${extra}>`
}
export function documentPage(catalog,body){
  const title=(catalog?'Tratamientos':'Florecé en tu esencia.')+' | '+html(negocio.nombre)
  const desc='Estética integral, belleza y bienestar en '+negocio.lugar+'. Propuesta web no oficial.'
  const path=catalog?'../':''
  const bundle=path+'assets/'+(catalog?'carta':'sitio')
  return `<!doctype html>
<html lang="es-AR" data-type="place" data-radius="sharp" data-buttons="arrow" data-motion="live">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="robots" content="noindex,nofollow,noarchive,noimageindex">
  <meta name="page-type" content="place">
  <meta name="page-kind" content="place">
  <meta name="site-kind" content="other">
  <title>${title}</title>
  <meta name="description" content="${desc}">
  <meta name="theme-color" content="${catalog?'#fff':'#000000'}">
  <meta property="og:title" content="${title}">
  <meta property="og:description" content="${desc}">
  <meta property="og:type" content="website">
  <meta property="og:image" content="${path}assets/fotos/cala-1024.webp">
  <meta name="twitter:card" content="summary_large_image">
  <link rel="icon" type="image/svg+xml" href="${path}assets/marca/flor.svg">
  ${catalog?'':'<link rel="stylesheet" href="assets/motion/motion.css">'}
  <link rel="stylesheet" href="${bundle}.css">
  ${catalog?'':`<script>document.documentElement.classList.add('m-enter');setTimeout(()=>document.documentElement.classList.add('m-enter-done'),700)</script>`}
  <script defer src="${bundle}.js"></script>
</head>
<body class="${catalog?'carta':'esencia'}">
${body}
</body>
</html>`
}
