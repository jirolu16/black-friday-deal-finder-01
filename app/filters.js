// Pure filtering and sorting helpers for the deal list.
import { discountPct, savings, dealScore } from './scoring.js';
export function categoriesOf(deals) {
  return [...new Set(deals.map((x) => x.category))].sort();
}
export function storesOf(deals) {
  return [...new Set(deals.map((x) => x.store))].sort();
}
export function sortDeals(deals, mode = 'score') {
  const out = [...deals];
  const by = {
    score: (a, b) => dealScore(b) - dealScore(a),
    pct: (a, b) => discountPct(b) - discountPct(a),
    saving: (a, b) => savings(b) - savings(a),
    'price-asc': (a, b) => a.price - b.price,
    'price-desc': (a, b) => b.price - a.price,
  };
  return out.sort(by[mode] || by.score);
}
export function filterDeals(deals, { q = '', cat = '', store = '', min = 0 } = {}) {
  const needle = q.trim().toLowerCase();
  return deals.filter((x) => {
    if (cat && x.category !== cat) return false;
    if (store && x.store !== store) return false;
    if (min && discountPct(x) < min) return false;
    if (needle && !(x.name + ' ' + x.store + ' ' + x.category).toLowerCase().includes(needle)) return false;
    return true;
  });
}
