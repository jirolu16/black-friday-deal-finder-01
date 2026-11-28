// DealCheck wiring: controls, stats, and rendering.
import { DEALS } from './deals.js';
import { categoriesOf, storesOf, filterDeals, sortDeals } from './filters.js';
import { discountPct, savings } from './scoring.js';
import { renderCard, money } from './render.js';
const params = new URLSearchParams(location.search);
const state = { q: params.get('q') || '', cat: params.get('cat') || '', store: params.get('store') || '', min: Number(params.get('min') || 0), sort: params.get('sort') || 'score' };
const $ = (id) => document.getElementById(id);
function buildControls() {
  $('q').value = state.q; $('min').value = String(state.min); $('sort').value = state.sort;
  $('store').innerHTML = '<option value="">All stores</option>' + storesOf(DEALS).map((s) => `<option ${s === state.store ? 'selected' : ''}>${s}</option>`).join('');
  const cats = ['', ...categoriesOf(DEALS)];
  $('chips').innerHTML = cats.map((c) => `<button class="chip ${c === state.cat ? 'on' : ''}" data-cat="${c}">${c || 'All'}</button>`).join('');
  document.querySelectorAll('.chip').forEach((b) => b.addEventListener('click', () => { state.cat = b.dataset.cat; render(); buildChips(); }));
}
function buildChips() {
  document.querySelectorAll('.chip').forEach((b) => b.classList.toggle('on', b.dataset.cat === state.cat));
}
function stats() {
  const biggest = Math.max(...DEALS.map(discountPct));
  const total = DEALS.reduce((a, x) => a + savings(x), 0);
  $('stats').innerHTML = `<span><b>${DEALS.length}</b> deals</span><span><b>${storesOf(DEALS).length}</b> stores</span><span><b>${biggest}%</b> biggest discount</span><span><b>${money(total)}</b> total tracked savings</span>`;
}
function wire() {
  $('q').addEventListener('input', (e) => { state.q = e.target.value; render(); });
  $('store').addEventListener('change', (e) => { state.store = e.target.value; render(); });
  $('min').addEventListener('change', (e) => { state.min = Number(e.target.value); render(); });
  $('sort').addEventListener('change', (e) => { state.sort = e.target.value; render(); });
}
buildControls(); stats(); wire(); render();
function render() {
  const list = sortDeals(filterDeals(DEALS, state), state.sort);
  $('count').textContent = `Showing ${list.length} of ${DEALS.length} deals`;
  $('grid').replaceChildren(...list.map(renderCard));
  if (!list.length) $('grid').innerHTML = '<p class="empty">No deals match those filters. Try clearing the search.</p>';
}
