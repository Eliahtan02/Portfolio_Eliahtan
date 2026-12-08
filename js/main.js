const nav=document.getElementById('nav');
nav?.querySelector('.nav__toggle').addEventListener('click',e=>{
  const o=nav.classList.toggle('is-open');e.currentTarget.setAttribute('aria-expanded',o)});
// Imágenes reemplazables: si el archivo no existe se muestra el gris del diseño
// Imágenes reemplazables: si el archivo no existe prueba otras extensiones (jpg, png, webp...) y si no, muestra el gris del diseño
const EXTS=['jpg','jpeg','png','webp','avif'];
document.querySelectorAll('.card img').forEach(img=>{
  const tried=new Set();
  const m=(img.dataset.full||img.getAttribute('src')).match(/^(.*)\.(\w+)$/);
  if(m)tried.add(m[2].toLowerCase());
  const f=()=>{
    if(img.dataset.full&&!img.src.endsWith(img.dataset.full)){img.src=img.dataset.full;return}
    const next=m&&EXTS.find(e=>!tried.has(e));
    if(next){tried.add(next);img.src=m[1]+'.'+next;return}
    img.classList.add('is-empty');
  };
  img.addEventListener('error',f); if(img.complete&&!img.naturalWidth)f();
});
// Reveal al scroll
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('is-visible');io.unobserve(e.target)}}),{threshold:.12});
document.querySelectorAll('.reveal').forEach(el=>io.observe(el));
// Pestañas
document.querySelectorAll('[data-tabs]').forEach(g=>{
  const tabs=g.querySelectorAll('.tab');
  tabs.forEach(t=>t.addEventListener('click',()=>{
    tabs.forEach(x=>x.setAttribute('aria-selected',x===t));
    document.querySelectorAll('.gallery').forEach(p=>p.classList.toggle('is-active',p.id===t.dataset.panel));
    document.querySelectorAll('.gallery.is-active .reveal').forEach(el=>el.classList.add('is-visible'));
  }));
});
