/* drivven batch 3 (2026-11-28): car header cleanup, no "$ CA", no underlined links (lime highlighter instead) */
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
