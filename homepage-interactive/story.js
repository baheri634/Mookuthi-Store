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
