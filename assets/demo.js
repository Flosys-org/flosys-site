/* FLOSYS — the shared self-serve script, on every page:
 *   1. keeps ?ref= (an SDR's or partner's code) and ?s= (a shared demo link) for the visit;
 *   2. writes every sign-up link: a[data-signup="<plan id>"] → portal.flosys.org/start?plan=…&ref=…&demo=…;
 *   3. corrects prices, plan names and free-trial lines from HQ's public price list and takes a plan that is
 *      not open off the page (the numbers in the HTML are the price sheet's at build time: build/prices.mjs);
 *   4. the "Test Flo for your business" demo box: fills every <div data-demo-box>;
 *   5. first-party counting with no cookie and no third-party script (view, signup_click, share, voice_demo).
 * The API is HQ's: POST/GET https://hq.flosys.org/api/public/demo. A test may point it elsewhere with
 * window.FLO_DEMO_API / window.FLO_DEMO_POLL_MS before this script runs. */
(function () {
  'use strict';
  var API = window.FLO_DEMO_API || 'https://hq.flosys.org/api/public/demo';
  var PRICES = window.FLO_PRICES_API || 'https://hq.flosys.org/api/public/prices';
  var SIGNUP = 'https://portal.flosys.org/start';
  var POLL_MS = Number(window.FLO_DEMO_POLL_MS) || 3000;
  var MAX_POLL_MS = 35 * 60 * 1000;
  var WORK_LINE = '346-590-6353', WORK_TEL = '+13465906353';
  var SMS_TERMS = 'https://flosys-org.github.io/a2p-legal/sms-terms/', SMS_PRIVACY = 'https://flosys-org.github.io/a2p-legal/sms-privacy/';
  // The consent wording is sent with the request exactly as the visitor saw it.
  var CONSENT = 'I agree to get demo texts from Flosys at this number. Message and data rates may apply. Reply STOP to opt out.';

  /* ---------- small helpers ---------- */
  function store(kind) { try { return kind === 'local' ? window.localStorage : window.sessionStorage; } catch (e) { return null; } }
  function sget(kind, k) { try { var s = store(kind); return s ? s.getItem(k) : null; } catch (e) { return null; } }
  function sset(kind, k, v) { try { var s = store(kind); if (s) { if (v == null) s.removeItem(k); else s.setItem(k, v); } } catch (e) {} }
  function clean(v) { return String(v == null ? '' : v).replace(/[^A-Za-z0-9_-]/g, '').slice(0, 60); }
  function money(n) { return '$' + Number(n).toLocaleString('en-US'); }
  function el(tag, cls, text) { var e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; }
  var query; try { query = new URLSearchParams(location.search); } catch (e) { query = { get: function () { return null; } }; }

  /* ---------- 1. ref, share, visitor ---------- */
  var ref = clean(query.get('ref'));
  if (ref) { sset('session', 'flo:ref', ref); sset('local', 'flo:ref', ref); }
  else ref = clean(sget('session', 'flo:ref') || sget('local', 'flo:ref'));
  var share = clean(query.get('s'));
  if (share) sset('session', 'flo:share', share); else share = clean(sget('session', 'flo:share'));
  var visitor = clean(sget('local', 'flo:vid'));
  if (!visitor) {
    try { var b = new Uint8Array(12); window.crypto.getRandomValues(b); visitor = Array.prototype.map.call(b, function (x) { return ('0' + x.toString(16)).slice(-2); }).join(''); }
    catch (e) { visitor = String(Math.random()).slice(2) + String(Date.now()); }
    sset('local', 'flo:vid', visitor);
  }

  /* ---------- the demo this tab is in (kept for a reload) ---------- */
  var demo = null;
  try { demo = JSON.parse(sget('session', 'flo:demo') || 'null'); } catch (e) { demo = null; }
  if (demo && (!demo.t || !demo.at || Date.now() - demo.at > MAX_POLL_MS)) demo = null;
  function saveDemo(d) { demo = d; sset('session', 'flo:demo', d ? JSON.stringify(d) : null); rewriteSignups(); }

  /* ---------- 2. sign-up links ---------- */
  function signupHref(plan) {
    var q = [];
    if (plan) q.push('plan=' + encodeURIComponent(plan));
    if (ref) q.push('ref=' + encodeURIComponent(ref));
    if (demo && demo.t) q.push('demo=' + encodeURIComponent(demo.t));
    return SIGNUP + (q.length ? '?' + q.join('&') : '');
  }
  function rewriteSignups() {
    var links = document.querySelectorAll('a[data-signup]');
    for (var i = 0; i < links.length; i++) links[i].setAttribute('href', signupHref(clean(links[i].getAttribute('data-signup'))));
  }
  rewriteSignups();

  /* ---------- 5. counting ---------- */
  function track(kind, extra) {
    var body = { action: 'event', kind: kind, page: location.pathname, visitor: visitor, ref: ref || null, share: share || null };
    if (extra) for (var k in extra) if (Object.prototype.hasOwnProperty.call(extra, k)) body[k] = extra[k];
    var text = JSON.stringify(body);
    try {
      // text/plain: a "simple" request, so the browser sends it without asking first and never holds up a click
      if (navigator.sendBeacon && navigator.sendBeacon(API, new Blob([text], { type: 'text/plain' }))) return;
    } catch (e) {}
    try { fetch(API, { method: 'POST', body: text, keepalive: true, headers: { 'Content-Type': 'text/plain' } }).catch(function () {}); } catch (e) {}
  }
  document.addEventListener('click', function (e) {
    var a = e.target && e.target.closest ? e.target.closest('a[data-signup], a[data-signup-click]') : null;
    if (!a) return;
    var plan = clean(a.getAttribute('data-signup') || a.getAttribute('data-signup-click'));
    track('signup_click', { plan: plan || null, t: demo && demo.t ? demo.t : null });
  }, true);
  document.addEventListener('flo:voice-demo', function () { track('voice_demo'); });

  /* ---------- 3. the price list ---------- */
  function applyPrices(j) {
    if (!j || !j.ok || !Array.isArray(j.self_serve)) return;          // an older list: the HTML stands
    var open = {};
    j.self_serve.forEach(function (p) { if (p && p.id) open[p.id] = p; });
    var each = function (sel, fn) { var n = document.querySelectorAll(sel); for (var i = 0; i < n.length; i++) fn(n[i]); };
    each('[data-plan]', function (n) { n.hidden = !open[n.getAttribute('data-plan')]; });
    each('[data-plan-closed]', function (n) { n.hidden = !!open[n.getAttribute('data-plan-closed')]; });
    each('[data-plans-closed]', function (n) { n.hidden = j.self_serve.length > 0; });
    each('a[data-signup]', function (n) { var id = n.getAttribute('data-signup'); if (id) n.hidden = !open[id]; });
    each('[data-pf]', function (n) {
      var parts = String(n.getAttribute('data-pf')).split('.'), p = open[parts[0]], f = parts[1];
      if (!p) return;
      if (f === 'label' && p.label) n.textContent = p.label;
      else if (f === 'monthly' && p.monthly != null) n.textContent = money(p.monthly);
      else if (f === 'setup') n.textContent = p.setup > 0 ? money(p.setup) + ' one-time setup' : 'No setup fee';
      else if (f === 'free') { if (p.free_line) { n.textContent = p.free_line; n.hidden = false; } else { n.textContent = ''; n.hidden = true; } }
      else if (f === 'does' && Array.isArray(p.does) && p.does.length) {
        while (n.firstChild) n.removeChild(n.firstChild);
        p.does.forEach(function (d) { n.appendChild(el('li', '', String(d))); });
      }
    });
  }
  if (window.fetch && document.querySelector('[data-plan], [data-pf], a[data-signup]')) {
    fetch(PRICES, { cache: 'no-store' }).then(function (r) { return r.ok ? r.json() : null; }).then(applyPrices).catch(function () { /* the sheet's numbers in the HTML stand */ });
  }

  /* ---------- 4. the demo box ---------- */
  var mounts = [];
  var BARS = '<span class="bars" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i></span>';
  var TEMPLATE =
    '<div class="demo-box panel glass">' +
      '<div class="db-head">' + BARS + '<h2 class="db-title">Test Flo for your business</h2></div>' +

      '<div class="db-step" data-step="form">' +
        '<p class="db-text">Enter your website and your mobile number. We read your website and your Google listing, so Flo can speak and text as your business. About two minutes, and no one from Flosys is involved.</p>' +
        '<form class="db-form" novalidate>' +
          '<label class="db-field"><span>Your business website</span><input class="db-in" name="website" type="text" inputmode="url" autocomplete="url" autocapitalize="none" autocorrect="off" spellcheck="false" placeholder="yourbusiness.com" maxlength="200"></label>' +
          '<label class="db-field"><span>Your mobile number</span><input class="db-in" name="mobile" type="tel" inputmode="tel" autocomplete="tel-national" placeholder="10-digit mobile number" maxlength="20"></label>' +
          '<div class="db-hp" aria-hidden="true"><label>Company<input name="company" type="text" tabindex="-1" autocomplete="off"></label></div>' +
          '<label class="db-consent"><input name="consent" type="checkbox"><span></span></label>' +
          '<p class="db-legal"><a href="' + SMS_TERMS + '">SMS Terms</a> · <a href="' + SMS_PRIVACY + '">SMS Privacy</a></p>' +
          '<button class="btn btn-primary btn-lg db-go" type="submit" disabled>Start my demo</button>' +
          '<p class="db-error" role="alert" hidden></p>' +
        '</form>' +
        '<p class="db-alt">Would rather not give a number? <button type="button" class="db-link" data-talk>Talk to Flo in your browser instead</button></p>' +
      '</div>' +

      '<div class="db-step" data-step="busy" hidden>' +
        '<p class="db-text db-busy-text">The demo is busy right now. You can still hear Flo: talk to her in your browser.</p>' +
        '<div class="db-row"><button type="button" class="btn btn-primary btn-lg" data-talk><span class="pulse" aria-hidden="true"></span>Talk to Flo</button>' +
        '<button type="button" class="btn btn-glass db-back">Try again</button></div>' +
      '</div>' +

      '<div class="db-step" data-step="call" hidden>' +
        '<div class="db-after" hidden>' +
          '<p class="db-that">That was Flo as <b class="db-biz"></b>.</p>' +
          '<div class="db-plan" hidden><div class="db-plan-top"><strong class="db-plan-label"></strong><span class="db-plan-price"></span></div>' +
            '<p class="db-plan-line"></p><p class="db-plan-free" hidden></p></div>' +
          '<div class="db-row"><a class="btn btn-primary btn-lg db-signup" data-signup-click="" href="' + SIGNUP + '">Choose a plan</a>' +
          '<a class="btn btn-glass db-all" href="/pricing">See all three plans</a></div>' +
          '<div class="db-share"><p>Know another owner who misses calls? Send them this demo:</p>' +
            '<div class="db-row"><button type="button" class="btn btn-glass db-copy">Copy link</button><button type="button" class="btn btn-glass db-native" hidden>Share</button></div></div>' +
        '</div>' +
        '<p class="db-status" role="status" aria-live="polite">Reading your website…</p>' +
        '<div class="db-ready" hidden>' +
          '<p class="db-readyline">Flo is ready as <b class="db-biz"></b>.</p>' +
          '<p class="db-still" hidden>You can still try the other way until the demo ends.</p>' +
          '<p class="db-how">Call this number from the mobile you entered.</p>' +
          '<a class="db-number" href="tel:' + WORK_TEL + '"></a>' +
          '<div class="db-opts">' +
            '<div class="db-opt"><strong>Hang up after the first ring</strong> — Flo texts you back as <span class="db-biz"></span>, the way she would text a caller you missed. Text her back and have a conversation.</div>' +
            '<div class="db-opt"><strong>Stay on the line</strong> — Flo answers by voice as <span class="db-biz"></span>. Ask her what a customer would ask.</div>' +
          '</div>' +
          '<p class="db-note">Every text says it is a Flosys demo. It works only from the mobile number you entered, for the next <span class="db-mins">30</span> minutes.</p>' +
          '<p class="db-live" role="status" aria-live="polite" hidden></p>' +
        '</div>' +
        '<div class="db-ended" hidden><p class="db-text">This demo has ended.</p></div>' +
        '<p class="db-again"><button type="button" class="db-link db-restart">Start a new demo</button></p>' +
      '</div>' +
    '</div>';

  function digitsOf(v) { var d = String(v || '').replace(/\D/g, ''); if (d.length === 11 && d.charAt(0) === '1') d = d.slice(1); return d.slice(0, 10); }
  function formatMobile(v) {
    var d = digitsOf(v);
    if (d.length < 4) return d;
    if (d.length < 7) return '(' + d.slice(0, 3) + ') ' + d.slice(3);
    return '(' + d.slice(0, 3) + ') ' + d.slice(3, 6) + '-' + d.slice(6);
  }
  function mobileOk(v) { return /^[2-9]\d{2}[2-9]\d{6}$/.test(digitsOf(v)); }
  function siteOf(v) { return String(v || '').trim().replace(/^https?:\/\//i, '').replace(/\s+/g, '').replace(/\/+$/, ''); }
  function siteOk(v) { return /^([a-z0-9]([a-z0-9-]*[a-z0-9])?\.)+[a-z]{2,}(:\d+)?(\/.*)?$/i.test(siteOf(v)); }

  function Mount(root) {
    var self = this;
    root.innerHTML = TEMPLATE;
    this.root = root;
    var $ = function (s) { return root.querySelector(s); };
    var all = function (s) { return root.querySelectorAll(s); };
    this.$ = $; this.all = all;
    if (root.getAttribute('data-demo-title') === 'off') { var t = $('.db-title'); t.className = 'db-title sr'; }
    $('.db-consent span').textContent = CONSENT;
    var form = $('.db-form'), site = $('[name="website"]'), mobile = $('[name="mobile"]'), consent = $('[name="consent"]'), go = $('.db-go'), err = $('.db-error');
    this.site = site;
    function ready() { return siteOk(site.value) && mobileOk(mobile.value) && consent.checked; }
    function refresh() { go.disabled = self.sending || !ready(); }
    site.addEventListener('input', refresh);
    mobile.addEventListener('input', function () {
      var atEnd = mobile.selectionStart == null || mobile.selectionStart >= mobile.value.length;
      if (atEnd) mobile.value = formatMobile(mobile.value);
      refresh();
    });
    mobile.addEventListener('blur', function () { mobile.value = formatMobile(mobile.value); });
    consent.addEventListener('change', refresh);
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      if (self.sending || !ready()) return;
      self.sending = true; go.disabled = true; go.textContent = 'Starting…'; err.hidden = true;
      var body = {
        action: 'start', website: siteOf(site.value), mobile: '+1' + digitsOf(mobile.value), consent: true, consent_text: CONSENT,
        visitor: visitor, ref: ref || null, share: share || null, page: location.pathname, company: $('[name="company"]').value || ''
      };
      fetch(API, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) })
        .then(function (r) { return r.json().catch(function () { return { ok: false, code: 'bad', error: '' }; }); })
        .then(function (d) {
          self.sending = false; go.textContent = 'Start my demo'; refresh();
          if (d && d.ok && d.t) {
            saveDemo({ t: d.t, number: d.number || '', number_words: d.number_words || d.number || '', window_minutes: d.window_minutes || 30, at: Date.now() });
            last = { ok: true, state: d.state || 'reading' };
            renderAll(); startPolling(true);
            var st = $('.db-status'); if (st && st.focus) { st.setAttribute('tabindex', '-1'); try { st.focus({ preventScroll: true }); } catch (e2) {} }
            return;
          }
          if (d && (d.code === 'busy' || d.code === 'closed')) { self.show('busy'); return; }
          err.textContent = (d && d.error) || "We couldn't start the demo. Please check the website and number and try again.";
          err.hidden = false;
        })
        .catch(function () {
          self.sending = false; go.textContent = 'Start my demo'; refresh();
          err.textContent = "We couldn't reach the demo. Check your connection and try again, or call " + WORK_LINE + '.';
          err.hidden = false;
        });
    });
    $('.db-back').addEventListener('click', function () { self.show('form'); });
    $('.db-restart').addEventListener('click', function () { stopPolling(); saveDemo(null); last = null; renderAll(); try { site.focus(); } catch (e) {} });
    var copy = $('.db-copy'), native = $('.db-native');
    copy.addEventListener('click', function () {
      var url = (last && last.share_url) || 'https://flosys.org/demo';
      var done = function () { copy.textContent = 'Copied'; setTimeout(function () { copy.textContent = 'Copy link'; }, 2500); };
      track('share', { how: 'copy', t: demo && demo.t ? demo.t : null });
      if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(url).then(done, function () { fallbackCopy(url); done(); });
      else { fallbackCopy(url); done(); }
    });
    if (navigator.share) {
      native.hidden = false;
      native.addEventListener('click', function () {
        var url = (last && last.share_url) || 'https://flosys.org/demo';
        track('share', { how: 'native', t: demo && demo.t ? demo.t : null });
        try { navigator.share({ title: 'Test Flo for your business', text: 'Hear and read an AI receptionist as your own business, in about two minutes.', url: url }).catch(function () {}); } catch (e) {}
      });
    }
  }
  function fallbackCopy(text) {
    try { var t = document.createElement('textarea'); t.value = text; t.setAttribute('readonly', ''); t.style.position = 'fixed'; t.style.opacity = '0'; document.body.appendChild(t); t.select(); document.execCommand('copy'); document.body.removeChild(t); } catch (e) {}
  }
  Mount.prototype.show = function (step) {
    var steps = this.all('.db-step');
    for (var i = 0; i < steps.length; i++) steps[i].hidden = steps[i].getAttribute('data-step') !== step;
    this.root.setAttribute('data-demo-step', step);
  };
  Mount.prototype.render = function () {
    var $ = this.$, all = this.all;
    if (!demo) { this.show('form'); this.root.removeAttribute('data-demo-state'); return; }
    var p = last || { state: 'reading' }, state = p.state || 'reading';
    var biz = p.business || 'your business';
    var over = state === 'done' || state === 'expired';
    var finished = !!p.finished || state === 'done';
    var known = state !== 'reading';
    this.show('call');
    this.root.setAttribute('data-demo-state', state + (finished ? ' finished' : ''));
    var names = all('.db-biz'); for (var i = 0; i < names.length; i++) names[i].textContent = biz;
    // reading
    var status = $('.db-status');
    status.hidden = known; status.textContent = 'Reading your website…';
    this.root.classList.toggle('db-busy', !known);
    // the number and the two ways
    var ready = $('.db-ready');
    ready.hidden = !known || over;
    var num = $('.db-number');
    num.textContent = demo.number_words || demo.number || '';
    if (demo.number) num.setAttribute('href', 'tel:' + demo.number);
    $('.db-mins').textContent = String(demo.window_minutes || 30);
    $('.db-readyline').hidden = finished;
    $('.db-still').hidden = !finished;
    var live = $('.db-live'), words = '';
    if (state === 'called') words = 'Flo saw your call.';
    else if (state === 'texting') words = 'Flo texted you. Check your phone and text her back.' + (p.texts_out ? ' (' + p.texts_out + (p.texts_out === 1 ? ' text' : ' texts') + ' from Flo so far)' : '');
    else if (state === 'voice') words = "You're on the line with Flo.";
    if (live.textContent !== words) live.textContent = words;
    live.hidden = !words;
    // after
    var after = $('.db-after');
    after.hidden = !finished;
    if (finished) {
      var plan = p.plan, box = $('.db-plan'), sign = $('.db-signup');
      box.hidden = !plan;
      if (plan) {
        $('.db-plan-label').textContent = plan.label || '';
        $('.db-plan-price').textContent = plan.monthly != null ? money(plan.monthly) + ' a month' : '';
        $('.db-plan-line').textContent = plan.one_line || '';
        var free = $('.db-plan-free'); free.textContent = plan.free_line || ''; free.hidden = !plan.free_line;
        sign.textContent = 'Start with ' + (plan.label || 'this plan');
        sign.setAttribute('data-signup-click', plan.id || '');
      } else { sign.textContent = 'Choose a plan'; sign.setAttribute('data-signup-click', ''); }
      sign.setAttribute('href', p.signup_url || signupHref(plan && plan.id));
    }
    $('.db-ended').hidden = !(over && !finished);
    $('.db-again').hidden = !over;
  };

  var last = null, timer = null, polling = false, fails = 0;
  function renderAll() { for (var i = 0; i < mounts.length; i++) mounts[i].render(); }
  function stopPolling() { polling = false; if (timer) { clearTimeout(timer); timer = null; } }
  function startPolling(soon) {
    if (!demo) return;
    polling = true;
    if (timer) clearTimeout(timer);
    timer = setTimeout(pollOnce, soon ? Math.min(POLL_MS, 1200) : POLL_MS);
  }
  function pollOnce() {
    timer = null;
    if (!polling || !demo) return;
    if (Date.now() - demo.at > MAX_POLL_MS) { last = last || {}; last.state = 'expired'; stopPolling(); renderAll(); return; }
    if (document.hidden) return;                                   // resumed by visibilitychange
    fetch(API + '?t=' + encodeURIComponent(demo.t), { cache: 'no-store' })
      .then(function (r) { return r.json().catch(function () { return null; }); })
      .then(function (d) {
        if (!demo) return;
        if (d && d.ok) {
          fails = 0; last = d; renderAll();
          if (d.state === 'done' || d.state === 'expired') { stopPolling(); return; }
        } else if (d && d.ok === false) {
          // the token is not known any more: the demo is over
          last = { ok: true, state: 'expired', finished: !!(last && last.finished), business: last && last.business, plan: last && last.plan, signup_url: last && last.signup_url, share_url: last && last.share_url };
          stopPolling(); renderAll(); return;
        } else fails++;
        if (polling) timer = setTimeout(pollOnce, fails > 3 ? POLL_MS * 3 : POLL_MS);
      })
      .catch(function () { fails++; if (polling) timer = setTimeout(pollOnce, fails > 3 ? POLL_MS * 3 : POLL_MS); });
  }
  document.addEventListener('visibilitychange', function () { if (!document.hidden && polling && !timer) pollOnce(); });

  var holders = document.querySelectorAll('[data-demo-box]');
  for (var h = 0; h < holders.length; h++) mounts.push(new Mount(holders[h]));
  if (mounts.length) {
    renderAll();
    if (demo) startPolling(true);
    track('view');
    // a shared or referred link to the demo page lands on the box itself
    if (/^\/demo(\.html)?\/?$/.test(location.pathname) && (query.get('s') || query.get('ref')) && !demo) {
      var first = mounts[0];
      setTimeout(function () {
        try { first.root.scrollIntoView({ block: 'center' }); first.site.focus({ preventScroll: true }); } catch (e) {}
      }, 60);
    }
  }
})();
