export function consulta(negocio, servicio) {
  const mensaje = servicio ? negocio.consulta.replace('{nombre}', servicio.nombre) : negocio.mensaje
  return negocio.whatsapp + '?text=' + encodeURIComponent(mensaje)
}

export const valor = s => s.precioConfirmadoARS ?? s.precioARS
export const precio = s => valor(s) == null ? 'Consultar' : '$' + valor(s).toLocaleString('es-AR')
export function duracion(min) {
  if (min == null) return 'A consultar'
  const h = Math.floor(min/60)
  return [h && h+' h', min%60 && min%60+' min'].filter(Boolean).join(' ')
}
export const normalizar = s => s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase()
  .replace(/[^a-z0-9]+/g,' ').trim()

export function crearCarta({categorias,experiencias}) {
  return categorias.flatMap(cat=>cat.servicios.filter(s=>s.publicacion.startsWith('demo')).map(s=>{
    const universos = experiencias.filter(e=>e.categorias.includes(cat.slug)).map(e=>e.foto)
    const terminos = normalizar([s.nombre,cat.nombre,s.descripcion,...cat.relacionados].join(' '))
    return {...s,categoria:cat.slug, grupo:cat.nombre, foto:s.foto||cat.foto, universos, terminos}
  }).sort((a,b)=>a.orden-b.orden))
}

export function filtrar(carta, {categoria, universo, q='', tiempo, importe, orden}) {
  const tokens = normalizar(q).split(' ')
  const resultados = carta.filter(s=>{
    if(categoria && s.categoria!==categoria || universo && !s.universos.includes(universo)) return false
    if(tiempo && (s.duracionMin==null || s.duracionMin>Number(tiempo))) return false
    if(importe && (valor(s)==null || valor(s)>Number(importe))) return false
    return tokens.every(word=>s.terminos.includes(word))
  })
  if(orden==='nombre') resultados.sort((a,b)=>a.nombre.localeCompare(b.nombre,'es'))
  if(orden==='menor'||orden==='mayor') {
    const sign=orden==='menor'?1:-1
    resultados.sort((a,b)=>(valor(a)*sign || Infinity)-(valor(b)*sign || Infinity))
  }
  if(orden==='duracion') resultados.sort((a,b)=>(a.duracionMin??Infinity)-(b.duracionMin??Infinity))
  return resultados
}
