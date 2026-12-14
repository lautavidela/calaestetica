import './vendor/motion.js'
import * as motion from './vendor/lib.js'
import develop from './vendor/picture-develops/moment.js'
import './estilos.css'

const body = document.body
const all = selector => [...document.querySelectorAll(selector)]
const find = selector => document.querySelector(selector)
const menu = find('dialog')
const experiences = JSON.parse(find('#experiences').textContent)
const experience = key => experiences.find(x => x.foto === key)
const reduce = matchMedia('(prefers-reduced-motion: reduce)')
const ease = 'cubic-bezier(.22, 1, .36, 1)'

const developed = all('[data-moment]').map(el => develop(el, {look:'film', duration:1200}, motion))
reduce.addEventListener('change', () => {
  if (!reduce.matches) return
  developed.forEach(handle => handle.destroy?.())
  document.getAnimations().forEach(animation => animation.finish())
})

// La imagen anterior sigue visible hasta que el nuevo archivo está decodificado.
// Una selección rápida deja sin efecto las cargas que ya no corresponden.
function changeImage(host, key, size, widescreen = false) {
  const image = new Image()
  const source = 'assets/fotos/' + (widescreen ? 'portada-1672' : key + '-' + size) + '.webp'
  host.dataset.pending = source
  if (host.lastElementChild?.getAttribute('src') === source) return
  image.alt = experience(key).alt
  image.width = widescreen ? 1672 : 1024
  image.height = widescreen ? 941 : 1536
  image.src = source
  image.dataset.subject = key
  image.dataset.source = 'stand-in'
  image.decode().then(() => {
    if (host.dataset.pending !== source) return
    const previous = [...host.children]
    host.append(image)
    if (reduce.matches || !previous.length) {
      previous.forEach(el => el.remove())
      return
    }
    const full = host.classList.contains('portrait')
    const entry = full
      ? {opacity:0, scale:1.06}
      : {clipPath:'inset(100% 0 0)', scale:1.04}
    const anim = image.animate([entry,{opacity:1, clipPath:'inset(0)',scale:1}], {
      duration:full ? 800 : 660, easing:ease
    })
    anim.finished.then(() => previous.forEach(el => el.remove()), () => {})
  }).catch(() => {
    if (host.dataset.pending === source) host.dataset.pending = ''
  })
}

function select(group, key) {
  for (const option of group.querySelectorAll('[data-key]')) {
    option.setAttribute('aria-pressed', String(option.dataset.key === key))
  }
}

function animateText(el) {
  if (!reduce.matches) {
    el.animate([{opacity:0,translate:'0 7px'},{opacity:1,translate:'0 0'}], {duration:470,easing:ease})
  }
}

function updateHero(key) {
  if (key === body.dataset.current) return
  const {nombre, items} = experience(key)
  body.dataset.current = key
  select(find('.options'), key)
  if (find('.portrait')) {
    changeImage(find('.portrait'), key, 1024, key === 'rostro')
    const line = find('.portrait-detail p')
    line.textContent = items.join(' · ')
    animateText(line)
  } else {
    const detail = {rostro:'mirada', mirada:'rostro', manos:'cabello', cabello:'manos',
      laser:'cuerpo', cuerpo:'masajes', masajes:'rostro'}
    changeImage(find('.main-photo'), key, 1024)
    changeImage(find('.inset-photo'), detail[key], 640)
    find('.selection h2').textContent = nombre
    find('.selection ul').replaceChildren(...items.map(name => {
      const li = document.createElement('li')
      li.textContent = name
      return li
    }))
    animateText(find('.selection'))
  }
}

function showService(key) {
  select(menu,key)
  changeImage(find('.dialog-visual'), key, 1024)
}

for (const button of all('[data-open]')) {
  button.addEventListener('click', () => {
    showService(body.dataset.current)
    menu.showModal()
    find('.dialog-body').scrollTop = 0
  })
}
find('[data-close]').addEventListener('click', () => menu.close())
menu.addEventListener('click', e => { if (e.target === menu) menu.close() })

for (const group of all('.options,.dialog-list')) {
  const choices = [...group.querySelectorAll('[data-key]')]
  for (const button of choices) {
    button.addEventListener('click', () => {
      const key = button.dataset.key
      if (menu.contains(button)) showService(key)
      else updateHero(key)
    })
  }
  group.addEventListener('keydown', event => {
    const offset = {ArrowRight:1, ArrowDown:1, ArrowLeft:-1, ArrowUp:-1}[event.key]
    if (!offset && !['Home','End'].includes(event.key)) return
    event.preventDefault()
    const i = choices.indexOf(event.target)
    const next = event.key === 'Home' ? 0 : event.key === 'End' ? choices.length - 1
      : (i + offset + choices.length) % choices.length
    choices[next].focus()
    choices[next].click()
  })
}

const bloom = find('.bloom')
if (bloom && matchMedia('(hover:hover) and (pointer:fine)').matches) {
  body.addEventListener('pointermove', e => {
    if (reduce.matches || menu.open) return
    const x = (e.clientX/innerWidth - .5) * 16
    const y = (e.clientY/innerHeight - .5) * 10
    bloom.style.translate = x + 'px ' + y + 'px'
  }, {passive:true})
  body.addEventListener('pointerleave', () => {bloom.style.translate = 'none'})
}
