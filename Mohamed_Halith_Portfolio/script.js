const menu=document.getElementById('menu'),nav=document.getElementById('nav');
document.documentElement.classList.add('js');
const set=o=>{nav.classList.toggle('open',o);menu.setAttribute('aria-expanded',o)};
menu.onclick=()=>set(!nav.classList.contains('open'));
nav.onclick=e=>{if(e.target.tagName==='A')set(false)};
if('IntersectionObserver' in window){
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('show');io.unobserve(e.target)}}),{threshold:0});
document.querySelectorAll('.reveal').forEach(s=>io.observe(s));
}else document.querySelectorAll('.reveal').forEach(s=>s.classList.add('show'));
