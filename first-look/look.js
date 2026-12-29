const one=s=>document.querySelector(s), all=s=>[...document.querySelectorAll(s)]
const reduce=matchMedia('(prefers-reduced-motion: reduce)')
const menu=one('.header__offcanvas-menu')
all('.header__offcanvas-toggle-link').forEach(b=>b.onclick=e=>{e.preventDefault();setMenu(!menu.classList.contains('open'))})
document.addEventListener('keydown',e=>{if(e.key==='Escape'){if(menu.classList.contains('open'))setMenu(false);document.querySelectorAll('header details[open]').forEach(x=>x.open=false)}})
one('#up').onclick=()=>scrollTo(0,0)
window.onscroll=()=>{one('sticky-header').classList.toggle('header-wrapper--scrolled',scrollY>80);one('sticky-header').classList.toggle('sticky-visible',scrollY>80);one('#up').hidden=scrollY<300}


function setMenu(open){
 menu.classList.toggle('open',open)
 document.body.style.overflow=open?'hidden':''
 const trigger=one('.header__offcanvas-toggle-link')
 trigger.setAttribute('aria-expanded',open)
 for(const el of all('main,.shopify-section-group-footer-group,#chat,#up'))el.inert=open
 if(open)menu.querySelector('a').focus({preventScroll:true})
 else trigger.focus({preventScroll:true})
}
const choices=all('.choices button')
const stories=[one('#story').textContent,
'In a courtyard, a kolam takes shape one looping line at a time. Here the line turns back on itself in gold.',
'The patterned tiles of Athangudi in Chettinad find a smaller home here. Look closely at the stars inside the petals.',
'Kondai takes its name from a hair bun. Here, a circle of coloured stones gathers around a dark centre. Notice how the colours frame it.',
'Oviyam means painting. The emerald draws the eye first. Look a little closer at the tiny pearls gathered around it.',
'Look closely at the cluster of diamonds. From a distance, the separate points of light come together like a little flower.',
'Inspired by the architecture of South Indian temples, this design repeats a single motif around the centre. Follow it all the way round.']
const collections=['nila','kolam','athangudi','kondai','oviyam','ninaivu','sthapathi']
let current=0
function show(i){
 current=i
 choices.forEach((b,j)=>b.setAttribute('aria-pressed',i===j))
 const name=choices[i].textContent
 one('.pair').classList.toggle('catalogue',i>=3)
 one('.pair').style.setProperty('--paper',['#faf7f8','#f8f6f7','#faf7f8','#f9fafc'][i]||'#f9f7f8')
 for(const id of ['portrait','piece']){
  const img=one('#'+id)
  const portrait=id==='portrait'
  img.src=name.toLowerCase()+(portrait?'-portrait':'')+(i<3?'.webp':portrait?'.jpg':'.png')
  img.alt=name+(id==='portrait'?' worn on the nose':' gold nose ornament')
  if(!reduce.matches)img.animate([{opacity:.45},{opacity:1}],{duration:380})
 }
 one('.detail h3').textContent=name
 one('#story').textContent=stories[i]
 one('#explore').textContent='Explore '+name
 one('.explore').href='https://mookuthi.com/collections/'+collections[i]
}
choices.forEach((b,i)=>b.onclick=()=>show(i))
one('.next').onclick=()=>show((current+1)%choices.length)
let start
one('#portrait').onpointerdown=e=>start=e.clientX
one('#portrait').onpointerup=e=>{
 if(Math.abs(e.clientX-start)>40)show((current+(start>e.clientX?1:choices.length-1))%choices.length)
}

const form=one('#appointment'), result=one('#result')
const day=form.elements.date, phone=form.elements.phone
const today=()=>new Intl.DateTimeFormat('sv-SE',{timeZone:'Asia/Kolkata'}).format(new Date())
function check(){
 day.min=today()
 const digits=phone.value.replace(/[^0-9]/g,'')
 phone.setCustomValidity(phone.value && (!/^\+?[0-9 ()-]+$/.test(phone.value)||digits.length<7||digits.length>15)?'Enter a phone number with 7 to 15 digits.':'')
 const slot=form.elements.time
 const hour=new Date(Date.now()+19800000).getUTCHours()
 slot.setCustomValidity(day.value===day.min && slot.selectedIndex && slot.selectedIndex+10<=hour?'Choose a later time or another date.':'')
 result.hidden=true
}
check()
form.addEventListener('input',check)
form.addEventListener('change',check)
form.addEventListener('submit',e=>{
 e.preventDefault()
 check()
 if(!form.reportValidity())return
 result.textContent='Preview complete. Your details passed validation. No booking was made and nothing was sent.'
 result.hidden=false
 result.focus()
})

const film = one('.film video')
film.defaultMuted = film.muted = true
film.addEventListener('volumechange', () => { if (!film.muted) film.muted = true })
let inView = false, userPaused = false, autoPlaying = false
function syncFilm() {
  if (!inView || document.hidden || (reduce.matches && autoPlaying)) {
    if (!film.paused) film.pause()
    autoPlaying = false
    return
  }
  if (reduce.matches || userPaused || !film.paused || film.ended) return
  film.muted = true
  autoPlaying = true
  film.play().catch(() => { autoPlaying = false })
}
film.addEventListener('pause', () => {
  if (inView && !document.hidden && !reduce.matches && !film.ended) userPaused = true
  autoPlaying = false
})
film.addEventListener('play', () => { userPaused = false })
document.addEventListener('visibilitychange', syncFilm)
reduce.addEventListener('change', syncFilm)
new IntersectionObserver(([entry]) => {
  inView = entry.isIntersecting && entry.intersectionRatio > 0
  syncFilm()
}, {threshold: [0, 0.01]}).observe(film)

const playback = one('.film-controls button')
const seek = one('.film-controls input')
function reflectPlayback() {
  const playing = !film.paused && !film.ended
  film.parentElement.classList.toggle('playing', playing)
  playback.setAttribute('aria-label', playing ? 'Pause studio film' : 'Play studio film')
  playback.querySelector('path').setAttribute('d', playing ? 'M5 4h5v16H5zM14 4h5v16h-5z' : 'M6 3v18l15-9z')
}
function reflectTime() {
  if (!Number.isFinite(film.duration)) return
  seek.disabled = false
  seek.max = film.duration
  seek.value = film.currentTime
  const label = Math.round(film.currentTime)+' of '+Math.round(film.duration)+' seconds'
  if (seek.getAttribute('aria-valuetext') !== label) seek.setAttribute('aria-valuetext', label)
}
function toggleFilm() {
  userPaused = !film.paused
  autoPlaying = false
  if (userPaused) film.pause()
  else { film.muted = true; film.play().catch(reflectPlayback) }
}
playback.addEventListener('click', toggleFilm)
film.addEventListener('click', toggleFilm)
seek.addEventListener('input', () => {
  film.currentTime = Number(seek.value)
  reflectTime()
})
for (const event of ['play','pause','ended']) film.addEventListener(event, reflectPlayback)
for (const event of ['loadedmetadata','durationchange','timeupdate','seeked']) film.addEventListener(event, reflectTime)
reflectPlayback()
reflectTime()

seek.addEventListener('keydown', event => {
  if (!['ArrowLeft','ArrowRight','ArrowUp','ArrowDown'].includes(event.key)) return
  event.preventDefault()
  const step = ['ArrowLeft','ArrowDown'].includes(event.key) ? -1 : 1
  film.currentTime = Math.max(0, Math.min(film.duration, film.currentTime + step))
  reflectTime()
})
