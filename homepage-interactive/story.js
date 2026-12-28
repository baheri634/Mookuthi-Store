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
 const stories={
 "Athangudi 19": "A little star in blue and green meenakari, made for the stargazer.",
 "Nila 09": "Two golden crescents, one tucked into the other, with a diamond to catch the light.",
 "Kolam 02": "A small reminder of home. The lines of an everyday kolam, traced in softly muted gold.",
 "Kondai 01": "Inspired by a kondai dressed in flowers, this piece gathers ruby, emerald and amethyst around a black star sapphire.",
 "Oviyam 15": "An emerald and a fringe of little pearls recall the deep greens of Ravi Varma’s portraits.",
 "Ninaivu 13": "A cluster of diamonds in yellow gold, shaped to bring a little of the past into the everyday.",
 "Nila 02": "The waning moon in gold, with a single diamond for company.",
 "Kolam 03": "A kolam often begins with a pulli, a single dot. Here, the pattern unfolds around it in miniature.",
 "Athangudi 06": "Blue and white come together in a tiny square mosaic, a nod to the tiles of Athangudi.",
 "Athangudi 46": "Yellow and green meet in a little four-pointed motif, drawn from the colours of Athangudi.",
 "Kolam 06": "Each line tapers as it reaches outwards, like a flower just beginning to open.",
 "Athangudi 08": "Look closely at the coloured faces. What first appears flat begins to look like a stack of tiny cubes.",
 "Kondai 02": "Jasmine woven into a kondai, with the green stems peeping through. Here, diamonds and green frame a dark centre.",
 "Athangudi 18": "Blue and green mirror each other in a pattern borrowed from the colourful homes of Chettinad.",
 "Kolam 05": "Trace the line of this golden kolam. It loops around the circle and brings you back to where you began.",
 "Athangudi 14": "A little piece of a Karaikudi night, with glints of gold against a dark sky.",
 "Kolam 18": "The elaborate kolams drawn outside Tamil homes on auspicious days find their way into this diamond-studded design.",
 "Athangudi 36": "The yellow of a sunny afternoon, the green of a canopy in Karaikudi. Both colours come from Athangudi tiles.",
 "Kondai 04": "A strand of jasmine wound tightly around a neatly tucked kondai, ready for a wedding or a first performance.",
 "Kolam 04": "A study in symmetry. Follow the gold lines from the centre out to the points of this geometric kolam.",
 "Athangudi 21": "The façades of Athangudi lend their reds, greens and whites to this little fan of colour.",
 "Kolam 01": "Soft, rounded corners give this everyday kolam its gentle shape."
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
  scene.querySelector('.lc-jewel img').src=pin.querySelector('img').src
  scene.querySelector('h2').textContent=img.alt
  scene.querySelector('p').textContent=stories[img.alt]||stories[img.alt.split(' ')[0]]
  link.href=pin.href
  link.setAttribute('aria-label','View '+img.alt+' nose pin')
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

