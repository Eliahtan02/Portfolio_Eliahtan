/* Lightbox / galerías. Cada grupo navega solo entre sus propias imágenes. */
(()=>{
  const GROUPS=[
    {sel:'.featured__grid',item:'.featured__item',cap:'.featured__info'}, // Inicio
    {sel:'.gallery',item:'.card'},                                          // Illustrations: Digital / Traditional
    {sel:'.process__grid',item:'.card'}                                     // Process
  ];
  const lb=document.createElement('div');
  lb.className='lb';lb.setAttribute('role','dialog');lb.setAttribute('aria-modal','true');lb.setAttribute('aria-label','Image viewer');
  lb.innerHTML=`<span class="lb__count"></span>
    <button class="lb__btn lb__close" aria-label="Close">&times;</button>
    <button class="lb__btn lb__prev" aria-label="Previous">&#8249;</button>
    <figure class="lb__fig"><img class="lb__img" alt=""><figcaption class="lb__cap"></figcaption></figure>
    <button class="lb__btn lb__next" aria-label="Next">&#8250;</button>`;
  document.body.appendChild(lb);
  const $=s=>lb.querySelector(s), img=$('.lb__img');
  let items=[],i=0,opener=null;

  const valid=el=>{const im=el.querySelector('img');return im&&!im.classList.contains('is-empty')&&im.getAttribute('src')};
  const show=n=>{
    i=(n+items.length)%items.length;
    const it=items[i];
    img.src=it.src;img.alt=it.alt;
    $('.lb__cap').textContent=it.cap;
    $('.lb__count').textContent=`${i+1} / ${items.length}`;
    [items[(i+1)%items.length],items[(i-1+items.length)%items.length]].forEach(x=>{new Image().src=x.src}); // precarga
  };
  const open=(list,idx,from)=>{
    items=list;opener=from;
    lb.classList.toggle('lb--single',items.length<2);
    show(idx);lb.classList.add('is-open');document.body.classList.add('lb-lock');
    $('.lb__close').focus({preventScroll:true});
  };
  const close=()=>{
    lb.classList.remove('is-open');document.body.classList.remove('lb-lock');img.removeAttribute('src');
    opener?.focus?.({preventScroll:true});
  };

  GROUPS.forEach(g=>document.querySelectorAll(g.sel).forEach(box=>{
    const els=[...box.querySelectorAll(g.item)];
    const build=()=>els.filter(valid).map(el=>{
      const im=el.querySelector('img');
      return{el,src:im.dataset.full||el.getAttribute('href')||im.currentSrc||im.src,alt:im.alt,cap:(g.cap&&el.querySelector(g.cap)?.textContent)||''};
    });
    els.forEach(el=>{
      el.setAttribute('data-lb','');
      if(el.tagName!=='A'){el.tabIndex=0;el.setAttribute('role','button');el.setAttribute('aria-label','Open image')}
      const go=e=>{
        e.preventDefault();
        if(!valid(el))return;
        const list=build();
        open(list,list.findIndex(x=>x.el===el),el);
      };
      el.addEventListener('click',go);
      el.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' ')go(e)});
    });
  }));

  $('.lb__close').addEventListener('click',close);
  $('.lb__prev').addEventListener('click',e=>{e.stopPropagation();show(i-1)});
  $('.lb__next').addEventListener('click',e=>{e.stopPropagation();show(i+1)});
  // clic fuera de la imagen (fondo, margen o texto) cierra; clic sobre la imagen no
  lb.addEventListener('click',e=>{if(e.target===lb||e.target.classList.contains('lb__fig')||e.target.classList.contains('lb__cap'))close()});
  document.addEventListener('keydown',e=>{
    if(!lb.classList.contains('is-open'))return;
    if(e.key==='Escape')close();
    else if(e.key==='ArrowLeft'&&items.length>1)show(i-1);
    else if(e.key==='ArrowRight'&&items.length>1)show(i+1);
    else if(e.key==='Tab'){ // mantiene el foco dentro del visor
      const f=[...lb.querySelectorAll('button')].filter(b=>b.offsetParent);
      const a=document.activeElement,first=f[0],last=f[f.length-1];
      if(e.shiftKey&&a===first){e.preventDefault();last.focus()}
      else if(!e.shiftKey&&a===last){e.preventDefault();first.focus()}
    }
  });
  // deslizar en móvil
  let x0=null,y0=null;
  lb.addEventListener('touchstart',e=>{x0=e.touches[0].clientX;y0=e.touches[0].clientY},{passive:true});
  lb.addEventListener('touchend',e=>{
    if(x0===null||items.length<2)return;
    const dx=e.changedTouches[0].clientX-x0,dy=e.changedTouches[0].clientY-y0;
    if(Math.abs(dx)>50&&Math.abs(dx)>Math.abs(dy)*1.5)show(i+(dx<0?1:-1));
    x0=null;
  });
})();
