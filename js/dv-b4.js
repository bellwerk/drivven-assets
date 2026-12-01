/* drivven batch 4 (2026-12-01): desktop layout system. One page column (1440px + 30px gutters) on every page, car gallery that adapts to few photos */
(function () {
  var d = document, H = d.documentElement;
  var P = 'html:not(.zz_):not(#_#_):not(#_#_):not(#_#_):not(#_#_):not(#_#_) ';
  var css = [
    /* full-bleed promo banner without the scrollbar overflow */
    '~#dv-referral-banner{width:calc(100vw - var(--dvb-sbw,0px))!;margin-left:calc(50% - (100vw - var(--dvb-sbw,0px)) / 2)!}',
    /* page column: wide wrappers are capped so their 30px-margin children line up with the header */
    '@media (min-width:861px){',
    '~.dvb-wrap{max-width:1500px!;margin-left:auto!;margin-right:auto!;box-sizing:border-box!}',
    '~:is(#dv-la2,#dv-vehicle-summary-bar){max-width:none!;width:auto!}',
    '~.drivven-nav-line,~.drivven-breadcrumb-row{max-width:1440px!}',
    /* car gallery: fill the row when a car has only a few photos */
    '~.car-slideshow_container:is([data-dvb-n="0"],[data-dvb-n="1"],[data-dvb-n="2"],[data-dvb-n="3"]){height:clamp(400px,32vw,600px)!;align-items:stretch!}',
    '~.car-slideshow_container:is([data-dvb-n="0"],[data-dvb-n="1"],[data-dvb-n="2"],[data-dvb-n="3"]) .car-single-pic_lightbox{height:100%!;width:100%!;overflow:hidden!}',
    '~.car-slideshow_container:is([data-dvb-n="0"],[data-dvb-n="1"],[data-dvb-n="2"],[data-dvb-n="3"]) .car-single-pic_lightbox img{width:100%!;height:100%!;max-height:none!;object-fit:cover!}',
    '~.car-slideshow_container[data-dvb-n="0"]{grid-template-columns:1fr!}',
    '~.car-slideshow_container[data-dvb-n="0"] .car-pics_slider-wrap{display:none!}',
    '~.car-slideshow_container[data-dvb-n="0"] .car-single-pic_lightbox img{object-fit:cover!}',
    '~.car-slideshow_container:is([data-dvb-n="1"],[data-dvb-n="2"],[data-dvb-n="3"]){grid-template-columns:1fr 1fr!}',
    '~.car-slideshow_container:is([data-dvb-n="1"],[data-dvb-n="2"],[data-dvb-n="3"]) .swiper-wrapper{display:grid!;grid-auto-flow:row!;grid-template-columns:1fr!;grid-template-rows:none!;grid-auto-rows:1fr!;width:100%!;height:100%!;gap:2px!;transform:none!}',
    '~.car-slideshow_container[data-dvb-n="3"] .swiper-wrapper{grid-template-columns:1fr 1fr!}',
    '~.car-slideshow_container[data-dvb-n="3"] .swiper-wrapper>.car-image_slide:first-child{grid-column:1 / -1!}',
    '~.car-slideshow_container:is([data-dvb-n="1"],[data-dvb-n="2"],[data-dvb-n="3"]) :is(.car-pics_slider-wrap,.car-image_slider){height:100%!}',
    '~.car-slideshow_container:is([data-dvb-n="1"],[data-dvb-n="2"],[data-dvb-n="3"]) .car-image_slide{width:100%!;height:100%!;min-height:0!;margin:0!}',
    '~.car-slideshow_container:is([data-dvb-n="1"],[data-dvb-n="2"],[data-dvb-n="3"]) .car-image_slide :is(a,img,.car-image_lightbox-thumbnail){width:100%!;height:100%!;object-fit:cover!}',
    '~.car-slideshow_container:is([data-dvb-n="1"],[data-dvb-n="2"],[data-dvb-n="3"]) :is(.swiper-button-prev,.swiper-button-next,[class*="slider-arrow"],[class*="slider_arrow"]){display:none!}',
    '~#dv-la2-title{max-width:16ch!}',
    '~.dv-vsb-title-wrap>.dvc-sub{flex:0 0 100%!;max-width:68ch!}',
    '~.dvb-wrap.dvb-wrap-card{max-width:1440px!}',
    '~.drivven-footer-wrapper{max-width:1440px!;margin-left:auto!;margin-right:auto!;box-sizing:border-box!}',
    '~#dv-vehicle-summary-bar .dv-vsb-card{box-sizing:border-box!;width:auto!;max-width:none!;margin-left:30px!;margin-right:30px!}',
    '~.dv-vsb-card .dv-vsb-main{width:100%!;max-width:100%!;box-sizing:border-box!;grid-template-columns:minmax(0,1fr) auto!}',
    '~.dv-content-page .dv-content-hero{width:auto!;max-width:none!;margin-left:30px!;margin-right:30px!}',
    '~.dv-content-page .dv-content-stat{justify-self:center!;width:100%!;max-width:760px!;margin-left:auto!;margin-right:auto!;box-sizing:border-box!}',
    '}',
    /* duplicate breadcrumb inside content heroes (the header already has one) */
    '~.dv-content-breadcrumb.dvb-dup{display:none!}',
    /* guide pages: photo credit as a quiet caption, related cards use the new photos */
    '~.dvgi h1,~.dvgi .card h2,~.dvgi .feat h2,~.dvgi .feat p{color:#132023!}',
    '~.dvb-credit{margin:10px 4px 0!;font-size:13px!;line-height:1.4!;color:#5a676b!}',
    '~.dvb-credit a{color:inherit!}',
    '~.dvg-related-item img.dvg-cover{aspect-ratio:16/10!;object-fit:cover!;background:#e5e8f2!}',
    /* whole related card is the link: the title link stretches over the card */
    '~.dvg-related-item{position:relative!;cursor:pointer}',
    '~.dvg-related-item h3 a::after{content:""!;position:absolute!;inset:0!;z-index:2!;border-radius:inherit}',
    '~.dvg-related-item h3 a:focus-visible{outline:none!}',
    '~.dvg-related-item:has(a:focus-visible){outline:2px solid #132023!;outline-offset:3px}',
    '@media (hover:hover) and (prefers-reduced-motion:no-preference){~.dvg-related-item{transition:transform .2s ease,box-shadow .2s ease}~.dvg-related-item:hover{transform:translateY(-3px)!;box-shadow:0 12px 28px rgba(19,32,35,.10)!}}',
  ].join('').split('~').join(P).split('!').join('!important');
  var st = d.createElement('style');
  st.id = 'dv-b4-css';
  st.textContent = css;
  (d.head || H).appendChild(st);

  function sbw() {
    var w = window.innerWidth - H.clientWidth;
    H.style.setProperty('--dvb-sbw', (w > 0 && w < 40 ? w : 0) + 'px');
  }
  function wraps() {
    if (!d.body) return;
    [].slice.call(d.body.children).forEach(function (c) {
      if (/^(SCRIPT|STYLE|LINK|TEMPLATE)$/.test(c.tagName) || c.classList.contains('dvb-wrap')) return;
      var cs = getComputedStyle(c);
      if (cs.position === 'fixed' || cs.position === 'absolute' || cs.display === 'none') return;
      if (c.matches('.w-webflow-badge,.w-lightbox-backdrop,.dvb-backdrop,[id^="drivven-menu"]')) return;
      c.classList.add('dvb-wrap');
      var bg = cs.backgroundImage !== 'none' || (cs.backgroundColor !== 'rgba(0, 0, 0, 0)' && cs.backgroundColor !== getComputedStyle(d.body).backgroundColor);
      if (bg && parseFloat(cs.borderTopLeftRadius) > 0) c.classList.add('dvb-wrap-card');
    });
  }
  function gallery() {
    [].slice.call(d.querySelectorAll('.car-slideshow_container')).forEach(function (g) {
      var n = g.querySelectorAll('.car-image_slide').length;
      g.setAttribute('data-dvb-n', String(Math.min(n, 9)));
    });
  }

  /* guides: real photos for related cards, credit line out of the article body */
  var GP = {
    'location-achat-pret-location-quebec': ['1794208710100-268b669a7bcc', 'Une famille signe un contrat avec un conseiller chez un concessionnaire.'],
    'auto-sans-historique-credit-quebec': ['1794208709831-f5dc46445da7', 'Un couple souriant près d’une voiture, la clé à la main.'],
    'documents-auto-nouvel-arrivant-quebec': ['1581553673739-c4906b5d0de8', 'Un passeport ouvert couvert de tampons sur une table.'],
    'budget-auto-occasion-quebec': ['1644246905181-c3753e9a82bd', 'Une personne fait le plein d’essence de sa voiture.'],
    'inspection-essai-auto-occasion-quebec': ['1794208635114-0e2a78667937', 'Deux hommes examinent le moteur d’une voiture, capot ouvert.'],
    'cote-credit-pret-auto-quebec': ['1648737963059-59ec8e2d50c5', 'Une femme consulte ses finances sur un ordinateur portable, à la maison.'],
    'auto-sans-enquete-credit-quebec': ['1671719367451-7bf05ae9549c', 'Une main tient une clé de voiture devant une voiture grise.'],
    'permis-conduire-etranger-quebec-echange-assurance': ['1646537592641-75a3175e579a', 'Des mains sur le volant pendant la conduite.'],
    'location-achat-financement-2e-3e-chance': ['1756134817344-acaf5d15a1e6', 'Une voiture roule sur une route mouillée bordée de neige.']
  };
  function guides() {
    [].slice.call(d.querySelectorAll('[data-dvg-related-slug]')).forEach(function (a) {
      var g = GP[a.getAttribute('data-dvg-related-slug')], img = a.querySelector('img');
      if (!g || !img || img.getAttribute('data-dvb')) return;
      img.setAttribute('data-dvb', '1');
      img.src = 'https://images.unsplash.com/photo-' + g[0] + '?w=800&h=500&q=75&fm=jpg&fit=crop';
      img.alt = g[1]; img.width = 800; img.height = 500;
    });
    var body = d.getElementById('dvg-cms-body') || d.querySelector('[data-dvg-body]');
    if (body && !d.querySelector('.dvb-credit')) {
      var p = body.querySelector(':scope > p');
      if (p && /^\s*Photo de couverture/i.test(p.textContent)) {
        var hero = d.querySelector('.dvg-article-head, .dvg-hero, [class*="dvg-hero"]');
        p.classList.add('dvb-credit');
        if (hero) hero.parentNode.insertBefore(p, hero.nextSibling);
      }
    }
    var hb = d.querySelector('.drivven-breadcrumb-row');
    if (hb && hb.offsetHeight) [].slice.call(d.querySelectorAll('.dv-content-breadcrumb')).forEach(function (n) { n.classList.add('dvb-dup'); });
    var h1 = d.getElementById('dv-la2-title');
    if (h1 && h1.firstChild && h1.firstChild.nodeType === 3) h1.firstChild.nodeValue = h1.firstChild.nodeValue.replace('Location-achat', 'Location‑achat');
  }

  function run() {
    try { sbw(); } catch (e) {}
    try { wraps(); } catch (e) {}
    try { gallery(); } catch (e) {}
    try { guides(); } catch (e) {}
  }
  if (d.readyState === 'loading') d.addEventListener('DOMContentLoaded', run); else run();
  window.addEventListener('load', run);
  window.addEventListener('resize', sbw);
})();
