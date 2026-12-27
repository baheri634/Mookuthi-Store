const one=s=>document.querySelector(s), all=s=>[...document.querySelectorAll(s)]
const arc=one('.arc'),pins=all('.arc>button'),photos=all('.portrait img')
const small=matchMedia('(max-width:749px)'),reduce=matchMedia('(prefers-reduced-motion: reduce)')
let step=0,pos=0,frame,drag,w,h,size
const wrap=n=>(n%6+6)%6
function draw(n){
 pos=n
 pins.forEach((pin,i)=>{
  const d=wrap(i-n+3)-3, t=Math.abs(d), a=d*(small.matches?1.03:1.22)
  const x=w*(small.matches?.5+.45*Math.sin(a):-.01+.57*Math.cos(a))
  const y=h*(small.matches?1.085-.775*Math.cos(a):.5+.45*Math.sin(a))
  const scale=1-(small.matches?.53:.68)*Math.min(1,t)
  pin.style.transform='translate('+(x-size/2)+'px,'+(y-size/2)+'px) scale('+scale+')'
  pin.style.opacity=Math.max(0,1-Math.max(0,t-1)*3)
  pin.style.visibility=t>=1.34?'hidden':'visible'
  pin.tabIndex=i===wrap(step)?0:-1
 })
}
function layout(){w=arc.clientWidth;h=arc.clientHeight;size=pins[0].offsetWidth;draw(pos)}
new ResizeObserver(layout).observe(arc)
layout()
function select(n){
 cancelAnimationFrame(frame)
 const focus=pins.includes(document.activeElement)||document.activeElement===arc
 if(focus){arc.tabIndex=-1;arc.focus({preventScroll:true})}
 step=n
 const i=wrap(n),p=pins[i],slug=p.dataset.slug
 pins.forEach((b,k)=>{b.setAttribute('aria-pressed',k===i);photos[k].classList.toggle('chosen',k===i)})
 one('.legend h2').textContent=p.getAttribute('aria-label')
 one('.legend a').href=one('.portrait').href=p.dataset.url
 one('.legend p').textContent=p.dataset.price
 const from=pos,start=performance.now()
 function tick(now){
  const u=reduce.matches?1:Math.min(1,(now-start)/480)
  draw(from+(step-from)*u*u*(3-2*u))
  if(u<1)frame=requestAnimationFrame(tick)
  else if(focus&&document.activeElement===arc)p.focus({preventScroll:true})
 }
 tick(start)
}
pins.forEach((b,i)=>b.onclick=e=>{if(!e.detail&&i===wrap(step))location.assign(b.dataset.url);else if(!e.detail)select(step+wrap(i-step+3)-3)})
all('.arrows button').forEach((b,i)=>b.onclick=()=>select(step+(i?1:-1)))
arc.onkeydown=e=>{
 if(e.altKey||e.ctrlKey||e.metaKey||e.shiftKey)return
 if(!e.key.startsWith('Arrow'))return
 e.preventDefault();select(step+(['ArrowLeft','ArrowUp'].includes(e.key)?-1:1))
}
arc.onpointerdown=e=>{
 if(!e.isPrimary||e.button!==0||e.target.closest('.arrows,a'))return
 arc.setPointerCapture(e.pointerId)
 drag={x:e.clientX,y:e.clientY,id:e.pointerId,pin:pins.indexOf(e.target.closest('button')),delta:0}
}
arc.onpointermove=e=>{
 if(!drag||e.pointerId!==drag.id)return
 if(!e.buttons){drag=null;select(step);return}
 const d=small.matches?drag.x-e.clientX:drag.y-e.clientY
 if(!drag.active&&Math.abs(d)<7)return
 drag.active=true;arc.setPointerCapture(e.pointerId);cancelAnimationFrame(frame)
 drag.delta=Math.max(-1,Math.min(1,d/(small.matches?w*.32:h*.34)))
 if(!reduce.matches)draw(step+drag.delta)
}
arc.onpointerup=e=>{
 if(!drag)return
 const {active,delta,pin}=drag;drag=null
 if(active)select(step+(Math.abs(delta)>.16?Math.sign(delta):0))
 else if(pin===wrap(step))location.assign(pins[pin].dataset.url)
 else if(pin>=0)select(step+wrap(pin-step+3)-3)
}
arc.onpointercancel=()=>{if(drag?.active)select(step);drag=null}
let last=-1000
arc.addEventListener('wheel',e=>{
 const d=Math.sign(e.deltaY)
 if(!d||e.ctrlKey||small.matches||arc.getBoundingClientRect().top>150||arc.getBoundingClientRect().bottom<innerHeight*.65||wrap(step)+d<0||wrap(step)+d>5)return
 e.preventDefault()
 if(performance.now()-last>480){select(step+d);last=performance.now()}
},{passive:false})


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
new IntersectionObserver(([entry])=>document.body.classList.toggle('turn-on',entry.isIntersecting)).observe(arc)

