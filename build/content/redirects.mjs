// /start and /signup: straight to sign-up, keeping ?plan= and ?ref= (and the ref kept from an earlier page).
import { ASSET_V, SITE } from '../lib.mjs';
import { SIGNUP } from '../prices.mjs';

const raw = (slug) => `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Sign up | Flosys</title>
<meta name="robots" content="noindex">
<meta http-equiv="refresh" content="1;url=${SIGNUP}">
<link rel="icon" href="/assets/favicon.svg?v=3" type="image/svg+xml">
<link rel="stylesheet" href="/assets/site.css?v=${ASSET_V}">
<script>
(function () {
  var to = '${SIGNUP}';
  try {
    var q = new URLSearchParams(location.search), out = [], clean = function (v) { return String(v || '').replace(/[^A-Za-z0-9_-]/g, '').slice(0, 60); };
    var plan = clean(q.get('plan')), ref = clean(q.get('ref'));
    if (ref) { try { sessionStorage.setItem('flo:ref', ref); localStorage.setItem('flo:ref', ref); } catch (e) {} }
    else { try { ref = clean(sessionStorage.getItem('flo:ref') || localStorage.getItem('flo:ref')); } catch (e) {} }
    var demo = ''; try { demo = encodeURIComponent(String((JSON.parse(sessionStorage.getItem('flo:demo') || '{}') || {}).t || '').slice(0, 200)); } catch (e) {}
    if (plan) out.push('plan=' + plan);
    if (ref) out.push('ref=' + ref);
    if (demo) out.push('demo=' + demo);
    if (out.length) to += '?' + out.join('&');
  } catch (e) {}
  location.replace(to);
})();
</script>
</head>
<body>
<main><div class="wrap legal">
<h1>Taking you to sign-up</h1>
<p>If nothing happens, <a href="${SIGNUP}">continue to sign-up</a>.</p>
<p><a href="${SITE}/">Back to flosys.org</a></p>
</div></main>
</body>
</html>
`;

export default ['start', 'signup'].map((slug) => ({ slug, raw: raw(slug), index: false, sitemap: false, title: 'Sign up | Flosys', description: 'Taking you to Flosys sign-up.' }));
