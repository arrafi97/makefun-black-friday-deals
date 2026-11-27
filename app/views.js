// DealHound's pages: the deal list and one deal's detail page.
// Both are plain strings rendered into #app; every price, verdict and
// check time on screen comes from data.js, never from the network.

import { CHECKED_LABEL, deals } from './data.js';
import { discountPct, money, pctText, saved, storeClass, verdict } from './verdict.js';

function esc(s) {
  return String(s)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

export function dealCard(d) {
  const v = verdict(d);
  return `<article class="card">
    <div class="card-top">
      <span class="store ${storeClass(d.store)}">${esc(d.store)}</span>
      <span class="cat">${esc(d.category)}</span>
    </div>
    <h3><a href="#/deal/${d.id}">${esc(d.title)}</a></h3>
    <div class="prices">
      <span class="now">${money(d.price)}</span>
      <span class="was">${money(d.was)}</span>
      <span class="off">${pctText(d)}</span>
    </div>
    <p class="save">You save ${money(saved(d))}</p>
    <p class="verdict ${v.tone}">${esc(v.label)}</p>
    <p class="evidence">${esc(d.note)}</p>
    <p class="checked">Checked ${esc(CHECKED_LABEL)} · via ${esc(d.source)}</p>
    <a class="shop" href="${esc(d.url)}" target="_blank" rel="noopener">Shop at ${esc(d.store)} ↗</a>
  </article>`;
}

export function listPage(state, visible, total) {
  const best = [...deals].sort((a, b) => discountPct(b) - discountPct(a))[0];
  const bestPct = Math.round(discountPct(best) * 100);
  const stores = [...new Set(deals.map((d) => d.store))].length;
  const cats = [...new Set(deals.map((d) => d.category))].length;
  const cards = visible.map(dealCard).join('');
  const empty = visible.length === 0
    ? '<p class="empty">No deals match those filters. Clear the search or pick another category.</p>'
    : '';
  return `<section class="hero">
    <p class="kicker">BLACK FRIDAY &amp; CYBER MONDAY · 27–30 NOV 2026</p>
    <h1>Real deals, checked today.</h1>
    <p class="lede">Every price below was checked on Friday 27 November 2026 against the
    store or a named deals roundup. Each deal carries its sale price, its usual price,
    when it was checked, and an honest signal for whether it is really a deal.</p>
    <div class="stats">
      <div><strong>${deals.length}</strong><span>verified deals</span></div>
      <div><strong>${stores}</strong><span>stores</span></div>
      <div><strong>${cats}</strong><span>categories</span></div>
      <div><strong>${bestPct}%</strong><span>biggest cut</span></div>
    </div>
  </section>
  <section class="controls" aria-label="Find a deal">
    <input id="q" type="search" placeholder="Search deals — try “dyson”, “TV”, “AirPods”…" value="${esc(state.q)}" aria-label="Search deals">
    <div class="chips" role="group" aria-label="Category">
      ${['All', ...[...new Set(deals.map((d) => d.category))].sort()].map((c) =>
        `<button type="button" class="chip${state.category === c ? ' on' : ''}" data-cat="${esc(c)}">${esc(c)}</button>`).join('')}
    </div>
    <div class="selects">
      <label>Store
        <select id="store">
          <option value="All">All stores</option>
          ${['Amazon', 'Best Buy', 'Target', 'Walmart'].map((s) =>
            `<option${state.store === s ? ' selected' : ''}>${s}</option>`).join('')}
        </select>
      </label>
      <label>Min. discount
        <select id="mindisc">
          ${[['0', 'Any discount'], ['0.2', '20% or more'], ['0.3', '30% or more'], ['0.4', '40% or more'], ['0.5', '50% or more']].map(([v, l]) =>
            `<option value="${v}"${String(state.minDisc) === v ? ' selected' : ''}>${l}</option>`).join('')}
        </select>
      </label>
      <label>Sort by
        <select id="sort">
          ${[['verdict', 'Best verdict first'], ['pct', 'Biggest % off'], ['saved', 'Biggest $ saved'], ['price', 'Lowest price'], ['az', 'Name A–Z']].map(([v, l]) =>
            `<option value="${v}"${state.sort === v ? ' selected' : ''}>${l}</option>`).join('')}
        </select>
      </label>
    </div>
    <p class="count">${visible.length} of ${total} deals · sorted by ${esc(sortLabel(state.sort))}</p>
  </section>
  <section class="grid" aria-label="Deals">${cards}</section>
  ${empty}
  <section class="method">
    <h2>How a deal earns its signal</h2>
    <ul>
      <li><span class="verdict new-low">REAL DEAL · New low</span> — a source says this is the lowest price it has tracked.</li>
      <li><span class="verdict deep">REAL DEAL · Deep cut</span> — 50% or more off the usual price.</li>
      <li><span class="verdict strong">Strong price</span> — 30–49% off.</li>
      <li><span class="verdict decent">Decent · check history</span> — 15–29% off; worth it if you need it now.</li>
      <li><span class="verdict routine">Routine sale</span> — under 15% off; the discount is thin.</li>
    </ul>
    <p>Prices move during Black Friday week — confirm the price at checkout before you buy.
    Store links open the store's own search for the exact product. DealHound is an
    independent finder, not affiliated with any store named here.</p>
  </section>`;
}

function sortLabel(sort) {
  return { verdict: 'best verdict', pct: 'biggest % off', saved: 'biggest $ saved', price: 'lowest price', az: 'name A–Z' }[sort] || 'best verdict';
}

export function detailPage(d) {
  const v = verdict(d);
  const others = deals.filter((x) => x.group && d.group && x.group === d.group && x.id !== d.id);
  const compare = others.length === 0 ? '' : `<section class="compare">
    <h2>Same product, other stores</h2>
    <table>
      <thead><tr><th>Store</th><th>Price</th><th>Usual</th><th>Discount</th><th></th></tr></thead>
      <tbody>
        <tr class="here"><td>${esc(d.store)}</td><td>${money(d.price)}</td><td>${money(d.was)}</td><td>${pctText(d)}</td><td>this deal</td></tr>
        ${others.map((o) => `<tr><td>${esc(o.store)}</td><td>${money(o.price)}</td><td>${money(o.was)}</td><td>${pctText(o)}</td><td><a href="#/deal/${o.id}">view →</a></td></tr>`).join('')}
      </tbody>
    </table>
    <p class="cheapest">Cheapest today: <strong>${esc(cheapest([d, ...others]).store)} at ${money(cheapest([d, ...others]).price)}</strong>.</p>
  </section>`;
  return `<p class="back"><a href="#/">← All deals</a></p>
  <article class="detail">
    <div class="card-top">
      <span class="store ${storeClass(d.store)}">${esc(d.store)}</span>
      <span class="cat">${esc(d.category)}</span>
    </div>
    <h1>${esc(d.title)}</h1>
    <div class="prices big">
      <span class="now">${money(d.price)}</span>
      <span class="was">${money(d.was)}</span>
      <span class="off">${pctText(d)}</span>
    </div>
    <p class="save">You save ${money(saved(d))} off the usual price of ${money(d.was)}.</p>
    <p class="verdict ${v.tone} big">${esc(v.label)}</p>
    <p class="evidence big">${esc(d.note)}</p>
    <dl class="facts">
      <div><dt>Store</dt><dd>${esc(d.store)}</dd></div>
      <div><dt>Checked</dt><dd>${esc(CHECKED_LABEL)}</dd></div>
      <div><dt>Price read at</dt><dd>${esc(d.source)}</dd></div>
      <div><dt>Sale runs</dt><dd>Black Friday, 27 Nov – Cyber Monday, 30 Nov 2026</dd></div>
    </dl>
    <a class="shop big" href="${esc(d.url)}" target="_blank" rel="noopener">Shop at ${esc(d.store)} ↗</a>
    <p class="fine">Prices can change during the sale — confirm at checkout. The link opens the
    store's own search for this exact product.</p>
  </article>
  ${compare}`;
}

function cheapest(list) {
  return list.reduce((a, b) => (b.price < a.price ? b : a));
}

export function missingPage() {
  return `<p class="back"><a href="#/">← All deals</a></p>
  <p class="empty">That deal is not in this finder. <a href="#/">Back to all deals</a>.</p>`;
}
