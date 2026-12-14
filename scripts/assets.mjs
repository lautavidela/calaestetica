import { copyFile, mkdir, readFile, writeFile } from 'node:fs/promises'
import { basename } from 'node:path'
import sharp from 'sharp'
import { vectorize, ColorMode, Hierarchical, PathSimplifyMode } from '@neplex/vectorizer'

for (const folder of ['marca', 'fotos', 'fuentes']) {
  await mkdir('assets/' + folder, {recursive: true})
}

// El perímetro se mide en el PNG de marca. El umbral descarta el ruido del papel.
const original = sharp('referencias/branding/logo_cala.png')
const ink = await original.extract({left:174, top:448, width:910, height:378})
  .resize(1820).grayscale().threshold(128).png().toBuffer()
const paths = await vectorize(ink, {
  colorMode: ColorMode.Binary, hierarchical: Hierarchical.Cutout,
  mode: PathSimplifyMode.Spline, cornerThreshold: 55, spliceThreshold: 45,
  filterSpeckle: 3, lengthThreshold: 7, maxIterations: 4, pathPrecision: 2,
  colorPrecision: 6, layerDifference: 16
})
const content = paths.slice(paths.indexOf('<path'), paths.lastIndexOf('</svg>'))
const mark = (viewBox, color) => '<svg xmlns="http://www.w3.org/2000/svg" viewBox="' + viewBox + '" fill-rule="evenodd">' +
  content.replace(/fill="[^"]+"/g, 'fill="' + color + '"') + '</svg>'
for (const [name, color] of [['cala','#070605'],['cala-blanco','#ffffff']]) {
  await writeFile('assets/marca/' + name + '.svg', mark('0 0 1820 756',color))
}
// Favicon recortado en la L con su flor.
const favicon = mark('948 0 404 564','#15120f').replace('viewBox="948 0 404 564">','viewBox="869 -8 580 580">')
await writeFile('assets/marca/flor.svg',favicon)

const families = [
  ['@fontsource-variable', 'dm-sans', 'wght', ['normal']],
  ['@fontsource-variable', 'cormorant-garamond', 'wght', ['normal','italic']],
  ['@fontsource', 'italiana', '400', ['normal']],
  ['@fontsource', 'bodoni-moda', '400', ['normal','italic']]
]
for (const [scope, family, weight, styles] of families) {
  const dir = 'node_modules/' + scope + '/' + family
  await copyFile(dir + '/LICENSE', 'assets/fuentes/' + family + '.txt')
  for (const style of styles) {
    const path = dir + '/files/' + family + '-latin-' + weight + '-' + style + '.woff2'
    await copyFile(path, 'assets/fuentes/' + family + '-' + style + '.woff2')
  }
}

const prompts = JSON.parse(await readFile('arte/prompts.json','utf8'))
const { fotos } = JSON.parse(await readFile('datos/cala.json','utf8'))
for (const [name, {original}] of Object.entries(fotos)) {
  const prompt = prompts[basename(original,'.png')]
  const widths = name === 'portada' ? [1672] : [320, 640, 1024]
  for (const width of widths) {
    const output = 'assets/fotos/' + name + '-' + width + '.webp'
    await sharp(original)
      .resize({width, withoutEnlargement:true})
      .withExif({IFD0:{ImageDescription:prompt, Software:'OpenAI ImageGen'}})
      .webp({quality: width > 700 ? 88 : 83, effort:5}).toFile(output)
  }
}
