// The deal signal: one honest verdict per deal, computed from the two
// prices and the evidence the source gave. Nothing here invents a claim:
// "new low" needs a source that says so (deal.low); everything else is
// judged on the discount alone, and small cuts are called routine.

export function discountPct(deal) {
  return (deal.was - deal.price) / deal.was;
}

export function saved(deal) {
  return deal.was - deal.price;
}

export function money(n) {
  return '$' + n.toFixed(2).replace(/\.00$/, '');
}

export function pctText(deal) {
  return Math.round(discountPct(deal) * 100) + '% off';
}

// Returns { key, label, tone } — tone is a CSS class suffix.
export function verdict(deal) {
  const pct = discountPct(deal);
  if (deal.low) return { key: 'new-low', label: 'REAL DEAL · New low', tone: 'new-low' };
  if (pct >= 0.5) return { key: 'deep', label: 'REAL DEAL · Deep cut', tone: 'deep' };
  if (pct >= 0.3) return { key: 'strong', label: 'Strong price', tone: 'strong' };
  if (pct >= 0.15) return { key: 'decent', label: 'Decent · check history', tone: 'decent' };
  return { key: 'routine', label: 'Routine sale', tone: 'routine' };
}

// Verdict strength, for the "best verdict first" sort.
export function verdictRank(deal) {
  const order = { 'new-low': 0, deep: 1, strong: 2, decent: 3, routine: 4 };
  return order[verdict(deal).key];
}

export function storeClass(store) {
  return 'store-' + store.toLowerCase().replace(/[^a-z0-9]+/g, '-');
}
