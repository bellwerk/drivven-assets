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
    '~:is(#dv-la2,#dv-vehicle-summary-bar){max-width:none!}',
    /* car gallery: fill the row when a car has only a few photos */
    '~.car-slideshow_container[data-dvb-n="0"]{grid-template-columns:1fr!}',
    '~.car-slideshow_container[data-dvb-n="0"] .car-pics_slider-wrap{display:none!}',
    '~.car-slideshow_container[data-dvb-n="0"] .car-single-pic_lightbox img{object-fit:cover!}',
    '~.car-slideshow_container:is([data-dvb-n="1"],[data-dvb-n="2"],[data-dvb-n="3"]){grid-template-columns:1fr 1fr!}',
    '~.car-slideshow_container:is([data-dvb-n="1"],[data-dvb-n="2"],[data-dvb-n="3"]) .swiper-wrapper{display:grid!;grid-auto-flow:row!;grid-template-columns:1fr!;grid-auto-rows:1fr!;width:100%!;height:100%!;gap:2px!;transform:none!}',
    '~.car-slideshow_container[data-dvb-n="3"] .swiper-wrapper{grid-template-columns:1fr 1fr!}',
    '~.car-slideshow_container[data-dvb-n="3"] .swiper-wrapper>.car-image_slide:first-child{grid-column:1 / -1!}',
    '~.car-slideshow_container:is([data-dvb-n="1"],[data-dvb-n="2"],[data-dvb-n="3"]) :is(.car-pics_slider-wrap,.car-image_slider){height:100%!}',
    '~.car-slideshow_container:is([data-dvb-n="1"],[data-dvb-n="2"],[data-dvb-n="3"]) .car-image_slide{width:100%!;height:100%!;min-height:0!;margin:0!}',
    '~.car-slideshow_container:is([data-dvb-n="1"],[data-dvb-n="2"],[data-dvb-n="3"]) .car-image_slide :is(a,img,.car-image_lightbox-thumbnail){width:100%!;height:100%!;object-fit:cover!}',
    '~.car-slideshow_container:is([data-dvb-n="1"],[data-dvb-n="2"],[data-dvb-n="3"]) :is(.swiper-button-prev,.swiper-button-next,[class*="slider-arrow"],[class*="slider_arrow"]){display:none!}',
    '}'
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
    });
  }
  function gallery() {
    [].slice.call(d.querySelectorAll('.car-slideshow_container')).forEach(function (g) {
      var n = g.querySelectorAll('.car-image_slide').length;
      g.setAttribute('data-dvb-n', String(Math.min(n, 9)));
    });
  }
  function run() {
    try { sbw(); } catch (e) {}
    try { wraps(); } catch (e) {}
    try { gallery(); } catch (e) {}
  }
  if (d.readyState === 'loading') d.addEventListener('DOMContentLoaded', run); else run();
  window.addEventListener('load', run);
  window.addEventListener('resize', sbw);
})();
