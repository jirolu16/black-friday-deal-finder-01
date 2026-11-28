// Card rendering for one deal.
import { discountPct, savings, dealScore, verdictFor } from './scoring.js';
import { CHECKED_LABEL, DEALS } from './deals.js';
export const money = (n) => '$' + n.toFixed(2);
const COLORS = ['#b45309', '#0f766e', '#1d4ed8', '#be185d', '#6d28d9', '#15803d', '#c2410c', '#0369a1'];
function tileColor(cat) {
  let h = 0; for (const c of cat) h = (h * 31 + c.charCodeAt(0)) % 997;
  return COLORS[h % COLORS.length];
}
function initials(name) {
  return name.split(/\s+/).filter(Boolean).slice(0, 2).map((w) => w[0].toUpperCase()).join('');
}
export function alsoAt(deal) {
  if (!deal.key) return [];
  return DEALS.filter((x) => x.key === deal.key && x !== deal);
}
export function renderCard(deal) {
  const el = document.createElement('article');
  el.className = 'card';
  const pct = discountPct(deal), score = dealScore(deal), v = verdictFor(score);
  const others = alsoAt(deal).map((o) => `<p class="also">Also at: ${o.store} ${money(o.price)}</p>`).join('');
  el.innerHTML = `<div class="tile" style="background:${tileColor(deal.category)}">${initials(deal.name)}</div>
    <h3>${deal.name}</h3><p class="meta">${deal.store} · ${deal.category}</p>
    <p class="price">${money(deal.price)} <s>${money(deal.was)}</s> <span class="pill">-${pct}%</span></p>
    <p><span class="badge ${v.cls}">${v.label}</span> <span class="save">Save ${money(savings(deal))}</span></p>
    <div class="meter"><span style="width:${score}%"></span></div><p class="score">Deal score ${score}/99</p>
    ${deal.note ? `<p class="note">${deal.note}</p>` : ''}${others}
    <p class="source">Price read at: ${deal.source} · ${CHECKED_LABEL}</p>
    <a class="btn" href="${deal.url}" target="_blank" rel="noopener">View at ${deal.store}</a>`;
  return el;
}
