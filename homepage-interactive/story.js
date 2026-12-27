const one=s=>document.querySelector(s), all=s=>[...document.querySelectorAll(s)]
const wheel=one('.wheel'),rotor=one('.spindle'),pins=all('.spindle button'),photos=all('.portrait img')
let step=0,drag
function select(n){
 step=n
 const i=(step%4+4)%4,p=pins[i],slug=p.dataset.slug
 rotor.style.transform='rotate('+(-90*step)+'deg)'
 pins.forEach((b,k)=>{b.firstElementChild.style.rotate=(90*step)+"deg";b.setAttribute('aria-pressed',k===i);photos[k].classList.toggle('chosen',k===i)})
 one('.heart span').textContent='0'+(i+1)+' / 04'
 one('.caption h2').textContent=p.getAttribute('aria-label')
 one('.caption p').textContent=p.dataset.line
 one('.caption a').href='https://mookuthi.com/collections/'+slug
 one('.caption a').textContent='Explore '+slug[0].toUpperCase()+slug.slice(1)+' ↗'
}
pins.forEach((b,i)=>b.onclick=e=>{if(!e.detail)select(step+((i-step)%4+5)%4-1)})
all('.instructions button').forEach((b,i)=>b.onclick=()=>select(step+(i?1:-1)))
wheel.onkeydown=e=>{if(['ArrowLeft','ArrowRight'].includes(e.key)){e.preventDefault();select(step+(e.key==='ArrowLeft'?-1:1))}}
wheel.onpointerdown=e=>{
 if(!e.isPrimary||e.button!==0)return
 const r=wheel.getBoundingClientRect()
 drag={pin:pins.indexOf(e.target.closest('button')),x:e.clientX,y:e.clientY,cx:r.x+r.width/2,cy:r.y+r.height/2,id:e.pointerId,delta:0}
}
wheel.onpointermove=e=>{
 if(!drag||drag.id!==e.pointerId)return
 const {x,y,cx,cy}=drag
 if(!drag.active&&Math.hypot(e.clientX-x,e.clientY-y)<9)return
 wheel.setPointerCapture(e.pointerId);drag.active=true
 const angle=(a,b)=>Math.atan2(b-cy,a-cx)*180/Math.PI
 drag.delta=(angle(e.clientX,e.clientY)-angle(x,y)+540)%360-180
 if(Math.abs(y-cy)<35)drag.delta=(e.clientX-x)*.65
 rotor.style.transition='none'
 if(!matchMedia('(prefers-reduced-motion: reduce)').matches)rotor.style.transform='rotate('+(-90*step+drag.delta)+'deg)'
}
wheel.onpointerup=e=>{
 if(drag && !drag.active && drag.pin>=0)select(step+((drag.pin-step)%4+5)%4-1)
 if(drag?.active)selectAfterDrag(Math.abs(drag.delta)>16?Math.sign(drag.delta)*Math.max(1,Math.round(Math.abs(drag.delta)/90)):0)
 drag=null
}
function selectAfterDrag(d){rotor.style.transition='';select(step-d)}
wheel.onpointercancel=()=>{drag=null;selectAfterDrag(0)}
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
