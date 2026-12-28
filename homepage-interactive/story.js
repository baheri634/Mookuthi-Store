const one=s=>document.querySelector(s), all=s=>[...document.querySelectorAll(s)]
const reduce=matchMedia('(prefers-reduced-motion: reduce)')
const touchCards=matchMedia('(hover: none), (pointer: coarse), (max-width:749px)')
function observeCards(){
 const photos=all('.pin-photo')
 if(!('IntersectionObserver' in window))return
 let observer
 function refresh(){
  observer?.disconnect()
  const top=Math.round(innerHeight*.36)
  observer=new IntersectionObserver(entries=>{
   for(const entry of entries)entry.target.classList.toggle('worn',entry.isIntersecting)
  },{rootMargin:'-'+top+'px 0px -'+(innerHeight-top-4)+'px 0px'})
  for(const photo of photos){
   if(touchCards.matches&&!reduce.matches)observer.observe(photo)
   else photo.classList.remove('worn')
  }
 }
 window.addEventListener('resize',refresh)
 touchCards.addEventListener('change',refresh)
 reduce.addEventListener('change',refresh)
 refresh()
}
observeCards()
const menu=one('.header__offcanvas-menu')
all('.header__offcanvas-toggle-link').forEach(b=>b.onclick=e=>{e.preventDefault();setMenu(!menu.classList.contains('open'))})
document.addEventListener('keydown',e=>{if(e.key==='Escape'){if(menu.classList.contains('open'))setMenu(false);document.querySelectorAll('header details[open]').forEach(x=>x.open=false)}})
one('#up').onclick=()=>scrollTo(0,0)
window.onscroll=()=>{one('sticky-header').classList.toggle('header-wrapper--scrolled',scrollY>80);one('#up').hidden=scrollY<300}


function setMenu(open){
 menu.classList.toggle('open',open)
 document.body.style.overflow=open?'hidden':''
 const trigger=one('.header__offcanvas-toggle-link')
 trigger.setAttribute('aria-expanded',open)
 for(const el of all('main,.shopify-section-group-footer-group,#chat,#up'))el.inert=open
 if(open)menu.querySelector('a').focus({preventScroll:true})
 else trigger.focus({preventScroll:true})
}

let review=0
const quotes=all('.reviews figure'),reel=one('.reel-viewport')
all('.reviews button').forEach((b,i)=>b.onclick=()=>{
 review=(review+(i?1:-1)+quotes.length)%quotes.length
 quotes.forEach((q,k)=>q.hidden=k!==review)
 if(!reduce.matches)quotes[review].animate([{opacity:0},{opacity:1}],{duration:400})
})
all('.reel-arrow').forEach((b,i)=>{
 b.disabled=false
 b.onclick=()=>{
 const cards=all('.reel-slide'),dx=cards[1].offsetLeft-cards[0].offsetLeft
 const end=reel.scrollWidth-reel.clientWidth
 let x=reel.scrollLeft+(i?dx:-dx)
 if(i&&reel.scrollLeft>=end-2)x=0
 if(!i&&reel.scrollLeft<2)x=end
 reel.scrollTo({left:x,behavior:reduce.matches?'instant':'smooth'})
 }
})


;(()=>{
 const hero=document.querySelector('.lc'),board=hero.querySelector('.lc-board'),scene=hero.querySelector('.lc-scene'),pic=scene.querySelector('.lc-picture'),back=scene.querySelector('.lc-back'),grid=hero.querySelector('dynamic-grid')
 const still=matchMedia('(prefers-reduced-motion:reduce)')
 let openPin,flight,anim=[],intro,token=0,closing=false,auto=true
 function stopIntro(){
  auto=false
  intro?.forEach(a=>a.cancel())
  hero.querySelector('.lc-glimpse')?.remove()
 }
 const asset=pin=>{
  const img=new Image()
  img.alt=pin.ariaLabel||pin.getAttribute('aria-label')
  img.src=pin.dataset.face
  return img
 }
 const pins=[...board.querySelectorAll('a')]
 async function hint(){
  if(!auto||still.matches||hero.getBoundingClientRect().top<0||document.hidden)return
  const pin=pins.find(x=>x.ariaLabel==='Athangudi 19')||pins[8]
  const glimpse=asset(pin)
  try{await glimpse.decode()}catch{return}
  if(!auto||still.matches||hero.getBoundingClientRect().top<0||document.hidden)return
  const box=pin.getBoundingClientRect(),r=hero.getBoundingClientRect(),size=box.width*2.35
  glimpse.className='lc-glimpse'
  Object.assign(glimpse.style,{width:size+'px',height:size+'px',left:(box.left-r.left+(box.width-size)/2)+'px',top:(box.top-r.top+(box.height-size)/2)+'px'})
  hero.append(glimpse)
  const opts={duration:2450,easing:'ease-in-out'}
  intro=[pin.querySelector('img').animate([{scale:1},{scale:1.31,filter:'brightness(1.14)',offset:.28},{scale:.8,opacity:.08,offset:.5},{scale:1.13,offset:.77},{scale:1}],opts),glimpse.animate([{opacity:0},{opacity:0,offset:.24},{opacity:.94,offset:.5},{opacity:0,offset:.8},{opacity:0}],opts)]
  intro[1].onfinish=()=>glimpse.remove()
 }
 if(document.visibilityState==='visible')setTimeout(hint,2000)
 else document.addEventListener('visibilitychange',()=>setTimeout(hint,2000),{once:true})
 const reduced=()=>{stopIntro();anim.forEach(a=>a.finish())}
 still.addEventListener('change',reduced)
 function restore(){
  if(!openPin)return
  const pin=openPin
  openPin=null;closing=false
  anim.forEach(a=>a.cancel());anim=[]
  flight?.remove();pic.replaceChildren();scene.hidden=true
  grid.inert=board.inert=false
  pin.style.opacity=''
  if(scene.contains(document.activeElement)||document.activeElement===document.body)pin.focus({preventScroll:true})
 }
 function close(){
  ++token
  if(!openPin||closing)return
  closing=true
  if(still.matches||!anim.length)return restore()
  anim.forEach(a=>{a.playbackRate=-1.35;a.play()})
  anim[0].finished.then(restore,()=>{})
 }
 async function reveal(pin){
  stopIntro()
  if(openPin)return
  const request=++token,img=asset(pin)
  pin.setAttribute('aria-busy','true')
  try{await img.decode()}catch{if(request===token)location.assign(pin.href);return}finally{pin.removeAttribute('aria-busy')}
  if(request!==token||!pin.offsetWidth||hero.getBoundingClientRect().bottom<100)return
  openPin=pin
  pin.blur()
  pic.replaceChildren(img)
  scene.querySelector('h2').textContent=img.alt
  scene.querySelector('a').href=pin.href
  scene.hidden=false
  grid.inert=board.inert=true
  back.style.setProperty('--close-y',Math.max(10,document.querySelector('header').getBoundingClientRect().bottom-hero.getBoundingClientRect().top+8)+'px')
  back.focus({preventScroll:true})
  if(still.matches)return
  const r=hero.getBoundingClientRect(),s=pin.querySelector('img').getBoundingClientRect(),b=pic.getBoundingClientRect(),side=Math.max(b.width,b.height)
  const [nx,ny]=pin.dataset.nose.split(',').map(Number)
  const dx=b.left+b.width/2+(nx/200-.5)*side-s.left-s.width/2
  const dy=b.top+b.height/2+(ny/200-.5)*side-s.top-s.height/2
  flight=document.createElement('div');flight.className='lc-fly'
  Object.assign(flight.style,{left:s.left-r.left+'px',top:s.top-r.top+'px',width:s.width+'px',height:s.height+'px'})
  flight.append(pin.querySelector('img').cloneNode())
  hero.append(flight);pin.style.opacity='0'
  const opts={duration:1180,fill:'both',easing:'cubic-bezier(.42,0,.25,1)'}
  const move='translate('+dx+'px,'+dy+'px) scale('+Math.min(.65,side*.14/s.width)+')'
  anim=[scene.animate([{opacity:0},{opacity:.04,offset:.2},{opacity:1,offset:.88},{opacity:1}],opts),
   flight.animate([{transform:'none',opacity:1},{transform:'scale(1.24)',opacity:1,offset:.18},{transform:move,opacity:.65,offset:.73},{transform:move,opacity:0,offset:.86},{transform:move,opacity:0}],opts),
   scene.querySelector('.lc-caption').animate([{opacity:0},{opacity:0,offset:.65},{opacity:1}],opts)]
 }
 pins.forEach(pin=>{
  pin.addEventListener('pointerenter',e=>{if(e.pointerType==='mouse'&&!openPin){asset(pin)}})
  pin.addEventListener('click',e=>{if(e.ctrlKey||e.metaKey||e.shiftKey||e.altKey)return;e.preventDefault();reveal(pin)})
 })
 document.querySelector('.header__offcanvas-toggle-link')?.addEventListener('click',()=>{++token;restore()})
 scene.onclick=e=>{if(!e.target.closest('a'))close()}
 document.addEventListener('keydown',e=>{
  if(e.key==='Escape')close()
  if(openPin&&scene.contains(document.activeElement)&&e.key==='Tab'){e.preventDefault();(document.activeElement===back?scene.querySelector('a'):back).focus({preventScroll:true})}
 })
 let canvasWidth=hero.clientWidth
 window.addEventListener('resize',()=>{if(hero.clientWidth!==canvasWidth){canvasWidth=hero.clientWidth;restore()}})
 new IntersectionObserver(([entry])=>{if(!entry.isIntersecting){++token;restore()}}).observe(hero)
})()

