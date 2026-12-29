const one=s=>document.querySelector(s), all=s=>[...document.querySelectorAll(s)]
const reduce=matchMedia('(prefers-reduced-motion: reduce)')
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

document.addEventListener('click',function(e){
    var o=e.target.closest('.bm-vu [data-opt]');
    if(o){ var g=o.getAttribute('data-opt');
      document.querySelectorAll('.bm-vu [data-opt="'+g+'"]').forEach(function(b){ var on=b===o; b.classList.toggle('on',on); b.setAttribute('aria-pressed',on); });
      return; }
    var ml=e.target.closest('.bm-vu [data-vu-map-load]');
    if(ml){ var box=ml.closest('[data-vu-map]'); var f=document.createElement('iframe'); f.title='Mookuthi Studio location'; f.src=box.getAttribute('data-src').replace(/&amp;/g,'&'); f.setAttribute('style','position:absolute;inset:0;width:100%;height:100%;border:0;'); box.parentNode.appendChild(f); box.remove(); return; }
    var g2=e.target.closest('.bm-vu [data-vu-gal]');
    if(g2){ var t=g2.closest('section').querySelector('.mk-gal-track'); if(!t) return; var s=t.querySelector('.mk-gal-slide'); var w=(s?s.offsetWidth:t.clientWidth*0.8)+18; t.scrollBy({left:(g2.getAttribute('data-vu-gal')==='prev'?-w:w),behavior:'smooth'}); }
  });
  