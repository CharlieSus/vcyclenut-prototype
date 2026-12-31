// Router, page templates, bike finder and cart for the prototype.
(function () {
  var D = window.VCN, state = { cart: {}, form: {} }, IMG = window.VCN_IMG || {}, HAS = !!window.VCN_IMG;
  function pic(key, alt, style) { return IMG[key] ? '<img class="pic" src="' + IMG[key] + '" alt="' + esc(alt) + '" loading="lazy" style="' + (style || '') + '">' : ''; }
  function flashKey(id) { var k = Object.keys(D.PLATFORMS).filter(function (r) { return D.PLATFORMS[r].flash === id; })[0]; return k ? k + '-photo' : ''; }
  function $(s) { return document.querySelector(s); }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function price(p) { return '<div class="pr"><b>' + esc(p[1]) + '</b>' + (p[2] ? '<s>' + esc(p[2]) + '</s>' : '') + '</div>'; }
  function card(id) {
    var p = D.P[id]; if (!p) return '';
    var im = pic(flashKey(id), p[0]);
    return '<article class="card pc">' + (im ? '<a href="#p-' + id + '">' + im + '</a>' : '<a class="ph" href="#p-' + id + '" aria-label="' + esc(p[0]) + '">Product photo</a>') + '<a class="pn" href="#p-' + id + '">' + esc(p[0]) + '</a>' + price(p) + '<button class="btn sm" type="button" data-add="' + id + '">Add to cart</button></article>';
  }
  function grid(ids) { return '<div class="grid">' + ids.map(card).join('') + '</div>'; }
  function chips(routes) { return '<div class="chips">' + routes.map(function (r) { return '<a href="#' + r + '">' + esc(title(r)) + '</a>'; }).join('') + '</div>'; }
  function title(r) {
    if (D.CATS[r]) return D.CATS[r].t; if (D.PAGES[r]) return D.PAGES[r].t;
    if (D.PLATFORMS[r]) return D.PLATFORMS[r].make + ' ' + D.PLATFORMS[r].model;
    return { home: 'Home', flashes: 'ECU Flashes', parts: 'Parts', specials: 'Special deals', development: 'Development and Testing', help: 'Garage and Help', cart: 'Cart', contact: 'Contact me', tuning: 'In house tuning' }[r] || r;
  }
  function head(kick, t, up) {
    return '<div class="wrap" style="padding-top:48px">' + (up ? '<a class="crumb ul" href="#' + up + '">Back to ' + esc(title(up)) + '</a><br>' : '') + '<p class="kick">' + esc(kick) + '</p><h1 style="margin-top:14px;font-size:clamp(32px,4.4vw,50px)">' + esc(t) + '</h1>';
  }
  function video(label, id) {
    var inner = '<span>' + esc(label) + (id ? '<br>Opens on YouTube' : '') + '</span>';
    return id ? '<a class="ph vid" href="https://www.youtube.com/watch?v=' + id + '">' + inner + '</a>' : '<div class="ph vid">' + inner + '</div>';
  }
  function flashBox(id) {
    var p = D.P[id];
    return '<div class="card" style="display:flex;flex-wrap:wrap;gap:16px 32px;align-items:center;justify-content:space-between"><div><p class="kick">The flash</p><a href="#p-' + id + '" style="font-weight:600;font-size:18px;display:block;margin-top:6px">' + esc(p[0]) + '</a>' + price(p) + '</div><button class="btn" type="button" data-add="' + id + '">Add to cart</button></div>';
  }
  function blocks(bs) {
    var out = '', vids = [];
    function flush() { if (vids.length) { out += '<div class="grid" style="grid-template-columns:repeat(auto-fill,minmax(280px,1fr))">' + vids.join('') + '</div>'; vids = []; } }
    bs.forEach(function (b) {
      if (b[0] === 'video') { vids.push(video(b[1], b[2])); return; }
      flush();
      if (b[0] === 'h') out += '<h3>' + esc(b[1]) + '</h3>';
      else if (b[0] === 'p') out += '<p>' + esc(b[1]) + '</p>';
      else if (b[0] === 'ul' || b[0] === 'ol') out += '<' + b[0] + '>' + b[1].map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</' + b[0] + '>';
      else if (b[0] === 'links') out += '<div class="chips">' + b[1].map(function (l) { return '<a href="#' + l[1] + '">' + esc(l[0]) + '</a>'; }).join('') + '</div>';
      else if (b[0] === 'photo') out += pic(b[2], b[1], 'aspect-ratio:auto;max-height:520px;object-fit:contain') || '<div class="ph" style="aspect-ratio:16/7">' + esc(b[1]) + '</div>';
      else if (b[0] === 'note') out += '<div class="note">' + esc(b[1]) + '</div>';
      else if (b[0] === 'flash') out += flashBox(b[1]);
      else if (b[0] === 'products') out += grid(b[1]);
      else if (b[0] === 'docs') out += '<div>' + b[1].map(function (d) { return '<div class="doc"><span>' + (d[2] ? '<a class="ul" href="' + d[2] + '">' + esc(d[0]) + '</a>' : esc(d[0])) + '</span><em>' + d[1] + '</em></div>'; }).join('') + '</div>';
    });
    flush(); return out;
  }
  function platCard(r) {
    var p = D.PLATFORMS[r], f = D.P[p.flash];
    return '<article class="card" style="display:flex;flex-direction:column;gap:10px">' + (pic(r + '-photo', p.make + ' ' + p.model, 'aspect-ratio:16/10') ? '<a href="#' + r + '">' + pic(r + '-photo', p.make + ' ' + p.model, 'aspect-ratio:16/10') + '</a>' : '') + '<span class="kick" style="color:var(--mute)">' + p.make + '</span><a href="#' + r + '"><h3>' + esc(p.model) + '</h3></a><span class="soft" style="font-size:14px">' + esc(p.years) + '</span><p class="mute">' + esc(p.blurb) + '</p><div style="margin-top:auto;padding-top:14px;border-top:1px solid var(--line);display:flex;align-items:center;justify-content:space-between;gap:12px"><b class="disp" style="font-size:21px">' + esc(f[1]) + '</b><a class="btn sm" href="#p-' + p.flash + '">ECU flash</a></div><div style="display:flex;flex-wrap:wrap;gap:4px 18px;font-size:13px"><a class="ul" style="padding:8px 0" href="#' + r + '">Development</a><a class="ul" style="padding:8px 0" href="#' + p.cat + '">Parts</a>' + (p.garage ? '<a class="ul" style="padding:8px 0" href="#' + p.garage + '">Garage</a>' : '') + '</div></article>';
  }
  var platKeys = Object.keys(D.PLATFORMS);
  function rows(ids) { return '<div class="rows">' + ids.map(function (id) { var p = D.P[id]; return '<a href="#p-' + id + '"><span>' + esc(p[0]) + '</span><b class="soft">' + esc(p[1]) + '</b></a>'; }).join('') + '</div>'; }
  function catsOf(id) { return Object.keys(D.CATS).filter(function (c) { return (D.CATS[c].items || []).indexOf(id) > -1; }); }

  var views = {
    flashes: function () {
      return head('Store', 'ECU Flashes') + '<p class="soft" style="margin-top:16px;max-width:680px">Pick your motorcycle. Each current platform has its own page with the flash, the testing behind it, matched parts and garage help.</p><h3 style="margin-top:44px">Current platforms</h3><div class="grid" style="margin-top:20px">' + platKeys.map(platCard).join('') + '</div><h3 style="margin-top:56px">More flashes and services</h3>' + rows(D.FLASHES_MORE) + '<h3 style="margin-top:56px">Shop by make</h3><div style="margin-top:18px">' + chips(D.MAKES) + '</div></div>';
    },
    parts: function () {
      return head('Store', 'Parts') + '<p class="soft" style="margin-top:16px;max-width:680px">Many of the exhausts, intakes and parts I sell are ones I test and develop maps for. Don\'t see a part? <a class="ul" href="#contact">Ask me</a>.</p><h3 style="margin-top:44px">By brand</h3><div style="margin-top:18px">' + chips(D.BRANDS) + '</div><p class="mute" style="margin-top:14px">Also a dealer for Brocks Performance, BST, Hindle, Maverick, Spark, FTECU, DNA, Moto D Racing, Bonamici, Yoshimura and M4.</p><h3 style="margin-top:44px">By motorcycle</h3>' + D.MAKES.map(function (m) { return '<p class="kick" style="margin-top:26px;color:var(--mute)">' + esc(D.CATS[m].t) + '</p><div style="margin-top:10px">' + chips(D.CATS[m].subs) + '</div>'; }).join('') + '<h3 style="margin-top:56px">Special deals</h3><div style="margin-top:20px">' + grid(D.SPECIALS.slice(0, 4)) + '</div><a class="ul" style="display:inline-block;margin-top:18px" href="#specials">See all specials</a></div>';
    },
    specials: function () { return head('Store', 'Special deals') + '<p class="soft" style="margin:16px 0 32px">Check in regularly. Items will continue to be added.</p>' + grid(D.SPECIALS) + '</div>'; },
    development: function () {
      return head('Development and Testing', 'Developed. Tested. Proven.') + '<p class="soft" style="margin-top:16px;max-width:720px">I ride each development motorcycle before tuning, and let its character set the direction. Throttle and deceleration mapping have to be developed on the road; the dyno and real-world riding together refine the result.</p><div class="grid" style="margin-top:36px;grid-template-columns:repeat(auto-fit,minmax(240px,1fr))"><div class="card"><h3>Dyno Development</h3><p class="soft" style="margin-top:8px;font-size:15px">Controlled testing for usable power and honest comparisons.</p></div><div class="card"><h3>Real-World Refinement</h3><p class="soft" style="margin-top:8px;font-size:15px">Data logging, throttle response and fueling beyond full throttle.</p></div><div class="card"><h3>Transparent Results</h3><p class="soft" style="margin-top:8px;font-size:15px">I share what works, what doesn\'t, and why.</p></div></div><h2 style="margin-top:64px">Explore the Development</h2><div class="grid" style="margin-top:28px">' + platKeys.map(platCard).join('') + '</div><p class="mute" style="margin-top:20px">Coverage and ECU compatibility vary by model and year. Check the flash listing for your exact bike.</p><h3 style="margin-top:48px">Don\'t see your motorcycle?</h3><p class="soft" style="margin-top:10px">Not every supported model has its own page. <a class="ul" href="#flashes">See every flash</a> or <a class="ul" href="#contact">ask David</a>.</p></div>';
    },
    help: function () {
      var items = [['Information sheet to send with your ECU', 'Print the sheet for your bike and include it in the box.', 'info-sheets'], ['Need help with shipping?', 'Packing, which address to use, Canada duties, tracking.', 'shipping'], ['Garage help', 'ECU removal and install guides for each platform.', 'garage'], ['Flash settings explained', 'What ECU flashing is and whether it is right for you.', 'flash-explained'], ['In house tuning', 'Equipment, process, requirements and release form.', 'tuning'], ['Customer reviews', 'Years of rider feedback, plus Google reviews.', 'reviews'], ['Pay with Ethereum', '5% discount when you pay with Ethereum.', 'ethereum'], ['About me', 'From a 1971 XR75 to 12,500 flashes.', 'about'], ['Why Vcyclenut?', 'Who I am and how mail-in flashing works, start to finish.', 'welcome'], ['Notice of California Restrictions', 'Competition use and CARB information.', 'california'], ['Want to contact me?', 'Phone, email and the contact form.', 'contact']];
      return head('All other information', 'Garage and Help') + '<div class="grid" style="margin-top:32px;gap:0 40px;grid-template-columns:repeat(auto-fill,minmax(280px,1fr))">' + items.map(function (i) { return '<a href="#' + i[2] + '" style="padding:20px 0;border-top:1px solid var(--line);display:flex;flex-direction:column;gap:4px"><b>' + i[0] + '</b><span class="mute">' + i[1] + '</span></a>'; }).join('') + '</div></div>';
    },
    cart: function () {
      var ids = Object.keys(state.cart).filter(function (i) { return D.P[i]; });
      if (!ids.length) return head('Store', 'Cart') + '<p class="soft" style="margin-top:20px">Your cart is empty.</p><a class="btn" style="margin-top:20px" href="#flashes">Browse ECU flashes</a></div>';
      return head('Store', 'Cart') + '<div style="margin-top:28px;max-width:820px">' + ids.map(function (id) { var p = D.P[id]; return '<div class="doc"><span><a href="#p-' + id + '">' + esc(p[0]) + '</a><br><span class="mute">' + esc(p[1]) + '</span></span><span style="display:flex;gap:8px;align-items:center;flex:none"><button class="btn sm ghost" type="button" data-qty="-1" data-id="' + id + '" aria-label="Remove one">−</button><b>' + state.cart[id] + '</b><button class="btn sm ghost" type="button" data-qty="1" data-id="' + id + '" aria-label="Add one">+</button></span></div>'; }).join('') + '<div class="note" style="margin-top:24px">Checkout is not connected in this prototype. On the live site this step collects options, shipping and payment, and keeps the agreement not to use purchased products on public roads. Paying with Ethereum earns a 5% discount: <a class="ul" href="#ethereum">see how</a>.</div></div></div>';
    }
  };

  function product(id) {
    var p = D.P[id]; if (!p) return notFound();
    var cats = catsOf(id), isFlash = id.indexOf('f-') === 0, dev = platKeys.filter(function (k) { return D.PLATFORMS[k].flash === id; })[0];
    var h = '<div class="wrap" style="padding-top:48px"><a class="crumb ul" href="#' + (cats[0] || (isFlash ? 'flashes' : 'parts')) + '">Back to ' + esc(title(cats[0] || (isFlash ? 'flashes' : 'parts'))) + '</a><div class="split" style="margin-top:6px">' + (pic(flashKey(id), p[0], 'flex:1 1 380px;min-width:0;width:auto;max-width:100%') || '<div class="ph" style="flex:1 1 380px">Product photos</div>') + '<div style="flex:1 1 380px;display:flex;flex-direction:column;gap:16px"><p class="kick">' + (isFlash ? 'ECU flash' : 'Part') + '</p><h1 style="font-size:clamp(26px,3.2vw,38px)">' + esc(p[0]) + '</h1>' + price(p) + (p[1].indexOf('–') > -1 || p[1] === 'See options' ? '<label>Options<select id="opt-' + id + '"><option>Choose an option</option><option>Options and option pricing load from the live listing</option></select></label>' : '') + '<button class="btn" type="button" data-add="' + id + '">Add to cart</button>';
    if (isFlash) h += '<ul class="soft" style="padding-left:20px;font-size:15px;display:flex;flex-direction:column;gap:6px">' + D.ORDER.map(function (o) { return '<li>' + esc(o) + '</li>'; }).join('') + '</ul><div class="chips"><a href="#info-sheets">Information sheet</a><a href="#shipping">Shipping tips</a><a href="#garage">ECU removal</a>' + (dev ? '<a href="#' + dev + '">Development and testing</a>' : '') + '</div>';
    h += '<p class="mute">The full description, options and photos carry over from the current listing. ' + esc(D.COMP) + ' <a class="ul" href="#california">California notice</a></p></div></div>';
    if (cats.length) h += '<h3 style="margin-top:56px">Found in</h3><div style="margin-top:16px">' + chips(cats) + '</div>';
    return h + '</div>';
  }
  function category(r) {
    var c = D.CATS[r], up = c.kind === 'make' ? 'flashes' : c.kind === 'brand' ? 'parts' : D.MAKES.filter(function (m) { return D.CATS[m].subs.indexOf(r) > -1; })[0];
    var h = head(c.kind === 'brand' ? 'Brand' : c.kind === 'make' ? 'Shop by make' : 'Flash and bike specific products', c.t, up);
    var extra = [];
    if (c.dev) extra.push(['Development and testing', c.dev]);
    if (c.garage) extra.push(['Garage help', c.garage]);
    if (c.dev && D.PLATFORMS[c.dev].garage) extra.push(['Garage help', D.PLATFORMS[c.dev].garage]);
    (c.links || []).forEach(function (l) { extra.push(l); });
    if (extra.length) h += '<div class="chips" style="margin-top:22px">' + extra.map(function (l) { return '<a href="#' + l[1] + '">' + esc(l[0]) + '</a>'; }).join('') + '</div>';
    if (c.subs) h += '<div class="grid" style="margin-top:32px">' + c.subs.map(function (s) { var n = (D.CATS[s].items || []).length; return '<a class="card" href="#' + s + '"><h3>' + esc(D.CATS[s].t) + '</h3><span class="mute" style="display:block;margin-top:10px">' + n + ' products</span></a>'; }).join('') + '</div>';
    if (c.items) h += '<p class="mute" style="margin:28px 0 16px">' + c.items.length + ' products</p>' + grid(c.items);
    return h + '</div>';
  }
  function platform(r) {
    var p = D.PLATFORMS[r], f = D.P[p.flash];
    var h = '<div class="wrap" style="padding-top:48px"><a class="crumb ul" href="#development">Back to Development and Testing</a><div class="split" style="align-items:center"><div style="flex:1 1 420px"><p class="kick">' + p.make + ' · ' + esc(p.years) + '</p><h1 style="margin-top:14px;font-size:clamp(34px,5vw,56px)">' + esc(p.model) + '</h1><p class="soft" style="margin-top:18px;font-size:18px">' + esc(p.blurb) + '</p><div style="display:flex;flex-wrap:wrap;gap:12px;margin-top:24px;align-items:center"><b class="disp" style="font-size:28px;margin-right:8px">' + esc(f[1]) + '</b><button class="btn" type="button" data-add="' + p.flash + '">Add ECU flash to cart</button><a class="btn ghost" href="#' + p.cat + '">Shop parts</a></div></div>' + (pic(r + '-photo', p.make + ' ' + p.model, 'flex:1 1 380px;min-width:0;width:auto;max-width:100%') || '<div class="ph" style="flex:1 1 380px">Photo: ' + esc(p.make + ' ' + p.model) + '</div>') + '</div>';
    h += '<div class="prose" style="margin-top:48px">' + p.sections.map(function (s) { return '<h3>' + esc(s[0]) + '</h3><p>' + esc(s[1]) + '</p>'; }).join('') + '' + (pic(r + '-chart', p.make + ' ' + p.model + ' dyno chart', 'aspect-ratio:auto;object-fit:contain;background:#fff') || (HAS ? '' : '<div class="ph" style="aspect-ratio:16/7">Dyno chart</div>')) + '</div>';
    h += '<h3 style="margin-top:56px">Performance Testing and Development</h3><div class="chips" style="margin-top:16px">' + p.tested.map(function (t) { return '<span>' + esc(t) + '</span>'; }).join('') + '</div>';
    if (p.tests) h += '<div class="chips" style="margin-top:14px">' + p.tests.map(function (t) { return '<a class="ul" href="#' + t[1] + '">' + esc(t[0]) + '</a>'; }).join('') + '</div>';
    if (p.videos.length) h += '<div class="grid" style="margin-top:24px;grid-template-columns:repeat(auto-fill,minmax(260px,1fr))">' + p.videos.map(function (v) { return video(v); }).join('') + '</div>';
    h += '<h3 style="margin-top:56px">Flash and Ordering</h3><div style="margin-top:16px">' + flashBox(p.flash) + '</div><ul class="soft" style="padding-left:20px;margin-top:16px;display:flex;flex-direction:column;gap:6px">' + D.ORDER.map(function (o) { return '<li>' + esc(o) + '</li>'; }).join('') + '</ul><div class="chips" style="margin-top:18px"><a href="#info-sheets">ECU information sheet</a><a href="#shipping">Shipping instructions</a>' + (p.garage ? '<a href="#' + p.garage + '">Garage help and ECU removal</a>' : '<a href="#garage">Garage help</a>') + '<a href="#contact">Ask David a question</a></div>';
    var items = D.CATS[p.cat].items.filter(function (i) { return i !== p.flash; }).slice(0, 8);
    h += '<div style="display:flex;flex-wrap:wrap;gap:12px 32px;align-items:baseline;justify-content:space-between;margin-top:56px"><h3>Shop Parts</h3><a class="ul" href="#' + p.cat + '">All ' + esc(D.CATS[p.cat].t) + '</a></div><div style="margin-top:20px">' + grid(items) + '</div><p class="mute" style="margin-top:28px">' + esc(D.COMP) + '</p></div>';
    return h;
  }
  function page(r) { var p = D.PAGES[r]; return head(p.kick, p.t, p.up) + '<div class="prose" style="margin-top:32px;max-width:900px">' + blocks(p.blocks) + '</div></div>'; }
  function notFound() { return head('Not found', 'Page not found') + '<a class="btn" style="margin-top:24px" href="#home">Back to home</a></div>'; }
  function render(r) {
    if (views[r]) return views[r]();
    if (r.indexOf('p-') === 0) return product(r.slice(2));
    if (D.CATS[r]) return category(r);
    if (D.PLATFORMS[r]) return platform(r);
    if (D.PAGES[r]) return page(r);
    return notFound();
  }
  function go() {
    var r = (location.hash || '#home').slice(1); if (!/^[a-z0-9-]+$/.test(r)) r = 'home';
    var stat = document.getElementById('pg-' + r);
    Array.prototype.forEach.call(document.querySelectorAll('[data-static]'), function (s) { s.hidden = s !== stat; });
    $('#view').innerHTML = stat ? '' : render(r);
    Array.prototype.forEach.call(document.querySelectorAll('nav a'), function (a) { a.classList.toggle('on', a.getAttribute('href') === '#' + r); });
    document.title = (r === 'home' ? '' : (r.indexOf('p-') === 0 && D.P[r.slice(2)] ? D.P[r.slice(2)][0] : title(r)) + ' · ') + 'Flashed by Vcyclenut';
    restore(); window.scrollTo(0, 0);
  }
  function count() { var n = 0; Object.keys(state.cart).forEach(function (k) { n += state.cart[k]; }); $('#cartn').textContent = n; }
  function restore() { Object.keys(state.form).forEach(function (id) { var e = document.getElementById(id); if (!e) return; if (e.type === 'checkbox') e.checked = !!state.form[id]; else e.value = state.form[id]; }); }

  document.addEventListener('click', function (e) {
    var a = e.target.closest('[data-add]'), q = e.target.closest('[data-qty]');
    if (a) { var id = a.getAttribute('data-add'); state.cart[id] = (state.cart[id] || 0) + 1; count(); a.textContent = 'Added. View cart'; a.removeAttribute('data-add'); a.addEventListener('click', function () { location.hash = 'cart'; }); }
    if (q) { var i = q.getAttribute('data-id'); state.cart[i] = (state.cart[i] || 0) + Number(q.getAttribute('data-qty')); if (state.cart[i] < 1) delete state.cart[i]; count(); go(); }
  });
  document.addEventListener('input', function (e) { var t = e.target; if (t.id && t.id.indexOf('f-') !== 0) state.form[t.id] = t.type === 'checkbox' ? t.checked : t.value; });
  [['contact-form', 'c-msg'], ['release-form', 'r-msg']].forEach(function (f) {
    document.getElementById(f[0]).addEventListener('submit', function (e) { e.preventDefault(); document.getElementById(f[1]).textContent = 'Prototype only: nothing was sent. On the live site this form goes to David.'; });
  });

  // Bike finder: make, then model, then year.
  var mk = $('#f-make'), md = $('#f-model'), yr = $('#f-year');
  function opts(sel, first, list) { sel.innerHTML = '<option value="">' + first + '</option>' + list.map(function (o) { return '<option>' + esc(o) + '</option>'; }).join(''); }
  var makes = []; D.FINDER.forEach(function (f) { if (makes.indexOf(f[0]) < 0) makes.push(f[0]); });
  opts(mk, 'Select make', makes);
  function pick() { return D.FINDER.filter(function (f) { return f[0] === mk.value && f[1] === md.value; })[0]; }
  mk.addEventListener('change', function () { opts(md, 'Select model', D.FINDER.filter(function (f) { return f[0] === mk.value; }).map(function (f) { return f[1]; })); opts(yr, 'Select year', []); });
  md.addEventListener('change', function () { var f = pick(), ys = []; if (f) for (var y = f[3]; y >= f[2]; y--) ys.push(y); opts(yr, 'Select year', ys); });
  $('#finder').addEventListener('submit', function (e) { e.preventDefault(); var f = pick(); if (f) location.hash = f[4]; else $('#f-msg').textContent = 'Choose a make and model first.'; });

  Array.prototype.forEach.call(document.querySelectorAll('[data-img]'), function (el) { var k = el.getAttribute('data-img'); if (!IMG[k]) return; var i = document.createElement('img'); i.className = 'pic'; i.src = IMG[k]; i.alt = el.getAttribute('data-alt') || ''; i.style.cssText = el.getAttribute('data-style') || ''; el.parentNode.replaceChild(i, el); });
  document.addEventListener('error', function (e) { var t = e.target; if (t && t.tagName === 'IMG' && t.className === 'pic') { var d = document.createElement('div'); d.className = 'ph'; d.style.cssText = t.style.cssText; d.textContent = t.alt || 'Photo'; t.parentNode.replaceChild(d, t); } }, true);
  $('#home-platforms').innerHTML = platKeys.map(platCard).join('');
  $('#home-cats').innerHTML = D.BRANDS.map(function (r) { return '<a href="#' + r + '" style="border:1px solid var(--line2);border-radius:8px;padding:18px 20px;font:600 14px Inter,sans-serif">' + esc(D.CATS[r].t) + '</a>'; }).join('');
  $('#home-specials').innerHTML = D.SPECIALS.slice(0, 4).map(card).join('');

  function start() { count(); go(); }
  window.addEventListener('hashchange', go);
  start();
})();
