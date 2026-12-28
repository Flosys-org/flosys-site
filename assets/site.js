/* FLOSYS site — nav, the motion system's script half (scroll reveals, the cursor follower, hovers), the 3D sound
 * bars (desktop only, loaded after the page), Talk-to-Flo. The timings live in site.css (--dur-*, --ease-*, --stagger).
 * No library is needed for the page to work: three.js is fetched late and only on a wide screen without
 * reduced motion; reveals use IntersectionObserver. Hidden-initial styles are gated by the `js` class on <html>,
 * and the classes that hide an element before it scrolls in are added HERE, so a failed script hides nothing. */
(function () {
  'use strict';
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var mobile = window.matchMedia('(max-width: 860px)').matches;
  var WORK_LINE = '346-590-6353';

  /* ---------- Config: where the site gets a Flo web-call token ---------- */
  var FLOW = {
    // HQ endpoint that creates a Retell web-call access token for the Website Flo agent.
    tokenEndpoint: 'https://hq.flosys.org/api/public/website-flo/webcall',
    maxSeconds: 300
  };

  /* ---------- 3D scene ---------- */
  var scene, camera, renderer, orb, bars, stars, uniforms, clock, ready = false;
  var target = { x: 3.2, y: 0.6, scale: 0.38, hue: 0, wave: 1 };

  function initScene() {
    if (!window.THREE) return;
    var canvas = document.getElementById('scene');
    renderer = new THREE.WebGLRenderer({ canvas: canvas, antialias: true, alpha: true, powerPreference: 'high-performance' });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.75));
    renderer.setSize(window.innerWidth, window.innerHeight);
    scene = new THREE.Scene();
    camera = new THREE.PerspectiveCamera(38, window.innerWidth / window.innerHeight, 0.1, 100);
    camera.position.set(0, 0, 9);
    clock = new THREE.Clock();

    uniforms = {
      uTime: { value: 0 },
      uHue: { value: 0 },
      uWave: { value: 1 }
    };

    // Flo — five sound bars in the logo's colours (16 Nov 2026; she was a glass orb).
    // Each bar is a cylinder with a round cap at each end, so its height can change
    // without squashing the caps.
    var BAR_R = 0.2, BAR_X = [-1.2, -0.6, 0, 0.6, 1.2], BAR_H = [0.55, 1.15, 1.75, 1.15, 0.55], BAR_C = [0x7c3aed, 0xa78bfa, 0xffffff, 0xa78bfa, 0x7c3aed];
    var group = new THREE.Group();
    bars = [];
    for (var bi = 0; bi < 5; bi++) {
      var mat = new THREE.MeshBasicMaterial({ color: BAR_C[bi] });
      var body = new THREE.Mesh(new THREE.CylinderGeometry(BAR_R, BAR_R, 1, 32), mat);
      var top = new THREE.Mesh(new THREE.SphereGeometry(BAR_R, 32, 16), mat), bot = new THREE.Mesh(new THREE.SphereGeometry(BAR_R, 32, 16), mat);
      var bar = new THREE.Group(); bar.add(body); bar.add(top); bar.add(bot); bar.position.x = BAR_X[bi];
      bar.userData = { body: body, top: top, bot: bot, h: BAR_H[bi], cur: BAR_H[bi] };
      bars.push(bar); group.add(bar);
    }
    orb = { userData: { group: group } };
    group.position.x = mobile ? 1.4 : 3.2;
    group.position.y = mobile ? 2.4 : 0.6;
    group.scale.setScalar(mobile ? 0.28 : 0.38);
    scene.add(group);

    // Particle field.
    var N = mobile ? 380 : 800, pos = new Float32Array(N * 3), sz = new Float32Array(N);
    for (var k = 0; k < N; k++) {
      var r = 6 + Math.random() * 16, th = Math.random() * Math.PI * 2, ph = Math.acos(2 * Math.random() - 1);
      pos[k * 3] = r * Math.sin(ph) * Math.cos(th); pos[k * 3 + 1] = r * Math.sin(ph) * Math.sin(th) * 0.6; pos[k * 3 + 2] = -4 - Math.random() * 14;
      sz[k] = Math.random();
    }
    var pg = new THREE.BufferGeometry();
    pg.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    pg.setAttribute('aSize', new THREE.BufferAttribute(sz, 1));
    stars = new THREE.Points(pg, new THREE.ShaderMaterial({
      uniforms: uniforms, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
      vertexShader: 'attribute float aSize; uniform float uTime; varying float vA; void main(){ vec3 p = position; p.y += sin(uTime*0.3 + p.x*0.4)*0.25; vec4 mv = modelViewMatrix*vec4(p,1.0); gl_PointSize = (1.2 + aSize*2.4) * (150.0/ -mv.z); vA = 0.35 + aSize*0.65; gl_Position = projectionMatrix*mv; }',
      fragmentShader: 'varying float vA; void main(){ float d = length(gl_PointCoord-0.5); if(d>0.5) discard; float a = smoothstep(0.5,0.0,d); gl_FragColor = vec4(0.78,0.68,1.0, a*vA*0.5); }'
    }));
    scene.add(stars);

    // Soft ambient glow plane behind the orb.
    var glow = new THREE.Mesh(new THREE.PlaneGeometry(9, 9), new THREE.ShaderMaterial({
      uniforms: uniforms, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
      vertexShader: 'varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.0); }',
      fragmentShader: 'uniform float uHue; varying vec2 vUv; void main(){ float d = length(vUv-0.5); float a = smoothstep(0.5,0.0,d); a = a*a*0.55; vec3 c = mix(vec3(0.45,0.2,0.9), vec3(0.65,0.35,1.0), uHue); gl_FragColor = vec4(c, a); }'
    }));
    glow.position.z = -1.5;
    group.add(glow);

    window.addEventListener('resize', onResize);
    ready = true;
    document.documentElement.classList.add('has-scene');
    animate();
  }

  function onResize() {
    if (!ready) return;
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
  }

  var mouse = { x: 0, y: 0 }, drift = 0, talkMode = false, talkLive = false;
  window.addEventListener('pointermove', function (e) {
    mouse.x = (e.clientX / window.innerWidth - 0.5) * 2;
    mouse.y = (e.clientY / window.innerHeight - 0.5) * 2;
  }, { passive: true });

  function animate() {
    requestAnimationFrame(animate);
    var t = clock.getElapsedTime();
    uniforms.uTime.value = t;
    uniforms.uHue.value += (target.hue - uniforms.uHue.value) * 0.02;
    uniforms.uWave.value += (target.wave - uniforms.uWave.value) * 0.02;
    var g = orb.userData.group;
    // Layered sines with unrelated frequencies read as random but never jump.
    var p = drift * Math.PI * 2, ex = mobile ? 1.5 : 3.6, ey = mobile ? 2.6 : 1.7;
    var px = (Math.sin(p * 1.7 + 0.4) * 0.55 + Math.sin(p * 3.1 + 2.1) * 0.3 + Math.sin(p * 0.9 + 4.0) * 0.15) * ex;
    var py = (Math.cos(p * 1.3 + 1.2) * 0.5 + Math.sin(p * 2.6 + 0.7) * 0.3 + Math.cos(p * 0.7 + 3.3) * 0.2) * ey + (mobile ? 0.6 : 0);
    var ps = (mobile ? 0.28 : 0.38) * (0.85 + 0.25 * Math.sin(p * 2.2 + 1.0));
    if (talkMode) {
      target.x = 0; target.y = mobile ? 0.9 : 0.7; target.scale = mobile ? 0.75 : 1.05;
      target.hue = 0.8; target.wave = talkLive ? 2.6 + Math.sin(t * 9) * 0.6 : 1.4;
    } else {
      target.x = px; target.y = py; target.scale = ps;
      target.hue = 0.5 + 0.5 * Math.sin(p * 1.5); target.wave = 1 + 0.8 * (0.5 + 0.5 * Math.sin(p * 2.4 + 0.5));
    }
    var k = talkMode ? 0.06 : 0.022;
    g.position.x += (target.x - g.position.x) * k;
    g.position.y += (target.y - g.position.y) * k;
    var s = g.scale.x + (target.scale - g.scale.x) * (talkMode ? 0.06 : 0.03);
    g.scale.set(s, s, s);
    g.rotation.y = Math.sin(t * 0.3) * 0.18 + (talkMode ? 0 : mouse.x * 0.25);
    g.rotation.x = Math.sin(t * 0.2) * 0.06 + (talkMode ? 0 : mouse.y * 0.12);
    // The bars: a slow breath at rest, a quiet ripple while she listens, a full bounce while she talks.
    var lvl = uniforms.uWave.value;
    for (var i = 0; i < bars.length; i++) {
      var u = bars[i].userData, want;
      if (talkMode && talkLive) want = u.h * (0.35 + 0.65 * Math.abs(Math.sin(t * 7.5 + i * 1.9)) * (0.7 + 0.3 * Math.sin(t * 3.1 + i)));
      else if (talkMode) want = u.h * (0.55 + 0.12 * Math.sin(t * 4.5 - i * 0.7));
      else want = u.h * (0.92 + 0.08 * Math.sin(t * 1.9 - i * 0.6) + 0.1 * (lvl - 1) * Math.sin(t * 3.3 + i * 1.3));
      u.cur += (want - u.cur) * 0.25;
      var len = Math.max(0.001, u.cur);
      u.body.scale.y = len; u.top.position.y = len / 2; u.bot.position.y = -len / 2;
    }
    stars.rotation.z = t * 0.01;
    camera.position.x += ((talkMode ? 0 : mouse.x * 0.3) - camera.position.x) * 0.03;
    camera.position.y += ((talkMode ? 0 : -mouse.y * 0.2) - camera.position.y) * 0.03;
    camera.lookAt(0, 0, 0);
    renderer.render(scene, camera);
  }

  /* ---------- the scene is fetched after the page, on wide screens only ---------- */
  function loadScene() {
    var canvas = document.getElementById('scene');
    if (!canvas) return;
    if (reduce || mobile) { canvas.style.display = 'none'; return; }
    var go = function () {
      var s = document.createElement('script');
      s.src = 'https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js'; s.async = true;
      s.onload = function () { try { initScene(); } catch (e) { canvas.style.display = 'none'; } };
      s.onerror = function () { canvas.style.display = 'none'; };
      document.head.appendChild(s);
    };
    var idle = function () { if (window.requestIdleCallback) requestIdleCallback(go, { timeout: 2500 }); else setTimeout(go, 600); };
    if (document.readyState === 'complete') idle(); else window.addEventListener('load', idle);
  }

  /* ---------- scroll: Flo's drift + reveals ---------- */
  function initScroll() {
    var onScroll = function () { var max = document.documentElement.scrollHeight - window.innerHeight; drift = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0; };
    window.addEventListener('scroll', onScroll, { passive: true }); onScroll();
    if (reduce || !('IntersectionObserver' in window)) return;
    // Things below the fold fade up once as they arrive. Members of a group that arrive together are staggered.
    // Only what is still below the fold is ever hidden, and the classes come off again once it has arrived.
    var STAGGER = 70, REVEAL = 600;
    var done = function (el) { el.classList.remove('rv', 'in'); el.style.removeProperty('--rv-d'); };
    var io = new IntersectionObserver(function (entries) {
      var n = 0;
      entries.forEach(function (en) {
        if (!en.isIntersecting) return;
        var el = en.target, d = Math.min(n++, 5) * STAGGER;
        el.style.setProperty('--rv-d', d + 'ms'); el.classList.add('in'); io.unobserve(el);
        setTimeout(function () { done(el); }, d + REVEAL + 80);
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.05 });
    var sel = '.sec-head, .price-card, .svc-card, .steps li, .teaser-grid > *, .contact-card, .transcript, .cap, .link-card, .faq-item, .person, .values .panel, .alt-card, .compare-wrap, .calc, .prose > h2, .flowlist li, .mini-steps li, .plan-more, .story-card';
    document.querySelectorAll(sel).forEach(function (el) {
      if (el.closest('.demo-mount')) return;                  // the demo box is never hidden
      var r = el.getBoundingClientRect();
      if (r.top < window.innerHeight * 0.92) return;          // already on screen: leave it alone
      el.classList.add('rv'); io.observe(el);
    });
    document.querySelectorAll('.transcript').forEach(function (t) {
      var r = t.getBoundingClientRect(); if (r.top < window.innerHeight * 0.7) return;
      t.classList.add('tr-wait');
      t.querySelectorAll('.bubble').forEach(function (b, i) { b.style.transitionDelay = (i * 0.18) + 's'; });
      var o = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { t.classList.remove('tr-wait'); o.disconnect(); } }); }, { threshold: 0.25 });
      o.observe(t);
    });
  }

  /* ---------- Nav ---------- */
  var menuBtn = document.getElementById('menuBtn'), menu = document.getElementById('mobileMenu');
  if (menuBtn && menu) {
    menuBtn.addEventListener('click', function () {
      var open = menu.hidden; menu.hidden = !open; menuBtn.setAttribute('aria-expanded', String(open));
      menuBtn.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    });
    menu.querySelectorAll('a').forEach(function (a) { a.addEventListener('click', function () { menu.hidden = true; menuBtn.setAttribute('aria-expanded', 'false'); }); });
  }

  /* ---------- Talk to Flo (the browser voice demo) ---------- */
  var modal = document.getElementById('talk'), status = document.getElementById('talkStatus'), startBtn = document.getElementById('talkStart');
  var retell = null, callTimer = null, retellMod = null;
  function setStatus(msg) { if (status) status.textContent = msg; }
  function openTalk(e) { if (e) e.preventDefault(); if (!modal) return; modal.hidden = false; document.body.style.overflow = 'hidden'; document.body.classList.add('talk-open'); talkMode = true; if (startBtn) startBtn.focus(); }
  function closeTalk() { if (!modal) return; endCall(); modal.hidden = true; document.body.classList.remove('talk-open'); talkMode = false; document.body.style.overflow = ''; }
  function endCall() {
    if (callTimer) { clearTimeout(callTimer); callTimer = null; }
    if (retell) { try { retell.stopCall(); } catch (e) {} retell = null; }
    talkLive = false; document.body.classList.remove('talk-live');
    if (startBtn) { startBtn.innerHTML = '<span class="pulse" aria-hidden="true"></span>Start talking'; startBtn.disabled = false; }
  }
  function loadRetell() {
    if (retellMod) return Promise.resolve(retellMod);
    // jsDelivr's +esm build bundles the SDK's dependencies. PINNED to an exact 3.x (31 Oct 2026):
    // Retell retired the v2 web-call mint on 18 Oct; HQ now mints on /v3, whose answer
    // (call id, access token, transport, ICE servers) only the 3.x SDK can start.
    return import('https://cdn.jsdelivr.net/npm/retell-client-js-sdk@3.0.3/+esm').then(function (m) { retellMod = m; return m; });
  }
  if (modal && startBtn) {
    // delegated: the demo box adds its own "talk to Flo" button after this script has run
    document.addEventListener('click', function (e) {
      var t = e.target.closest ? e.target.closest('[data-talk]') : null; if (t) { openTalk(e); return; }
      var c = e.target.closest ? e.target.closest('[data-talk-close]') : null; if (c) closeTalk();
    });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && !modal.hidden) closeTalk(); });
    if (location.hash === '#talk') openTalk();

    startBtn.addEventListener('click', function () {
      if (retell) { endCall(); setStatus('Conversation ended. Start again anytime.'); return; }
      startBtn.disabled = true;
      setStatus('Connecting to Flo…');
      fetch(FLOW.tokenEndpoint, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ page: location.pathname }) })
        .then(function (r) { return r.json().catch(function () { return { ok: false, error: 'bad response' }; }).then(function (d) { if (!r.ok || !d.ok) { var e = new Error(d.error || ('HTTP ' + r.status)); e.kind = r.status === 429 ? 'limit' : 'token'; throw e; } return d; }); })
        .then(function (d) { return loadRetell().then(function () { return d; }); })
        .then(function (d) {
          var Client = retellMod && (retellMod.RetellWebClient || (retellMod.default && retellMod.default.RetellWebClient));
          if (!Client) throw new Error('sdk');
          retell = new Client();
          retell.on('call_started', function () {
            talkLive = true; document.body.classList.add('talk-live');
            setStatus('Flo is listening. Ask her anything, or ask her to answer like your receptionist.');
            startBtn.textContent = 'End conversation'; startBtn.disabled = false;
            try { document.dispatchEvent(new CustomEvent('flo:voice-demo')); } catch (e) {}
          });
          retell.on('call_ended', function () { endCall(); setStatus('Thanks for talking with Flo. Want to see her as your own business? Close this and test Flo for your business.'); });
          retell.on('error', function () { endCall(); setStatus("Couldn't hold the call. Try again, or call " + WORK_LINE + '.'); });
          callTimer = setTimeout(function () { endCall(); setStatus("That's the time limit for a chat here. To see Flo as your own business, close this and test Flo for your business."); }, FLOW.maxSeconds * 1000);
          // v3 connection details from HQ (/api/public/website-flo/webcall): all four go to startCall.
          // The v3 gateway only sends call_started / call_ended / error — the handlers above are all we listen to.
          var cfg = { callId: d.call_id, accessToken: d.access_token, sampleRate: 24000 };
          if (d.transport) cfg.transport = d.transport;
          if (d.ice_servers && d.ice_servers.length) cfg.iceServers = d.ice_servers;
          return retell.startCall(cfg);
        })
        .catch(function (err) {
          endCall();
          if (err && err.kind === 'limit') setStatus("You've reached the limit for browser chats for now. Call " + WORK_LINE + '.');
          else if (err && err.kind === 'token') setStatus("Flo's browser line isn't answering right now. Call " + WORK_LINE + " and she'll answer there.");
          else setStatus("Couldn't start the call in this browser. Call " + WORK_LINE + '.');
          try { console.warn('[flo]', err); } catch (e) {}
        });
    });
  }

  /* ---------- capability grid ---------- */
  (function () {
    var detail = document.getElementById('capDetail'); if (!detail) return;
    var caps = document.querySelectorAll('.cap'), bodies = detail.querySelectorAll('.cap-body');
    var closing = null;
    function hideAll() { if (closing) { clearTimeout(closing); closing = null; } detail.classList.remove('out'); bodies.forEach(function (b) { b.hidden = true; }); detail.hidden = true; }
    // close: the icon turns back at once, the panel fades away and is then taken out
    function closeAll(now) {
      caps.forEach(function (c) { c.setAttribute('aria-expanded', 'false'); });
      if (now || reduce || detail.hidden) { hideAll(); return; }
      detail.classList.remove('pop'); detail.classList.add('out'); closing = setTimeout(hideAll, 170);
    }
    caps.forEach(function (c) {
      c.addEventListener('click', function () {
        var open = c.getAttribute('aria-expanded') === 'true';
        if (open) { closeAll(); return; }
        closeAll(true);
        var body = detail.querySelector('[data-for="' + c.dataset.cap + '"]'); if (!body) return;
        c.setAttribute('aria-expanded', 'true'); detail.hidden = false; body.hidden = false;
        detail.classList.remove('pop'); void detail.offsetWidth; detail.classList.add('pop');
        var r = detail.getBoundingClientRect(); if (r.bottom > innerHeight || r.top < 0) detail.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'nearest' });
      });
    });
    var x = detail.querySelector('[data-cap-close]'); if (x) x.addEventListener('click', function () { closeAll(); });
  })();

  /* ---------- hover & cursor (a real mouse only: never on touch, never with reduced motion) ---------- */
  function initHover() {
    var fine = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    if (!fine || reduce) return;
    var el = function (cls, inner) { var e = document.createElement('i'); e.className = cls; e.setAttribute('aria-hidden', 'true'); if (inner) e.appendChild(document.createElement('i')); return e; };
    // a soft light that follows the pointer across a card (moved by transform), and the plan cards' moving border
    document.querySelectorAll('.panel').forEach(function (p) {
      if (p.closest('.demo-mount') || p.classList.contains('calc')) return;      // forms stay still
      var sh = el('shine', true), light = sh.firstChild, box = null; p.appendChild(sh);
      if (p.classList.contains('price-card')) p.appendChild(el('edge', true));
      p.addEventListener('pointerenter', function () { box = p.getBoundingClientRect(); });
      p.addEventListener('pointermove', function (e) {
        if (!box) box = p.getBoundingClientRect();
        light.style.transform = 'translate3d(' + (e.clientX - box.left) + 'px,' + (e.clientY - box.top) + 'px,0)';
      });
      p.addEventListener('pointerleave', function () { box = null; });
    });
    // magnetic pull: the main call-to-action buttons only. The button leans a few pixels toward the pointer.
    document.querySelectorAll('.btn-primary').forEach(function (b) {
      if (b.closest('.demo-mount')) return;
      var box = null;
      b.addEventListener('pointerenter', function () { box = b.getBoundingClientRect(); });
      b.addEventListener('pointermove', function (e) {
        if (b.disabled) return; if (!box) box = b.getBoundingClientRect();
        var x = (e.clientX - box.left - box.width / 2) * 0.16, y = (e.clientY - box.top - box.height / 2) * 0.24;
        b.style.setProperty('--bx', Math.max(-7, Math.min(7, x)) + 'px'); b.style.setProperty('--by', Math.max(-5, Math.min(5, y)) + 'px');
      });
      b.addEventListener('pointerleave', function () { box = null; b.style.removeProperty('--bx'); b.style.removeProperty('--by'); });
    });
    // The cursor: a small exact dot, and a larger follower that trails it with a little inertia. Over anything
    // clickable the follower closes down to a precise point. Inside form fields and the demo box both step aside
    // for the system cursor. It appears on the first real mouse movement, so a touch never shows it.
    var follow = el('cur cur-follow', true), dot = el('cur cur-dot', true), body = document.body;
    var CLICK = 'a, button, summary, label, [role="button"], input[type="checkbox"], input[type="submit"]';
    var NATIVE = 'input, textarea, select, [contenteditable], .demo-mount, .calc, .flow-chat, iframe';
    var cx = 0, cy = 0, fx = 0, fy = 0, live = false, running = false, hover = false;
    function frame() {
      var k = hover ? 0.42 : 0.2;                               // tighter on a target, so the point is exact
      fx += (cx - fx) * k; fy += (cy - fy) * k;
      follow.style.transform = 'translate3d(' + fx + 'px,' + fy + 'px,0)';
      if (Math.abs(cx - fx) + Math.abs(cy - fy) > 0.2) requestAnimationFrame(frame); else running = false;   // rests when it has caught up
    }
    function classify(t) {
      var native = !!(t && t.closest && t.closest(NATIVE));
      hover = !native && !!(t && t.closest && t.closest(CLICK));
      body.classList.toggle('cur-native', native); body.classList.toggle('cur-hover', hover);
    }
    window.addEventListener('pointermove', function (e) {
      if (e.pointerType && e.pointerType !== 'mouse') return;
      cx = e.clientX; cy = e.clientY;
      if (!live) { live = true; fx = cx; fy = cy; body.appendChild(follow); body.appendChild(dot); body.classList.add('cursor-on', 'cur-live'); classify(e.target); }
      dot.style.transform = 'translate3d(' + cx + 'px,' + cy + 'px,0)';
      if (!running) { running = true; requestAnimationFrame(frame); }
    }, { passive: true });
    document.addEventListener('pointerover', function (e) { if (live && (!e.pointerType || e.pointerType === 'mouse')) classify(e.target); });
    document.addEventListener('pointerdown', function (e) { if (!e.pointerType || e.pointerType === 'mouse') body.classList.add('cur-down'); });
    document.addEventListener('pointerup', function () { body.classList.remove('cur-down'); });
    document.documentElement.addEventListener('mouseleave', function () { body.classList.remove('cur-live'); });
    document.documentElement.addEventListener('mouseenter', function () { if (live) body.classList.add('cur-live'); });
  }

  // iOS only shows a pressed (:active) state on elements when the page listens for touches
  document.addEventListener('touchstart', function () {}, { passive: true });

  /* ---------- boot ---------- */
  loadScene();
  initScroll();
  initHover();
})();
