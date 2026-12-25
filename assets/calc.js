/* The missed-call sum (missed-call-cost page). Runs in the browser; nothing is sent anywhere. */
(function () {
  'use strict';
  var box = document.querySelector('[data-calc]'); if (!box) return;
  var f = function (n) { var el = box.querySelector('[name="' + n + '"]'); var v = el && el.value !== '' ? Number(el.value) : NaN; return isFinite(v) && v >= 0 ? v : NaN; };
  var money = function (n) { return '$' + Math.round(n).toLocaleString('en-US'); };
  var set = function (k, v) { var el = box.querySelector('[data-out="' + k + '"]'); if (el) el.textContent = v; };
  var empty = box.querySelector('.calc-empty'), result = box.querySelector('.calc-result'), note = box.querySelector('.calc-note');
  function run() {
    var missed = f('missed'), fresh = Math.min(f('fresh'), 10) / 10, won = Math.min(f('won'), 10) / 10, value = f('value');
    var ok = [missed, fresh, won, value].every(function (x) { return !isNaN(x); });
    empty.hidden = ok; result.hidden = !ok; note.hidden = !ok;
    if (!ok) return;
    var jobsWeek = missed * fresh * won, week = jobsWeek * value, jobsMonth = jobsWeek * 52 / 12;
    set('week', money(week)); set('month', money(week * 52 / 12)); set('year', money(week * 52));
    var j = jobsMonth < 10 ? Math.round(jobsMonth * 10) / 10 : Math.round(jobsMonth);
    set('jobs', 'about ' + j + (j === 1 ? ' job' : ' jobs'));
  }
  box.addEventListener('input', run);
})();
