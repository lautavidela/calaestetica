import { build } from 'esbuild'
import { cp, mkdir, writeFile } from 'node:fs/promises'
import { landing } from '../src/vistas.mjs'
import { catalogo } from '../src/catalogo.mjs'
import { carta,categorias } from '../src/comun.mjs'
import { strict as assert } from 'node:assert'

assert.equal(new Set(carta.map(s=>s.slug)).size,carta.length)
assert.equal(new Set(categorias.map(c=>c.slug)).size,categorias.length)
await build({
  entryPoints: {sitio:'src/cala.js',carta:'src/carta.js'},outdir:'assets',
  bundle:true,minify:true,target:['chrome105','safari16','firefox109'],external:['./fuentes/*']
})
await mkdir('assets/motion',{recursive:true})
await cp('src/vendor/motion.css','assets/motion/motion.css')
const redirect='<!doctype html><html lang="es-AR"><meta charset="utf-8"><title>CALA Beauty &amp; Spa</title><meta name="robots" content="noindex,nofollow"><meta http-equiv="refresh" content="0;url=index.html"><a href="index.html">Inicio de CALA</a></html>'
for(const dir of ['','dist/']){
  await mkdir(dir+'servicios',{recursive:true})
  await writeFile(dir+'index.html',landing())
  await writeFile(dir+'servicios/index.html',catalogo())
  for(const name of ['esencia','belleza','momento'])await writeFile(dir+name+'.html',redirect)
}
await cp('assets','dist/assets',{recursive:true,filter:file=>!/[\\/]cala\.(js|css)$/.test(file)})
console.log('CALA · index.html y servicios/index.html listos')
