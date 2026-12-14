import { build } from 'esbuild'
import { cp, mkdir, writeFile } from 'node:fs/promises'
import { pages, render } from '../src/vistas.mjs'

await build({
  entryPoints: {cala:'src/cala.js'},
  outdir:'assets',
  bundle:true,
  minify:true,
  target:['chrome105', 'safari16', 'firefox109'],
  external:['./fuentes/*']
})
await mkdir('assets/motion', {recursive:true})
await cp('src/vendor/motion.css', 'assets/motion/motion.css')
await mkdir('dist',{recursive:true})
for (const page of pages) {
  const file = page[0] + '.html'
  await writeFile(file, render(page))
  await cp(file, 'dist/' + file)
}
await cp('assets', 'dist/assets', { recursive:true })
console.log('CALA · Abrí index.html o dist/index.html')
