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
 let openPin,anim=[],intro,token=0,closing=false,auto=true
 function stopIntro(){
  auto=false
  intro?.forEach(a=>a.cancel())
  hero.querySelector('.lc-glimpse')?.remove()
 }
 const asset=pin=>{
  const img=new Image()
  img.alt=pin.ariaLabel||pin.getAttribute('aria-label')
  img.src=pin.dataset.face||hero.querySelector(".desktop-image").src.replace("width=1500","width=4754")
  return img
 }
 const pins=[...board.querySelectorAll('a')]
 async function hint(){
  if(!auto||still.matches||hero.getBoundingClientRect().top<0||document.hidden)return
  const pin=pins.find(x=>x.ariaLabel==='Nila 02'&&x.offsetWidth)||pins[8]
  const glimpse=asset(pin)
  try{await glimpse.decode()}catch{return}
  if(!auto||still.matches||hero.getBoundingClientRect().top<0||document.hidden)return
  const box=pin.getBoundingClientRect(),r=hero.getBoundingClientRect(),size=box.width*1.8
  glimpse.className='lc-glimpse'
  Object.assign(glimpse.style,{width:size+'px',height:size+'px',left:(box.left-r.left+(box.width-size)/2)+'px',top:(box.top-r.top+(box.height-size)/2)+'px'})
  hero.append(glimpse)
  const opts={duration:2450,easing:'ease-in-out'}
  intro=[glimpse.animate([{opacity:0},{opacity:0,offset:.24},{opacity:.94,offset:.5},{opacity:0,offset:.8},{opacity:0}],opts)]
  intro[0].onfinish=()=>glimpse.remove()
 }
 if(document.visibilityState==='visible')setTimeout(hint,2000)
 else document.addEventListener('visibilitychange',()=>setTimeout(hint,2000),{once:true})
 const reduced=()=>{stopIntro();anim.forEach(a=>a.finish())}
 still.addEventListener('change',reduced)
 const stories={
 "Nila 02": "The waning moon in gold, with a single diamond for company.",
 "Nila 03": "A small cut in the edge of a golden moon makes room for a single point of light.",
 "Nila 04": "A tiny drop of light hangs from the full moon.",
 "Nila 05": "Four points of light mark the corners of a square on a round, golden moon.",
 "Nila 08": "Two golden crescents meet, the smaller one almost slipping out of sight.",
 "Nila 09": "Two golden crescents, one tucked into the other, with a diamond to catch the light.",
 "Nila 10": "Three fine points reach across the face of a golden moon.",
 "Nila 11": "A single point of light sits in the hollow of the crescent.",
 "Ninaivu 03": "Four little loops gather around a bright centre.",
 "Ninaivu 04": "A flower in miniature, each petal outlined in gold.",
 "Ninaivu 05": "Three little stems branch out from a single centre.",
 "Ninaivu 07": "Three petals hang from the meeting point of two fine gold lines.",
 "Ninaivu 08": "Fine lines of gold cross over a cluster of four bright stones.",
 "Ninaivu 09": "A star at the centre, a flower at the edge. Follow the lines to see both.",
 "Ninaivu 12": "Three points of light draw a tiny triangle.",
 "Ninaivu 13": "A cluster of diamonds in yellow gold, shaped to bring a little of the past into the everyday.",
 "Sthapathi 02": "Concentric circles of gold frame a deep red centre.",
 "Sthapathi 03": "Three panels of red come together beneath a tiny golden arch.",
 "Sthapathi 04": "Dark petals alternate with fine gold lines around a single point of light.",
 "Sthapathi 05": "Green leaves open around a series of golden arches, with a flash of red beneath.",
 "Sthapathi 06": "A starburst in red and blue surrounds a golden centre.",
 "Sthapathi 07": "Ridges of gold rise in tiers above a delicate, pointed border.",
 "Vadiviyal 01": "A single golden dot. Look closer to see the texture across its surface.",
 "Vadiviyal 02": "A small square of gold, with the light falling softly across its face.",
 "Vadiviyal 03": "Three straight edges enclose a little patch of textured gold.",
 "Vadiviyal 04": "A little sphere of gold catches the light at its crown.",
 "Vadiviyal 05": "Four planes meet at a point, turning a square into a tiny pyramid.",
 "Vadiviyal 06": "A triangle in gold, folded into faces of light and shade.",
 "Vadiviyal 07": "Look for the circles among the squares. Each catches the light a little differently.",
 "Vadiviyal 08": "A pair of golden spheres nestles between a diamond shape and a triangle.",
 "A circle in gold": "Four little curves cut into the edge of a golden disc.",
 "A touch of pink": "A deep pink centre peeks out from a tiny flower of gold.",
 "A crescent in bloom": "Look beneath the crescent for a row of little flowers and three golden drops.",
 "A little pendant": "A single bright drop hangs just below a cluster of petals.",
 "A sliver of moon": "A little point of light rests at the tip of a golden crescent.",
 "A point of light": "Four curves along the rim echo the little circle at the centre."
}
 const paper=scene.querySelector('.lc-paper'),link=scene.querySelector('.lc-go')
 function animatePanel(enter){
  const soft=still.matches, duration=soft?210:enter?620:360
  const ease=enter?'cubic-bezier(.2,.65,.22,1)':'cubic-bezier(.4,0,.5,1)'
  const run=(el,frames)=>el.animate(frames,{duration,easing:ease,fill:'both'})
  const from=enter?0:parseFloat(getComputedStyle(scene).opacity)
  const start=enter?'translateY(14px) scale(.953)':getComputedStyle(scene).transform
  anim.forEach(a=>a.cancel())
  anim=[run(scene,soft?[{opacity:from},{opacity:enter?1:0}]:[
   {opacity:from,transform:start},{opacity:enter?1:0,transform:enter?'none':'translateY(6px) scale(.98)'}
  ])]
  if(enter&&!soft){
   anim.push(run(pic.firstChild,[{transform:'scale(1.055)'},{transform:'scale(1)'}]))
   for(const child of paper.querySelectorAll('h2,p,.lc-go'))anim.push(run(child,[{opacity:0,transform:'translateY(8px)'},{opacity:1,transform:'none'}]))
  }
  return anim[0].finished
 }
 function close(){
  ++token
  if(closing||!scene.open)return
  closing=true
  scene.classList.remove('lc-shown')
  animatePanel(false).then(()=>{
   scene.close()
   anim.forEach(a=>a.cancel());anim=[]
   pic.replaceChildren()
   if(openPin?.offsetWidth)openPin.focus({preventScroll:true})
   openPin=null;closing=false
  },()=>{})
 }
 async function reveal(pin){
  stopIntro()
  if(scene.open)return
  const request=++token,img=asset(pin)
  pin.setAttribute('aria-busy','true')
  try{await img.decode()}catch{if(request===token)location.assign(pin.href);return}finally{pin.removeAttribute('aria-busy')}
  if(request!==token||!pin.offsetWidth||hero.getBoundingClientRect().bottom<100)return
  openPin=pin
  pic.replaceChildren(img)
  const detail=!!pin.dataset.detail
  scene.classList.toggle('lc-detail',detail)
  scene.style.setProperty('--spot',pin.dataset.detail||'center')
  if(!detail)scene.querySelector('.lc-jewel img').src=pin.dataset.product
  link.firstChild.nodeValue=detail?'Explore the range ':'View nose pin ' 
  scene.querySelector('h2').textContent=img.alt
  scene.querySelector('p').textContent=stories[img.alt]||stories[img.alt.split(' ')[0]]
  link.href=pin.href
  link.setAttribute('aria-label',detail?'Explore the range':'View '+img.alt+' nose pin')
  scene.showModal()
  scene.getBoundingClientRect()
  scene.classList.add('lc-shown')
  animatePanel(true).catch(()=>{})
 }
 pins.forEach(pin=>{
  pin.addEventListener('pointerenter',e=>{if(e.pointerType==='mouse'&&!openPin)asset(pin)})
  pin.addEventListener('click',e=>{if(e.ctrlKey||e.metaKey||e.shiftKey||e.altKey)return;e.preventDefault();reveal(pin)})
 })
 back.onclick=close
 scene.addEventListener('cancel',e=>{e.preventDefault();close()})
 scene.addEventListener('click',e=>{if(e.target===scene)close()})
 document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!scene.open)++token})
})()

