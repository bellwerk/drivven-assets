/* drivven site bundle: dvft1-1.0.5 dvft2-1.0.2 dvft3-1.0.0 dvft4-1.0.0 + dv-fix */
/* dvft1-1.0.5 */
try{(function(){var s=document.createElement('style');s.textContent="#G{overflow-x:hidden;}#G .drivven-footer:has(.dvft-base){padding:0;background:transparent;}#G .drivven-footer:has(.dvft-base) .drivven-footer-wrapper{width:100%;box-sizing:border-box;border-radius:32px;}#G .drivven-footer .fn-brand-box{margin-left:auto;}#G .dv-footer-intro{max-width:none;}#G .dvft-base{grid-column:1/-1;display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:16px 24px;padding-top:24px;border-top:1px solid rgba(19,32,35,.2);}#G .dvft-base .drivven-legal-links-wrapper{justify-content:flex-start;gap:8px;width:auto;margin:0;padding:0;border:0;background:none;}#G .dvft-base .drivven-legal-links-wrapper{gap:8px 24px;}#G .dvft-base .drivven-legal-links-wrapper>*{padding:0;border:0;background:none;color:#132023;font-size:13px;text-decoration:none;}#G .dvcta{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:24px;width:calc(100% - 60px);max-width:1440px;margin:24px auto;padding:32px 40px;box-sizing:border-box;border:0;border-radius:32px;background:url(https://cdn.prod.website-files.com/6a5a6ffe44cec98545c404f0/6a5a6ffe44cec98545c406f9_Frame%2046.png) 50% 50%/cover no-repeat,radial-gradient(at 100% 100%,#7a9b76,#132023 85%);}#G .dvcta p{margin:0;color:#fff;font-size:16px;}#G .dvcta .dv-footer-actions-title{margin:0 0 8px;font-size:30px;font-weight:500;line-height:1.15;}#G .dvcta .dv-footer-action-primary{background:#d4ff00;color:#132023;}@media(min-width:992px){#G .drivven-footer:has(.dvft-base) .dvf-cols{grid-template-columns:repeat(5,minmax(0,1fr));}}@media(max-width:767px){#G .dvcta{width:calc(100% - 32px);padding:24px;border-radius:24px;}#G .dvcta .dv-footer-actions-title{font-size:26px;}}#G .cash-price-cont .text-10{padding:0;background:transparent;}#G .cash-price-cont .text-10 *{color:#132023;}".replace(/#G/g,':root:not(#_#_):not(#_#_)').replace(/;/g,'!important;');document.head.appendChild(s)})();
}catch(e){console.warn("dv dvft1-1.0.5",e)}
/* dvft2-1.0.2 */
try{!function(){var e,r=document;function t(){var e=r.querySelector(".drivven-footer:has(.drivven-footer-wrapper)"),t=e&&e.querySelector(".drivven-footer-wrapper"),a=t&&t.querySelector(".dvf-cols");if(a&&!t.dataset.dvft){t.dataset.dvft=1;var n,d=t.querySelector(".dv-footer-actions"),o=r.createElement("div"),i=e.querySelector(".drivven-legal-links-wrapper"),l=t.querySelector(".fn-social-share-wrapper-second");d&&(d.classList.add("dvcta"),e.parentNode.insertBefore(d,e)),o.className="dvft-base",i&&o.appendChild(i),l&&(n=l.closest(".dvf-group"),o.appendChild(l),n&&n.remove()),a.parentNode.insertBefore(o,a.nextSibling)}}function a(){for(var e,t=r.createTreeWalker(r.body,4),a=/[\s  ]+\?/g;e=t.nextNode();)!/^(SCRIPT|STYLE|TEXTAREA)$/.test(e.parentNode.nodeName)&&a.test(e.nodeValue)&&(a.lastIndex=0,e.nodeValue=e.nodeValue.replace(a,"?"))}function n(){clearTimeout(e),e=setTimeout(a,150)}function d(){a(),new MutationObserver(n).observe(r.body,{childList:!0,subtree:!0,characterData:!0})}var o=r.createElement("style");o.textContent="#B{width:calc(100% - 60px);max-width:1440px;margin:0 auto;border-radius:0 0 16px 16px;overflow:hidden;box-sizing:border-box;}#B .dv-referral-banner__inner{width:100%;max-width:none;margin:0;padding-left:56px;padding-right:56px;box-sizing:border-box;}@media(max-width:767px){#B{width:calc(100% - 32px);}#B .dv-referral-banner__inner{padding-left:16px;}}".replace(/#B/g,":root:not(#_#_):not(#_#_) #dv-referral-banner").replace(/;/g,"!important;"),r.head.appendChild(o),"loading"===r.readyState?r.addEventListener("DOMContentLoaded",d):d(),"loading"===r.readyState?r.addEventListener("DOMContentLoaded",t):t(),addEventListener("load",t),setTimeout(t,800),setTimeout(t,2500)}();
}catch(e){console.warn("dv dvft2-1.0.2",e)}
/* dvft3-1.0.0 */
try{!function(){var t=document,e=":root:not(#_#_):not(#_#_) .dvcta .dv-footer-actions-buttons",a=t.createElement("style");function n(){var e=t.querySelector('.dvcta a[href^="tel:"]');e&&!e.dataset.dvi&&(e.dataset.dvi=1,e.setAttribute("aria-label","Appeler le 819 300-0777"),e.innerHTML='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.8 19.8 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.18 2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.910a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92z"/></svg>')}a.textContent=e+"{display:flex!important;flex-wrap:wrap!important;gap:10px!important}"+e+">a{margin:0!important}"+e+">.dv-footer-action-primary{flex:1 1 100%!important}"+e+'>a[href^="/voitures"]{flex:1 1 0!important;min-width:0!important}'+e+'>a[href^="tel:"]{flex:0 0 48px!important;width:48px!important;height:48px!important;min-height:48px!important;padding:0!important;border-radius:999px!important;display:flex!important;align-items:center!important;justify-content:center!important;font-size:0!important;line-height:0!important}'+e+'>a[href^="tel:"] svg{width:20px;height:20px;flex:none}',t.head.appendChild(a),"loading"===t.readyState?t.addEventListener("DOMContentLoaded",n):n(),addEventListener("load",n),setTimeout(n,800),setTimeout(n,2500)}();
}catch(e){console.warn("dv dvft3-1.0.0",e)}
/* dvft4-1.0.0 */
try{!function(){var s=document.createElement('style');s.textContent=":root:not(#_#_):not(#_#_) .dv-quiz legend{font-size:clamp(22px,1.9vw,26px)!important;font-weight:500!important;line-height:1.2!important;letter-spacing:-.015em!important;margin:0 0 18px!important;text-wrap:balance!important}:root:not(#_#_):not(#_#_) .dv-quiz .dv-quiz-options{display:grid!important;grid-template-columns:1fr!important;gap:8px!important}:root:not(#_#_):not(#_#_) .dv-quiz .dv-quiz-option{display:flex!important;align-items:center!important;justify-content:space-between!important;gap:12px!important;width:100%!important;min-height:52px!important;margin:0!important;padding:12px 16px 12px 18px!important;border:1px solid #dde3e2!important;border-radius:14px!important;background:#fff!important;color:#132023!important;font-size:15px!important;font-weight:500!important;line-height:1.3!important;text-align:left!important;box-shadow:none!important;transition:border-color .15s,background-color .15s!important}:root:not(#_#_):not(#_#_) .dv-quiz .dv-quiz-option::after{content:\"\"!important;flex:none!important;width:18px!important;height:18px!important;box-sizing:border-box!important;border:1.5px solid #b7c4c2!important;border-radius:50%!important;background:#fff!important;transition:border .15s!important}:root:not(#_#_):not(#_#_) .dv-quiz .dv-quiz-option:hover{border-color:#7a9b76!important;background:#f7f9f8!important}:root:not(#_#_):not(#_#_) .dv-quiz .dv-quiz-option[aria-pressed=true]{border-color:#132023!important;background:#f3f5f6!important}:root:not(#_#_):not(#_#_) .dv-quiz .dv-quiz-option[aria-pressed=true]::after{border:5px solid #132023!important}:root:not(#_#_):not(#_#_) .dv-quiz .dv-quiz-option:focus-visible{outline:2px solid #7a9b76!important;outline-offset:2px!important}";(document.head||document.documentElement).appendChild(s)}();
}catch(e){console.warn("dv dvft4-1.0.0",e)}
/* dv-fix */
try{/* drivven a11y + adapt fixes (impeccable audit 2026-11-27) */
(function () {
  var d = document;
  var css =
    '.dv-skip{position:fixed;left:16px;top:16px;z-index:10000;padding:12px 18px;border-radius:999px;background:#132023;color:#fff;font-weight:500;text-decoration:none;transform:translateY(-200%);transition:transform .15s}' +
    '.dv-skip:focus{transform:none;outline:2px solid #d4ff00;outline-offset:2px}' +
    '.rs7-pause{display:inline-flex;align-items:center;justify-content:center;width:44px;height:44px;margin-left:4px;padding:0;border:0;border-radius:999px;background:transparent;color:#fff;cursor:pointer}' +
    '.rs7-pause:focus-visible{outline:2px solid #d4ff00;outline-offset:2px}' +
    '.rs7-pause[hidden]{display:none}' +
    '.dv-sr{position:absolute!important;width:1px;height:1px;margin:-1px;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap}' +
    ':root:not(#_#_):not(#_#_):not(#_#_) .footer-menu-link{min-height:24px!important;align-items:center!important}' +
    ':root:not(#_#_):not(#_#_):not(#_#_) :is(.footer-legal-link,.drivven-footer-legal-link){display:inline-flex!important;align-items:center!important;min-height:24px!important}' +
    ':root:not(#_#_):not(#_#_):not(#_#_) .dv-check[hidden]{display:none!important}' +
    ':root:not(#_#_):not(#_#_) .dv-quiz-progress-copy{color:#5a676b!important}' +
    ':root:not(#_#_):not(#_#_) .dvsl-more{color:#132023!important}' +
    '@media (prefers-reduced-motion:reduce){.dv-skip{transition:none}}';
  var st = d.createElement('style');
  st.id = 'dv-fix-css';
  st.textContent = css;
  (d.head || d.documentElement).appendChild(st);

  var MUTED = { 'rgb(138, 151, 155)': 1, 'rgb(124, 137, 141)': 1, 'rgb(102, 117, 122)': 1 };
  var INK = '#5a676b';

  function contrast(root) {
    var all = (root || d.body).querySelectorAll('p,span,a,b,strong,small,label,li,div,time,em');
    for (var i = 0; i < all.length; i++) {
      var e = all[i];
      if (MUTED[getComputedStyle(e).color]) e.style.setProperty('color', INK, 'important');
    }
  }

  function proxies() {
    var w = d.querySelectorAll('.dv-form-proxy-hidden');
    for (var i = 0; i < w.length; i++) {
      var box = w[i];
      box.setAttribute('aria-hidden', 'true');
      var f = box.querySelectorAll('input,button,select,textarea,a[href],iframe');
      for (var j = 0; j < f.length; j++) f[j].setAttribute('tabindex', '-1');
    }
  }

  function landmarks() {
    var mains = d.querySelectorAll('main,[role=main]');
    if (mains.length > 1) {
      var anc = mains[0].parentElement, ok = true, i;
      while (anc && anc !== d.body) {
        ok = true;
        for (i = 1; i < mains.length; i++) if (!anc.contains(mains[i])) ok = false;
        if (ok) break;
        anc = anc.parentElement;
      }
      var nested = false;
      for (i = 1; i < mains.length; i++) if (mains[0].contains(mains[i])) nested = true;
      if (nested) {
        for (i = 1; i < mains.length; i++) mains[i].setAttribute('role', 'none');
      } else if (anc && anc !== d.body) {
        for (i = 0; i < mains.length; i++) mains[i].setAttribute('role', 'none');
        anc.setAttribute('role', 'main');
        if (!anc.id) anc.id = 'dv-main';
      } else {
        for (i = 1; i < mains.length; i++) mains[i].setAttribute('role', 'none');
      }
    }
    var main = d.querySelector('[role=main]') || d.querySelector('main:not([role=none])');
    var ft = d.querySelector('footer,[role=contentinfo]') ? null : d.querySelector('.drivven-footer');
    if (ft) ft.setAttribute('role', 'contentinfo');
    if (main) {
      if (!main.id) main.id = 'dv-main';
      var sk = d.getElementById('dvSkip') || d.querySelector('.dv-skip');
      if (sk) {
        var tg = d.getElementById((sk.getAttribute('href') || '').slice(1));
        if (!tg || tg.getAttribute('role') === 'none') sk.setAttribute('href', '#' + main.id);
      } else {
        var a = d.createElement('a');
        a.className = 'dv-skip';
        a.href = '#' + main.id;
        a.textContent = 'Aller au contenu principal';
        d.body.insertBefore(a, d.body.firstChild);
      }
    }
  }

  function headings() {
    var hs = d.querySelectorAll('h1,h2,h3,h4,h5,h6'), stack = [];
    for (var i = 0; i < hs.length; i++) {
      var h = hs[i];
      if ((!h.offsetWidth && !h.offsetHeight) || getComputedStyle(h).visibility === 'hidden' || h.closest('[aria-hidden=true],[hidden]')) continue;
      var o = +h.tagName[1];
      while (stack.length && stack[stack.length - 1].o >= o) stack.pop();
      var eff = stack.length ? Math.min(o, stack[stack.length - 1].e + 1) : Math.min(o, 1);
      if (eff !== o) h.setAttribute('aria-level', String(eff));
      else h.removeAttribute('aria-level');
      stack.push({ o: o, e: eff });
    }
  }

  function brand() {
    var b = d.querySelectorAll('a.fn-brand-box');
    for (var i = 0; i < b.length; i++) {
      if (!b[i].textContent.trim() && !b[i].getAttribute('aria-label') && !b[i].querySelector('img[alt]:not([alt=""])')) b[i].setAttribute('aria-label', 'drivven, accueil');
      if (b[i].getAttribute('href') === '#') b[i].setAttribute('href', '/');
    }
  }

  function dupIds() {
    var seen = {}, els = d.querySelectorAll('[id]');
    for (var i = 0; i < els.length; i++) {
      var id = els[i].id;
      if (seen[id] && (els[i].tagName === 'SCRIPT' || els[i].tagName === 'STYLE')) els[i].id = id + '-' + i;
      seen[id] = 1;
    }
  }

  function slider() {
    var root = d.querySelector('.rs7-slider');
    if (!root || root.querySelector('.rs7-pause')) return;
    var dots = root.querySelector('.rs7-dots');
    if (!dots) return;
    var b = d.createElement('button');
    b.type = 'button';
    b.className = 'rs7-pause';
    b.setAttribute('aria-label', 'Arrêter le défilement automatique');
    b.innerHTML = '<svg width="14" height="14" viewBox="0 0 14 14" aria-hidden="true" focusable="false"><rect x="2" y="1" width="3.5" height="12" rx="1" fill="currentColor"/><rect x="8.5" y="1" width="3.5" height="12" rx="1" fill="currentColor"/></svg>';
    b.addEventListener('click', function () {
      var cur = root.querySelector('.rs7-dot[aria-current]') || root.querySelector('.rs7-dot');
      if (cur) cur.click();
      var s = root.querySelector('.rs7-status');
      if (s) s.textContent = 'Défilement arrêté';
      b.hidden = true;
      if (cur) cur.focus();
    });
    dots.appendChild(b);
    if (window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches) b.hidden = true;
    root.querySelectorAll('.rs7-dot').forEach(function (dot) { dot.addEventListener('click', function () { b.hidden = true; }); });
  }

  function run() {
    try { proxies(); } catch (e) {}
    try { landmarks(); } catch (e) {}
    try { dupIds(); } catch (e) {}
    try { brand(); } catch (e) {}
    try { slider(); } catch (e) {}
    try { headings(); } catch (e) {}
    try { contrast(); } catch (e) {}
  }
  if (d.readyState === 'loading') d.addEventListener('DOMContentLoaded', run);
  else run();
  window.addEventListener('load', function () {
    try { proxies(); landmarks(); headings(); contrast(); } catch (e) {}
    setTimeout(function () { try { proxies(); contrast(); } catch (e) {} }, 1500);
  });
  var rt;
  window.addEventListener('resize', function () { clearTimeout(rt); rt = setTimeout(function () { try { headings(); } catch (e) {} }, 300); });
})();

}catch(e){console.warn("dv dv-fix",e)}
/* dv-b2 */
try{/* drivven batch 2 (2026-11-28): promo banner, menu drawer, compact footer, car page top, home feature cards */
(function () {
  var d = document, H = d.documentElement;
  var P = 'html:not(.zz_):not(#_#_):not(#_#_):not(#_#_):not(#_#_) ';
  var PC = 'html.dvb-car:not(#_#_):not(#_#_):not(#_#_):not(#_#_) ';
  var page = H.getAttribute('data-wf-page') || '';
  var HOME = '6a5a6ffe44cec98545c404ca', CAR = '6a5a6ffe44cec98545c404d4';
  var css = [
    /* promo banner: full width, one line, orange */
    '~#dv-referral-banner{width:100vw!;max-width:none!;margin:0 0 0 calc(50% - 50vw)!;padding:0!;border-radius:0!;background:#ff8a1f!;background-color:#ff8a1f!;position:relative!;box-shadow:none!}',
    '~#dv-referral-banner .dv-referral-banner__inner{display:flex!;align-items:center!;justify-content:center!;width:100%!;max-width:none!;min-height:40px!;margin:0!;padding:0 48px!;box-sizing:border-box!}',
    '~#dv-referral-banner .dv-referral-banner__link{display:block!;max-width:100%!;min-height:0!;padding:10px 0!;color:#132023!;font-size:15px!;line-height:20px!;font-weight:500!;white-space:nowrap!;overflow:hidden!;text-overflow:ellipsis!;text-decoration:none!;text-align:center!}',
    '~#dv-referral-banner .dv-referral-banner__link:hover{text-decoration:underline!;text-underline-offset:3px!}',
    '~#dv-referral-banner .dv-referral-banner__dismiss{position:absolute!;right:6px!;top:50%!;transform:translateY(-50%)!;display:flex!;align-items:center!;justify-content:center!;width:36px!;height:36px!;margin:0!;padding:0!;border-radius:50%!;color:#132023!;font-size:18px!;line-height:1!;cursor:pointer!;list-style:none!;z-index:2!}',
    '~#dv-referral-banner .dv-referral-banner__dismiss::-webkit-details-marker{display:none!}',
    '~#dv-referral-banner .dv-referral-banner__dismiss:focus-visible{outline:2px solid #132023!;outline-offset:-2px!}',
    '~#dv-referral-banner .dvb-short{display:none!}',
    '@media(max-width:560px){~#dv-referral-banner .dvb-long{display:none!}~#dv-referral-banner .dvb-short{display:inline!}~#dv-referral-banner .dv-referral-banner__link{font-size:14px!}~#dv-referral-banner .dv-referral-banner__inner{padding:0 44px 0 16px!}}',

    /* menu drawer */
    '~.drivven-site-header .drivven-menu-panel{position:fixed!;left:0!;top:0!;bottom:0!;right:auto!;width:min(88vw,400px)!;max-width:none!;height:100vh!;height:100dvh!;margin:0!;padding:20px 20px 28px!;border-radius:0 28px 28px 0!;background:#fff!;box-shadow:24px 0 60px rgba(19,32,35,.22)!;overflow-y:auto!;overscroll-behavior:contain!;z-index:10002!;animation:dvbIn .28s cubic-bezier(.2,.8,.2,1)!;box-sizing:border-box!;font-family:var(--dv-font-family,Altone,Arial,sans-serif)!}',
    '@keyframes dvbIn{from{transform:translateX(-100%)}to{transform:none}}',
    '~.dvb-backdrop{position:fixed!;inset:0!;z-index:10001!;background:rgba(19,32,35,.45)!;animation:dvbFade .2s ease-out!}',
    '~.dvb-backdrop[hidden]{display:none!}',
    '@keyframes dvbFade{from{opacity:0}to{opacity:1}}',
    'html.dvb-open,html.dvb-open body{overflow:hidden!}',
    'html.dvb-open .dv-mobile-sticky-cta{visibility:hidden!}',
    '~.drivven-menu-panel .dvb-top{display:flex!;align-items:center!;justify-content:space-between!;gap:12px!;margin:0 0 20px!}',
    '~.drivven-menu-panel .dvb-logo{display:inline-flex!;align-items:center!;min-height:44px!;padding:0!;background:none!}',
    '~.drivven-menu-panel .dvb-logo img{display:block!;height:30px!;width:auto!;filter:brightness(0)!}',
    '~.drivven-menu-panel .dvb-close{display:flex!;align-items:center!;justify-content:center!;width:44px!;height:44px!;margin:0!;padding:0!;border:0!;border-radius:50%!;background:#f2f5f6!;color:#132023!;cursor:pointer!}',
    '~.drivven-menu-panel .dvb-nav{display:block!;margin:0!;padding:0!}',
    '~.drivven-menu-panel .dvb-item,~.drivven-menu-panel .dvb-group>summary{display:flex!;align-items:center!;justify-content:space-between!;gap:12px!;width:100%!;min-height:56px!;margin:0!;padding:0 4px!;border:0!;border-radius:0!;background:none!;color:#132023!;font-size:22px!;line-height:1.2!;font-weight:500!;letter-spacing:-.01em!;text-decoration:none!;cursor:pointer!;list-style:none!;box-sizing:border-box!}',
    '~.drivven-menu-panel .dvb-group>summary::-webkit-details-marker{display:none!}',
    '~.drivven-menu-panel .dvb-group>summary svg{flex:none!;transition:transform .2s ease!}',
    '~.drivven-menu-panel .dvb-group[open]>summary svg{transform:rotate(180deg)!}',
    '~.drivven-menu-panel .dvb-sub{display:grid!;gap:2px!;padding:0 0 10px 4px!}',
    '~.drivven-menu-panel .dvb-sub a{display:flex!;align-items:center!;min-height:44px!;padding:0 12px!;border-radius:14px!;background:none!;color:#132023!;font-size:17px!;font-weight:400!;text-decoration:none!}',
    '~.drivven-menu-panel .dvb-sub a:hover,~.drivven-menu-panel .dvb-item:hover{background:#f2f5f6!}',
    '~.drivven-menu-panel :is(.dvb-item,.dvb-sub a,.dvb-group>summary,.dvb-close,.dvb-city-link,.dvb-contact a):focus-visible{outline:2px solid #132023!;outline-offset:2px!}',
    '~.drivven-menu-panel .dvb-item[aria-current=page],~.drivven-menu-panel .dvb-sub a[aria-current=page]{font-weight:600!}',
    '~.drivven-menu-panel .dvb-rule{height:1px!;margin:16px 0 20px!;border:0!;background:#e3e8ea!}',
    '~.drivven-menu-panel .dvb-city{display:grid!;grid-template-columns:28px 1fr!;gap:4px 12px!;align-items:start!;margin:0 0 24px!}',
    '~.drivven-menu-panel .dvb-city>svg{margin-top:3px!}',
    '~.drivven-menu-panel .dvb-city-title{margin:0!;color:#132023!;font-size:20px!;line-height:1.25!;font-weight:500!}',
    '~.drivven-menu-panel .dvb-city-note{margin:4px 0 0!;color:#5a676b!;font-size:15px!;line-height:1.45!;text-transform:none!;letter-spacing:0!}',
    '~.drivven-menu-panel .dvb-city-link{display:inline-flex!;align-items:center!;min-height:40px!;margin-top:4px!;padding:0!;color:#132023!;font-size:15px!;font-weight:500!;text-decoration:underline!;text-underline-offset:3px!;background:none!;border:0!;cursor:pointer!}',
    '~.drivven-menu-panel .dvb-contact{display:grid!;grid-template-columns:1fr 1fr!;gap:8px!}',
    '~.drivven-menu-panel .dvb-contact a{display:flex!;align-items:center!;justify-content:center!;gap:8px!;min-height:52px!;padding:0 12px!;border-radius:999px!;background:#f2f5f6!;color:#132023!;font-size:16px!;font-weight:500!;text-decoration:none!}',
    '~.drivven-menu-panel .dvb-contact a:first-child{background:#132023!;color:#fff!}',
    '@media(prefers-reduced-motion:reduce){~.drivven-site-header .drivven-menu-panel,~.dvb-backdrop{animation:none!}~.drivven-menu-panel .dvb-group>summary svg{transition:none!}}',

    /* footer: compact, full wordmark */
    '~.drivven-footer-wrapper::after{margin:24px 0 0!}',
    '~.drivven-footer:has(.drivven-footer-wrapper) .drivven-footer-wrapper{padding-bottom:clamp(16px,2.4vw,32px)!}',
    '@media(max-width:767px){',
    '~.drivven-footer:has(.drivven-footer-wrapper){padding:0!}',
    '~.drivven-footer:has(.drivven-footer-wrapper) .drivven-footer-wrapper{width:100%!;padding:20px 18px 16px!;border-radius:24px!}',
    '~.drivven-footer .dv-footer-intro{display:none!}',
    '~.drivven-footer .dvf-group:has(a[href="/vendre-ou-echanger-voiture"]):not(:has(a[href="/a-propos"])):not(.dvf-contact){display:none!}',
    '~.drivven-footer .dvf-contact{display:grid!;grid-template-columns:1fr 1fr!;column-gap:16px!}',
    '~.drivven-footer .dvf-contact .dvf-head{grid-column:1/-1!}',
    '~.drivven-footer .dvf-cols{gap:20px 16px!;padding-bottom:0!}',
    '~.drivven-footer .dvf-group{gap:4px!}',
    '~.drivven-footer .dvf-head{margin:0 0 2px!;font-size:13px!}',
    '~.drivven-footer .dvf-group .footer-menu-link{display:flex!;align-items:center!;min-height:28px!;font-size:15px!;line-height:1.25!}',
    '~.drivven-footer .dvft-base{padding-top:16px!;gap:10px 16px!}',
    '~.drivven-footer .dvf-social .dv-footer-social-live{width:36px!;height:36px!;min-width:36px!;flex:0 0 36px!}',
    '~.drivven-footer-wrapper::after{margin:18px 0 0!}',
    '~.dvcta{padding:20px!;gap:16px!}',
    '~.dvcta .dv-footer-actions-title{font-size:22px!}',
    '}',

    /* car page: details after the photos on phones */
    '@media(max-width:860px){',
    '¤#dv-vehicle-summary-bar{width:100%!;max-width:none!;margin:0!}',
    '¤.dv-vsb-card{width:auto!;max-width:none!;margin:0 12px!;padding:20px 16px 14px!;border-radius:24px 24px 0 0!}',
    '¤.car-info_wrapper{margin:0 12px!;padding:0 8px 8px!;border-radius:0 0 24px 24px!}',
    '¤.car-info{padding-top:12px!}',
    '¤.dvc-head{flex-wrap:nowrap!;justify-content:space-between!;align-items:baseline!;gap:12px!;margin:0 0 6px!}',
    '¤.dvc-head h1{font-size:24px!;line-height:1.15!;font-weight:500!}',
    '¤.dvc-km{flex:none!;font-size:15px!;color:#5a676b!;white-space:nowrap!}',
    '¤.dv-vsb-card :is(.dvc-sub,.dv-vsb-status,.dv-vsb-meta){display:none!}',
    '¤.dv-vsb-main{gap:8px!}',
    '¤.dv-vsb-card .dv-inventory-tax-note{display:none!}',
    '¤.dv-vsb-actions{display:grid!;grid-template-columns:1fr auto!;align-items:center!;gap:8px 12px!;justify-content:stretch!}',
    '¤.dv-vsb-actions a[href^="tel:"]{display:none!}',
    '¤.dv-vsb-price-pill{grid-column:1!;grid-row:1!;display:flex!;flex-direction:column!;align-items:flex-start!;gap:0!;padding:0!;background:none!;border-radius:0!}',
    '¤.dv-vsb-price-pill>*{color:#132023!}',
    '¤.dv-vsb-price-pill>:first-child{font-size:13px!;font-weight:400!;color:#5a676b!}',
    '¤.dv-vsb-price-pill>:last-child{font-size:32px!;line-height:1.1!;font-weight:600!;letter-spacing:-.02em!}',
    '¤.dv-vsb-actions>:not(.dv-vsb-price-pill):not(.dv-vsb-payment-pill):not([href^="tel:"]){grid-column:2!;grid-row:1!}',
    '¤.dv-vsb-payment-pill{grid-column:1/-1!;grid-row:2!;justify-self:start!;flex-direction:row!;align-items:baseline!;gap:6px!;padding:8px 14px!;border-radius:999px!;min-height:0!}',
    '¤.dv-vsb-payment-pill *{font-size:14px!;line-height:1.2!;font-weight:500!}',
    '¤.dvb-calc{display:flex!;align-items:center!;gap:14px!;min-height:64px!;margin:14px 0 0!;padding:10px 14px 10px 10px!;border-radius:20px!;background:#f2f5f6!;color:#132023!;font-size:17px!;font-weight:500!;text-decoration:none!}',
    '¤.dvb-calc>span:first-child{display:flex!;align-items:center!;justify-content:center!;flex:none!;width:44px!;height:44px!;border-radius:14px!;background:#132023!;color:#d4ff00!}',
    '¤.dvb-calc>span:nth-child(2){flex:1 1 auto!}',
    '¤.dvb-calc:focus-visible{outline:2px solid #132023!;outline-offset:2px!}',
    '¤.dvb-more{margin:12px 12px 0!;padding:20px 16px!;border-radius:24px!;background:#fff!}',
    '¤.dvb-more .dvc-sub{margin:0 0 12px!;font-size:16px!;line-height:1.5!;color:#132023!}',
    '¤.dvb-more .dvb-chips{display:flex!;flex-wrap:wrap!;gap:8px!}',
    '¤.dvb-more .dv-vsb-status{display:inline-flex!}',
    '¤.dvb-more .dv-inventory-tax-note{margin:12px 0 0!;text-align:left!;font-size:13px!}',
    '}',
    '~.dvb-calc{display:none}',
    '@media(max-width:860px){¤.dvb-calc{display:flex!}}',

    /* home feature cards: full width on phones */
    '@media(max-width:767px){',
    '~.section-5 .section-4{display:flex!;flex-direction:column!;gap:12px!;padding:0!;background:transparent!;box-shadow:none!}',
    '~.section-5 .card-why.light{display:flex!;flex-direction:column!;width:100%!;min-height:0!;margin:0!;padding:0 0 28px!;border-radius:28px!;background:#fff!;overflow:hidden!;text-align:center!}',
    '~.section-5 .card-why.light>img{display:block!;width:100%!;max-width:none!;height:auto!;aspect-ratio:1/1!;margin:0!;padding:28px 20px 8px!;object-fit:contain!;background:#eef2f3!;border-radius:0!;box-sizing:border-box!}',
    '~.section-5 .card-why.light>div{padding:22px 22px 0!}',
    '~.section-5 .card-why.light h2{margin:0 0 8px!;font-size:24px!;line-height:1.2!;text-align:center!}',
    '~.section-5 .card-why.light h2::before{content:none!}',
    '~.section-5 .card-why.light p{margin:0 auto!;max-width:34ch!;font-size:16px!;line-height:1.5!;text-align:center!}',
    '}'
  ].join('').split('~').join(P).split('¤').join(PC).split('!').join('!important');
  var st = d.createElement('style');
  st.id = 'dv-b2-css';
  st.textContent = css;
  (d.head || H).appendChild(st);

  var SVG = {
    chev: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg>',
    close: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18"/></svg>',
    pin: '<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#132023" stroke-width="2" stroke-linejoin="round" aria-hidden="true"><path d="M3 11 21 3l-8 18-2-8-8-2Z"/></svg>',
    calc: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><rect x="5" y="3" width="14" height="18" rx="3"/><path d="M9 7h6M9 12h.01M12 12h.01M15 12h.01M9 16h.01M12 16h.01M15 16h.01"/></svg>',
    arrow: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m9 6 6 6-6 6"/></svg>'
  };

  function banner() {
    var a = d.querySelector('#dv-referral-banner .dv-referral-banner__link');
    if (!a || a.querySelector('.dvb-long')) return;
    /* first run keeps the French text; a later run (after another script flattened the link) reuses it */
    var t = a._dvb || a.textContent.replace(/\s+/g, ' ').trim().replace(/\s*(Voir les modalit|See the terms|Ver las condiciones).*$/i, '');
    if (!t) return;
    if (!a._dvb) a.setAttribute('aria-label', t);
    a._dvb = t;
    a.innerHTML = '';
    var l = d.createElement('span'); l.className = 'dvb-long'; l.textContent = t;
    var s = d.createElement('span'); s.className = 'dvb-short'; s.setAttribute('aria-hidden', 'true');
    s.textContent = /jusqu/i.test(t) ? 'Recommandez drivven : jusqu’à 250 $' : /up to/i.test(t) ? 'Refer drivven: up to $250' : /hasta/i.test(t) ? 'Recomiende drivven: hasta 250 $' : t;
    a.appendChild(l); a.appendChild(s);
  }

  var GROUPS = [
    ['Acheter', [['/voitures-occasion', 'Toutes les autos'], ['/voitures-moins-de-2000', 'Moins de 2000 $']]],
    ['Location-achat', [['/location-achat', 'Comment ça marche'], ['/location-achat-nouveaux-arrivants', 'Nouveaux arrivants'], ['/auto-permis-international-quebec', 'Permis international'], ['/auto-etudiant-international-sherbrooke', 'Étudiants internationaux'], ['/auto-travailleur-etranger-temporaire-quebec', 'Travailleurs temporaires'], ['/location-achat-credit-difficile', 'Crédit difficile']]],
    ['/vendre-ou-echanger-voiture', 'Vendre ou échanger'],
    ['/location-voiture-sherbrooke', 'Louer une auto'],
    ['/guides', 'Guides'],
    ['Entreprise', [['/a-propos', 'À propos'], ['/parrainage', 'Parrainage'], ['/succursales', 'Nos succursales'], ['/contact', 'Contact']]]
  ];

  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }

  function drawer() {
    var panel = d.getElementById('drivven-menu-panel');
    var btn = d.querySelector('.drivven-menu-button');
    if (!panel || !btn || panel.dataset.dvb) return;
    if (/^\/en(\/|$)/.test(location.pathname)) return;
    panel.dataset.dvb = '1';
    var here = location.pathname.replace(/\/+$/, '') || '/';
    var logo = d.querySelector('.drivven-logo-img');
    var cur = function (h) { return h === here ? ' aria-current="page"' : ''; };
    var html = '<div class="dvb-top"><a class="dvb-logo" href="/" aria-label="Accueil drivven">' + (logo ? '<img src="' + esc(logo.src) + '" alt="">' : 'drivven') + '</a>' +
      '<button class="dvb-close" type="button" aria-label="Fermer le menu">' + SVG.close + '</button></div><nav class="dvb-nav" aria-label="Navigation complète">';
    GROUPS.forEach(function (g) {
      if (typeof g[1] === 'string') { html += '<a class="dvb-item" href="' + g[0] + '"' + cur(g[0]) + '>' + esc(g[1]) + '</a>'; return; }
      var open = g[1].some(function (x) { return x[0] === here; });
      html += '<details class="dvb-group"' + (open ? ' open' : '') + '><summary>' + esc(g[0]) + SVG.chev + '</summary><div class="dvb-sub">' +
        g[1].map(function (x) { return '<a href="' + x[0] + '"' + cur(x[0]) + '>' + esc(x[1]) + '</a>'; }).join('') + '</div></details>';
    });
    html += '</nav><hr class="dvb-rule">' +
      '<div class="dvb-city" data-dv-city="sherbrooke">' + SVG.pin + '<div><p class="dvb-city-title">Votre ville : <span data-dv-city-name>Sherbrooke</span></p>' +
      '<p class="dvb-city-note">Choisissez la succursale la plus proche de chez vous.</p>' +
      '<a class="dvb-city-link" href="/succursales" data-dv-city-trigger>Changer de ville</a><div class="dvb-city-list" data-dv-city-list hidden></div></div></div>' +
      '<div class="dvb-contact"><a href="tel:+18193000777">Appeler</a><a href="https://wa.me/18193000777" target="_blank" rel="noopener noreferrer">WhatsApp</a></div>';
    panel.innerHTML = html;
    panel.setAttribute('role', 'dialog');
    panel.setAttribute('aria-modal', 'true');
    panel.setAttribute('aria-label', 'Menu');
    var back = d.createElement('div');
    back.className = 'dvb-backdrop';
    back.hidden = true;
    panel.parentNode.insertBefore(back, panel);
    function close() { if (!panel.hidden) btn.click(); }
    back.addEventListener('click', close);
    panel.querySelector('.dvb-close').addEventListener('click', close);
    panel.addEventListener('click', function (e) { var a = e.target.closest('a[href]'); if (a && !a.hasAttribute('data-dv-city-trigger-open')) { setTimeout(close, 0); } });
    function sync() {
      var open = !panel.hidden;
      back.hidden = !open;
      H.classList.toggle('dvb-open', open);
      if (open) { var c = panel.querySelector('.dvb-close'); if (c) c.focus(); }
    }
    new MutationObserver(sync).observe(panel, { attributes: true, attributeFilter: ['hidden'] });
    panel.addEventListener('keydown', function (e) {
      if (e.key !== 'Tab') return;
      var f = [].slice.call(panel.querySelectorAll('a[href],button,summary')).filter(function (x) { return x.offsetParent; });
      if (!f.length) return;
      if (e.shiftKey && d.activeElement === f[0]) { e.preventDefault(); f[f.length - 1].focus(); }
      else if (!e.shiftKey && d.activeElement === f[f.length - 1]) { e.preventDefault(); f[0].focus(); }
    });
    window.dvCities = window.dvCities || {
      set: function (slug, name) {
        var b = panel.querySelector('[data-dv-city]'); if (b) b.setAttribute('data-dv-city', slug);
        var n = panel.querySelector('[data-dv-city-name]'); if (n) n.textContent = name;
      }
    };
  }

  function car() {
    if (page !== CAR || H.classList.contains('dvb-car')) return;
    if (!window.matchMedia('(max-width:860px)').matches) return;
    var card = d.querySelector('.dv-vsb-card'), gal = d.querySelector('.car-info_wrapper');
    var head = d.querySelector('.dvc-head');
    if (!card || !gal || !head) return;
    H.classList.add('dvb-car');
    var acts = d.querySelector('.dv-vsb-actions');
    var host = acts ? acts.parentNode : card;
    var cl = d.createElement('a');
    cl.className = 'dvb-calc';
    cl.href = '#payment-estimate';
    cl.innerHTML = '<span>' + SVG.calc + '</span><span>Calculer mon paiement</span>' + SVG.arrow;
    host.parentNode.insertBefore(cl, host.nextSibling);
    var more = d.createElement('section');
    more.className = 'dvb-more';
    more.setAttribute('aria-label', 'Détails du véhicule');
    var sub = d.querySelector('.dv-vsb-card .dvc-sub');
    if (sub) more.appendChild(sub.cloneNode(true));
    var chips = d.createElement('div');
    chips.className = 'dvb-chips';
    [].slice.call(d.querySelectorAll('.dv-vsb-card .dv-vsb-status,.dv-vsb-card .dv-vsb-meta')).forEach(function (c) { chips.appendChild(c.cloneNode(true)); });
    if (chips.children.length) more.appendChild(chips);
    var note = d.querySelector('.dv-vsb-card .dv-inventory-tax-note');
    if (note) more.appendChild(note.cloneNode(true));
    if (more.children.length) gal.parentNode.insertBefore(more, gal.nextSibling);
  }

  function run() {
    try { banner(); setTimeout(banner, 0); } catch (e) {}
    try { drawer(); } catch (e) {}
    try { car(); } catch (e) {}
  }
  if (d.readyState === 'loading') d.addEventListener('DOMContentLoaded', run); else run();
  window.addEventListener('load', function () { try { banner(); drawer(); car(); } catch (e) {} });
})();

}catch(e){console.warn("dv dv-b2",e)}
/* dv-b3 */
try{/* drivven batch 3 (2026-11-28): car header cleanup, no "$ CA", no underlined links (lime highlighter instead) */
(function () {
  var d = document, H = d.documentElement;
  var P = 'html:not(.zz_):not(#_#_):not(#_#_):not(#_#_):not(#_#_):not(#_#_) ';
  var css = [
    /* links: no underline anywhere */
    '~a,~a:hover,~a:focus,~button,~button:hover,~[class*="link"],~[class*="link"]:hover{text-decoration-line:none!}',
    /* graceful highlight: a lime marker band under the lower half of the words, filling up on hover */
    '~.dvb-lnk{border-bottom-color:transparent!}',
    '~.dvb-lnk-t{background-image:linear-gradient(rgba(212,255,0,.85),rgba(212,255,0,.85))!;background-repeat:no-repeat!;background-size:100% .36em!;background-position:0 92%!;-webkit-box-decoration-break:clone;box-decoration-break:clone;transition:background-size .22s ease!;padding:0 .08em!;margin:0 -.08em!}',
    '~.dvb-lnk-d .dvb-lnk-t{background-image:linear-gradient(rgba(212,255,0,.32),rgba(212,255,0,.32))!}',
    '~.dvb-lnk:hover .dvb-lnk-t,~.dvb-lnk:focus-visible .dvb-lnk-t{background-size:100% 100%!}',
    '~.dvb-lnk-d:hover .dvb-lnk-t{background-image:linear-gradient(rgba(212,255,0,.85),rgba(212,255,0,.85))!;color:#132023!}',
    '@media (prefers-reduced-motion:reduce){~.dvb-lnk-t{transition:none!}}',
    /* Vendre: no VIN path */
    '~#dv-sell-hero .dvh-novin{display:flex!;align-items:center!;justify-content:center!;width:100%!;min-height:52px!;margin:10px 0 0!;padding:0 20px!;border:1px solid #d9e0e2!;border-radius:999px!;background:#fff!;color:#132023!;font:inherit!;font-size:16px!;font-weight:500!;cursor:pointer!}',
    '~#dv-sell-hero .dvh-novin:hover{background:#f2f5f6!}',
    '~#dv-sell-hero .dvh-novin:focus-visible{outline:2px solid #132023!;outline-offset:3px!}',
    '~#dv-sell-hero .dvh-veh{display:block!;margin:0 0 10px!}','~#dv-sell-hero .dvh-veh[hidden]{display:none!}',
    /* mobile sticky CTA: icon buttons for call and WhatsApp */
    '@media (max-width:766px){~.dv-mobile-sticky-cta.dvb-cta{display:flex!;align-items:center!;gap:8px!;padding:6px!;border-radius:999px!;background:rgba(255,255,255,.94)!;-webkit-backdrop-filter:blur(12px);backdrop-filter:blur(12px)!;box-shadow:0 8px 28px rgba(19,32,35,.16)!;border:1px solid rgba(19,32,35,.06)!}',
    '~.dv-mobile-sticky-cta.dvb-cta>a{margin:0!;box-sizing:border-box!;height:52px!;min-height:52px!;border-radius:999px!;display:flex!;align-items:center!;justify-content:center!;text-decoration:none!}',
    '~.dv-mobile-sticky-cta.dvb-cta>a.dvb-ico{flex:0 0 52px!;width:52px!;min-width:52px!;padding:0!;background:#eef2f3!;color:#132023!;font-size:0!}',
    '~.dv-mobile-sticky-cta.dvb-cta>a.dvb-ico svg{width:22px!;height:22px!;display:block!}',
    '~.dv-mobile-sticky-cta.dvb-cta>a.dvb-ico:active{background:#dfe6e8!}',
    '~.dv-mobile-sticky-cta.dvb-cta>a.dv-mobile-sticky-main{flex:1 1 auto!;width:auto!;padding:0 18px!;background:#132023!;color:#fff!;font-size:17px!;font-weight:600!;white-space:nowrap!}',
    '~.dv-mobile-sticky-cta.dvb-cta>a:focus-visible{outline:2px solid #132023!;outline-offset:2px!}',
    '}',
    '~.dvb-sr{position:absolute!;width:1px!;height:1px!;overflow:hidden!;clip:rect(0,0,0,0)!;white-space:nowrap!}',
    /* car page header */
    '~.dv-inventory-tax-note.dvb-hide,~.dvc-km.dvb-hide,~.dvb-hide{display:none!}',
    '@media (min-width:861px){',
    '~.dv-vsb-actions{align-items:center!}',
    '~.dv-vsb-actions :is(.dv-vsb-price-pill,.dv-vsb-payment-pill){box-sizing:border-box!;height:62px!;min-height:62px!;padding-top:0!;padding-bottom:0!;display:flex!;flex-direction:column!;justify-content:center!}',
    '~.dv-vsb-actions :is(.dv-vsb-icon-btn,.dv-vsb-call-btn){box-sizing:border-box!;width:62px!;height:62px!;min-width:62px!;min-height:62px!;padding:0!}',
    '}'
  ].join('').split('~').join(P).split('!').join('!important');
  var st = d.createElement('style');
  st.id = 'dv-b3-css';
  st.textContent = css;
  (d.head || H).appendChild(st);

  /* "9 000 $ CA" -> "9 000 $" */
  var RX = /\s*\$\s*CA\b(?!D)/g, RT = /\$\s*CA\b(?!D)/;
  function prices(root) {
    var w = d.createTreeWalker(root || d.body, NodeFilter.SHOW_TEXT, null), n, list = [];
    while ((n = w.nextNode())) if (RT.test(n.nodeValue)) list.push(n);
    list.forEach(function (t) {
      var pv = t.previousSibling, glue = '\u00a0$';
      try { if (pv && pv.nodeType === 1 && /^\s/.test(t.nodeValue) && /["'] ["']/.test(getComputedStyle(pv, '::after').content)) glue = '$'; } catch (e) {}
      RX.lastIndex = 0; t.nodeValue = t.nodeValue.replace(RX, glue);
    });
    RX.lastIndex = 0;
  }

  function carTop() {
    [].slice.call(d.querySelectorAll('.dv-inventory-tax-note')).forEach(function (e) {
      if (/^\s*Prix en CAD\.?\s*$/i.test(e.textContent)) e.classList.add('dvb-hide');
    });
    [].slice.call(d.querySelectorAll('.dvc-km')).forEach(function (e) {
      if (/arrivage/i.test(e.textContent)) e.classList.add('dvb-hide');
    });
    /* empty meta chips (e.g. no transmission) */
    [].slice.call(d.querySelectorAll('.dv-vsb-meta > div')).forEach(function (e) {
      var dd = e.querySelector('dd');
      if (dd && !dd.textContent.trim()) e.classList.add('dvb-hide');
    });
  }

  /* find links that used to be underlined, swap the underline for the highlighter */
  function lum(c) {
    var m = c.match(/\d+(\.\d+)?/g); if (!m) return 0;
    return (0.2126 * m[0] + 0.7152 * m[1] + 0.0722 * m[2]) / 255;
  }
  function links() {
    st.disabled = true;
    var found = [];
    [].slice.call(d.querySelectorAll('a,button')).forEach(function (a) {
      if (a.classList.contains('dvb-lnk') || !a.textContent.trim()) return;
      var s = getComputedStyle(a);
      var ul = s.textDecorationLine.indexOf('underline') > -1;
      var bb = parseFloat(s.borderBottomWidth) > 0 && s.borderBottomStyle !== 'none' && parseFloat(s.borderTopWidth) === 0 && parseFloat(s.borderLeftWidth) === 0;
      if (ul || bb) found.push([a, lum(s.color) > 0.6]);
    });
    st.disabled = false;
    found.forEach(function (f) {
      var a = f[0];
      a.classList.add('dvb-lnk');
      if (f[1]) a.classList.add('dvb-lnk-d');
      [].slice.call(a.childNodes).forEach(function (n) {
        if (n.nodeType === 3 && n.nodeValue.trim()) {
          var sp = d.createElement('span');
          sp.className = 'dvb-lnk-t';
          a.replaceChild(sp, n);
          sp.appendChild(n);
        } else if (n.nodeType === 1 && /^(SPAN|STRONG|EM|B)$/.test(n.tagName) && !n.querySelector('svg') && n.textContent.trim()) {
          n.classList.add('dvb-lnk-t');
        }
      });
    });
  }


  /* Vendre: let people continue without a VIN; the car description travels in the vin field */
  function novin() {
    var s = d.getElementById('dv-sell-hero');
    if (!s || s.querySelector('.dvh-novin')) return;
    var v = s.querySelector('#dvh-vin'), next = s.querySelector('.dvh-next'), st1 = s.querySelector('.dvh-step1'), st2 = s.querySelector('.dvh-step2'),
      err = s.querySelector('.dvh-err'), ok = s.querySelector('.dvh-vin-ok'), ed = s.querySelector('[data-vin-edit]');
    if (!v || !next || !st1 || !st2 || !ok || !ed) return;
    var en = /^\/en(\/|$)/i.test(location.pathname), pre = en ? 'No VIN: ' : 'Sans NIV : ';
    var line = ok.firstElementChild;
    var nb = d.createElement('button');
    nb.type = 'button'; nb.className = 'dvh-novin';
    nb.textContent = en ? 'I don’t have my VIN' : 'Je n’ai pas mon NIV';
    next.parentNode.insertBefore(nb, next.nextSibling);
    var vl = d.createElement('label');
    vl.className = 'dvh-field dvh-veh'; vl.hidden = true;
    vl.innerHTML = '<span class="dvh-sr"></span><input class="dv-input" type="text" id="dvh-veh" autocomplete="off">';
    var vi = vl.querySelector('input');
    vl.firstChild.textContent = en ? 'Year, make and model' : 'Année, marque et modèle';
    vi.placeholder = en ? 'Year, make and model (e.g. 2015 Honda Civic)' : 'Année, marque et modèle (ex. 2015 Honda Civic)';
    ok.parentNode.insertBefore(vl, ok.nextSibling);
    var lineHTML = line ? line.innerHTML : '', edText = ed.textContent, mode = 0;
    function setEd(t) { var sp = ed.querySelector('.dvb-lnk-t'); (sp || ed).textContent = t; }
    function sync() { v.value = pre + (vi.value.trim() || '?'); }
    function vinMode() {
      if (!mode) return; mode = 0;
      vl.hidden = true; vi.required = false; vi.value = '';
      if (line) line.innerHTML = lineHTML;
      setEd(edText);
    }
    vi.addEventListener('input', sync);
    nb.addEventListener('click', function () {
      mode = 1;
      if (err) err.hidden = true;
      v.removeAttribute('aria-invalid');
      vl.hidden = false; vi.required = true;
      if (line) line.textContent = en ? 'No VIN for now' : 'Sans NIV pour l’instant';
      setEd(en ? 'Add VIN' : 'Ajouter le NIV');
      sync(); st1.hidden = true; st2.hidden = false; vi.focus();
    });
    ed.addEventListener('click', function () { if (mode) { vinMode(); v.value = ''; } });
    next.addEventListener('click', vinMode, true);
  }


  /* mobile sticky bar: call and WhatsApp become round icon buttons beside the main action */
  function stickyCta() {
    [].slice.call(d.querySelectorAll('.dv-mobile-sticky-cta')).forEach(function (bar) {
      if (bar.classList.contains('dvb-cta')) return;
      var ico = {
        tel: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2z"/></svg>',
        wa: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18.2a8.2 8.2 0 0 1-4.2-1.1l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8s-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.3-.4.2-.4.7-1.4.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 2.9 2.9 0 0 0-.9 2.2 5.1 5.1 0 0 0 1 2.7 11.7 11.7 0 0 0 4.5 4c1.7.7 2.3.8 3.2.7a2.7 2.7 0 0 0 1.8-1.3 2.2 2.2 0 0 0 .2-1.3c-.1-.1-.3-.2-.5-.3z"/></svg>'
      };
      var done = 0;
      [].slice.call(bar.children).forEach(function (a) {
        if (a.tagName !== 'A' || a.classList.contains('dv-mobile-sticky-main')) return;
        var h = a.getAttribute('href') || '', k = /^tel:/.test(h) ? 'tel' : /wa\.me|whatsapp/i.test(h) ? 'wa' : '';
        if (!k) return;
        var label = a.textContent.trim() || (k === 'tel' ? 'Appeler' : 'WhatsApp');
        a.setAttribute('aria-label', k === 'tel' ? label + ' 819 300-0777' : label);
        a.innerHTML = ico[k] + '<span class="dvb-sr">' + label + '</span>';
        a.classList.add('dvb-ico');
        done++;
      });
      if (done) bar.classList.add('dvb-cta');
    });
  }

  function run() {
    try { prices(); } catch (e) {}
    try { carTop(); } catch (e) {}
    try { novin(); } catch (e) {}
    try { stickyCta(); } catch (e) {}
    try { links(); } catch (e) {}
  }
  if (d.readyState === 'loading') d.addEventListener('DOMContentLoaded', run); else run();
  window.addEventListener('load', function () { setTimeout(run, 50); });
  /* inventory lists and price widgets render after load */
  try {
    var t;
    new MutationObserver(function () { clearTimeout(t); t = setTimeout(function () { try { prices(); carTop(); } catch (e) {} }, 120); })
      .observe(d.documentElement, { childList: true, subtree: true, characterData: true });
  } catch (e) {}
})();

}catch(e){console.warn("dv dv-b3",e)}
/* dv-b4 */
try{/* drivven batch 4 (2026-12-01): desktop layout system. One page column (1440px + 30px gutters) on every page, car gallery that adapts to few photos */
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

}catch(e){console.warn("dv dv-b4",e)}
