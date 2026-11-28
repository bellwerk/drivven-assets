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
    list.forEach(function (t) { RX.lastIndex = 0; t.nodeValue = t.nodeValue.replace(RX, ' $'); });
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

  function run() {
    try { prices(); } catch (e) {}
    try { carTop(); } catch (e) {}
    try { novin(); } catch (e) {}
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
