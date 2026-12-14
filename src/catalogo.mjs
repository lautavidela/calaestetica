import {
  categorias,experiencias,negocio,fotos,external,reserve,logo,icon,back,out,arrow,close,exitButton,skip,json,photo,documentPage,disclaimer,html
} from './comun.mjs'

const search=icon('<circle cx="10" cy="10" r="7"/><path d="m15 15 6 6"/>')
const filters=icon('<path d="M2 7h4m5 0h11M2 17h11m5 0h4"/><circle cx="8.5" cy="7" r="2.5"/><circle cx="15.5" cy="17" r="2.5"/>')
const allCategories=[{slug:'',nombre:'Todos los servicios'},...categorias]
function dropdown(key,label,options){
  return `<label>${label}<select name="${key}">${options.map(([value,name])=>`<option value="${value}">${html(name)}</option>`).join('')}</select></label>`
}
const tools=`<div class="tools">
  <div class="search">${search}<input aria-label="Buscar tratamientos" autocomplete="off" name="q" type="search" placeholder="Buscá un tratamiento"><button type="button" aria-label="Borrar búsqueda" id="erase" hidden>${close}</button></div>
  <div class="select-cat">${dropdown('categoria','Categoría',allCategories.map(c=>[c.slug,c.nombre]))}</div>
  <button type="button" id="filter-button" aria-expanded="false" aria-controls="more">${filters}<span>Filtros</span></button>
  ${dropdown('orden','Ordenar',[['','Por categoría'],['nombre','Nombre A–Z'],['menor','Menor precio'],['mayor','Mayor precio'],['duracion','Menor duración']])}
</div>
<div id="more" hidden>
  ${dropdown('tiempo','Duración máxima',[['','Cualquier duración'],['30','30 min'],['60','1 h'],['90','1 h 30 min'],['120','2 h']])}
  ${dropdown('importe','Precio hasta',[['','Cualquier precio'],...['15000','20000','30000','50000'].map(v=>[v,'$'+Number(v).toLocaleString('es-AR')])])}
  <button type="button" id="clear-extra">Restablecer filtros</button>
</div>
<div class="state">
  <p role="status" aria-live="polite" id="count"></p>
  <button type="button" class="reset" hidden>Ver todos los servicios</button>
</div>`
const detail=`<dialog class="detail" aria-labelledby="detail-title">
  <div class="detail-grid">
    <div class="detail-photo"><img width="640" height="960" alt="" data-source="stand-in"></div>
    <div class="detail-body">
      <div class="detail-head"><h2 id="detail-title"></h2>${exitButton('Cerrar tratamiento')}</div>
      <p id="detail-cat"></p>
      <p class="description"></p>
      <div class="facts"><div><span>Duración</span><strong id="duration"></strong></div><div><span id="price-label">Precio orientativo</span><strong id="amount"></strong></div></div>
      <p class="review"></p>
      <p class="note">Volvé a elegir el servicio en AgendaPro para confirmar el precio y ver los turnos disponibles.</p>
      ${reserve('Reservá en AgendaPro')}
      <a id="ask" class="link" target="_blank" rel="noopener noreferrer">Consultar por WhatsApp${out}</a>
      <small>Demo no oficial · Imagen conceptual</small>
    </div>
  </div>
</dialog>`

export function catalogo(){
  const tabs=allCategories.map(c=>`<button data-cat="${c.slug}" aria-pressed="${!c.slug}">${c.nombre}${arrow}</button>`).join('')
  return documentPage(true,`<header class="top wrap">${skip}
    <a class="return link" href="../index.html">${back}Inicio</a>
    <a href="../index.html">${logo(false,'../')}</a>
    <div>${external('whatsapp','WhatsApp'+out)}${external('agendapro','Reservar'+out)}</div>
  </header>
  <main class="wrap" tabindex="-1" id="top">
    <div class="catalog-head"><h1>Encontrá <em>tu momento.</em></h1>
      <p>Precios orientativos en pesos argentinos, sujetos a confirmación en AgendaPro.</p></div>
    <form role="search" id="search">${tools}</form>
    <div class="catalog-body">
      <aside class="cats"><h2 class="caps">Categorías</h2><div role="group" aria-label="Categorías de AgendaPro">${tabs}</div></aside>
      <div class="list"><div id="results"></div>
        <div id="empty" hidden><h2>Probá otra búsqueda</h2><p>Podés usar menos palabras o quitar los filtros.</p><button class="reset line">Ver todos los servicios${arrow}</button></div>
      </div>
      <aside class="preview">
        <div class="swap">${photo('manos','26vw','loading="lazy"','../')}</div>
        <p>Elegí tu servicio y tu horario en AgendaPro.</p>
        ${reserve()}
        ${external('whatsapp','Consultar por WhatsApp'+out)}
      </aside>
    </div>
    <noscript>Activá JavaScript para buscar en la carta o usá el enlace a AgendaPro.</noscript>
  </main>
  <footer class="bottom wrap">
    ${disclaimer}<a class="link" href="../index.html#experiencias">Volver a experiencias${arrow}</a>
    ${external('whatsapp','WhatsApp'+out)}
  </footer>
  <div class="quick">${external('whatsapp','WhatsApp'+out)}${reserve()}</div>
  ${detail}
  <template id="row"><button type="button" aria-haspopup="dialog" class="row">
    <span class="name"></span><span class="time"></span><span class="price"></span>${arrow}</button></template>
  ${json({categorias,experiencias,negocio,fotos})}`)
}
