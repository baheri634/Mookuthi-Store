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
'The patterned tiles of Athangudi in Chettinad find a smaller home here. Look closely at the stars inside the petals.']
let current=0
function show(i){
 current=i
 choices.forEach((b,j)=>b.setAttribute('aria-pressed',i===j))
 const name=choices[i].textContent
 for(const id of ['portrait','piece']){
  const img=one('#'+id)
  img.src=name.toLowerCase()+(id==='portrait'?'-portrait':'')+'.webp'
  img.alt=name+(id==='portrait'?' worn on the nose':' gold nose ornament')
  if(!reduce.matches)img.animate([{opacity:.45},{opacity:1}],{duration:380})
 }
 one('.detail h3').textContent=name
 one('#story').textContent=stories[i]
}
choices.forEach((b,i)=>b.onclick=()=>show(i))
one('.next').onclick=()=>show((current+1)%3)
let start
one('#portrait').onpointerdown=e=>start=e.clientX
one('#portrait').onpointerup=e=>{
 if(Math.abs(e.clientX-start)>40)show((current+(start>e.clientX?1:2))%3)
}
