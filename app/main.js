// DealHound's wiring: hash routes, search and filters, and the ?shot=
// presets the screenshot script uses for deterministic views.
// Routes: #/ the list, #/deal/<id> one deal. The page never fetches
// anything: the deals live in data.js and the state lives in the URL hash.

import { deals } from './data.js';
import { discountPct, saved, verdictRank } from './verdict.js';
import { detailPage, listPage, missingPage } from './views.js';

const app = document.getElementById('app');

const state = { q: '', category: 'All', store: 'All', minDisc: 0, sort: 'verdict' };

function applyShotPreset() {
  const shot = new URLSearchParams(location.search).get('shot');
  if (shot === 'search') {
    state.q = 'dyson';
    state.sort = 'pct';
  } else if (shot === 'tvs') {
    state.category = 'TVs';
    state.sort = 'pct';
  }
}

function visibleDeals() {
  const q = state.q.trim().toLowerCase();
  let list = deals.filter((d) => {
    if (state.category !== 'All' && d.category !== state.category) return false;
    if (state.store !== 'All' && d.store !== state.store) return false;
    if (discountPct(d) < state.minDisc) return false;
    if (q && !(d.title + ' ' + d.store + ' ' + d.category).toLowerCase().includes(q)) return false;
    return true;
  });
  const by = {
    verdict: (a, b) => verdictRank(a) - verdictRank(b) || discountPct(b) - discountPct(a),
    pct: (a, b) => discountPct(b) - discountPct(a),
    saved: (a, b) => saved(b) - saved(a),
    price: (a, b) => a.price - b.price,
    az: (a, b) => a.title.localeCompare(b.title),
  }[state.sort] || ((a, b) => 0);
  return list.sort(by);
}

function bindControls() {
  const q = app.querySelector('#q');
  if (q) q.addEventListener('input', () => { state.q = q.value; rerenderListOnly(); });
  app.querySelectorAll('.chip').forEach((chip) => {
    chip.addEventListener('click', () => { state.category = chip.dataset.cat; render(); });
  });
  const store = app.querySelector('#store');
  if (store) store.addEventListener('change', () => { state.store = store.value; render(); });
  const minDisc = app.querySelector('#mindisc');
  if (minDisc) minDisc.addEventListener('change', () => { state.minDisc = Number(minDisc.value); render(); });
  const sort = app.querySelector('#sort');
  if (sort) sort.addEventListener('change', () => { state.sort = sort.value; render(); });
}

// Typing in search re-renders the grid without losing focus.
function rerenderListOnly() {
  const pos = app.querySelector('#q')?.selectionStart ?? 0;
  render();
  const q = app.querySelector('#q');
  if (q) { q.focus(); q.setSelectionRange(pos, pos); }
}

function render() {
  window.__shotReady = false;
  const match = location.hash.match(/^#\/deal\/([^/?]+)/);
  if (match) {
    const found = deals.find((d) => d.id === decodeURIComponent(match[1]));
    document.title = `${found ? found.title : 'Not found'} | DealHound`;
    app.innerHTML = found ? detailPage(found) : missingPage();
  } else {
    document.title = 'DealHound — Real Black Friday deals, checked today';
    const visible = visibleDeals();
    app.innerHTML = listPage(state, visible, deals.length);
    bindControls();
  }
  window.scrollTo(0, 0);
  window.__shotReady = true;
}

applyShotPreset();
window.addEventListener('hashchange', render);
render();
