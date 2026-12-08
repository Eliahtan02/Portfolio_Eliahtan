/* Componentes compartidos: header y footer. Edita aquí enlaces y redes. */
const SITE={
  links:[['ilustraciones.html','Illustrations'],['proceso.html','Process'],['contacto.html','Contact']],
  social:[['Tumblr','Tumblr.png','https://eliahtan.tumblr.com'],['X / Twitter','XTwitter.png','https://x.com/Eliahtan_02'],['Instagram','Instagram.png','https://instagram.com/Eliahtan_02']]
};
const here=location.pathname.split('/').pop()||'index.html';
const components={
  header:()=>`<nav class="nav" id="nav"><div class="container nav__inner">
    <a class="nav__logo" href="index.html" aria-label="Inicio"><img src="assets/img/logo.png" alt="Logo" width="56" height="56"></a>
    <button class="nav__toggle" aria-label="Menú" aria-expanded="false"><span></span></button>
    <ul class="nav__links">${SITE.links.map(([h,t])=>`<li><a class="nav__link" href="${h}"${h===here?' aria-current="page"':''}>${t}</a></li>`).join('')}</ul>
  </div></nav>`,
  footer:()=>`<footer class="footer"><div class="container"><div class="footer__row">
    <a class="footer__brand" href="index.html"><img src="assets/img/wordmark-light.webp" alt="Eliahtan" width="1600" height="258" loading="lazy" decoding="async"></a>
    <div class="footer__social">
      ${SITE.social.map(([n,i,u])=>`<a href="${u}" target="_blank" rel="noopener" aria-label="${n}"><img src="assets/img/${i}" alt="${n}" width="132" height="126" loading="lazy" decoding="async"></a>`).join('')}
    </div></div></div></footer>`
};
document.querySelectorAll('[data-component]').forEach(el=>{el.outerHTML=components[el.dataset.component]()});
