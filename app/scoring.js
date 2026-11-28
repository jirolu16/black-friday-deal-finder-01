// Scoring: how strong a deal is, from its discount and dollar saving.
export function discountPct(deal) {
  if (!deal.was || deal.was <= 0) return 0;
  return Math.round(((deal.was - deal.price) / deal.was) * 100);
}
export function savings(deal) {
  return Math.max(0, Math.round((deal.was - deal.price) * 100) / 100);
}
export function verdictFor(score) {
  if (score >= 58) return { label: 'True low', cls: 'v-true' };
  if (score >= 42) return { label: 'Strong price', cls: 'v-strong' };
  if (score >= 26) return { label: 'Decent deal', cls: 'v-decent' };
  return { label: 'Routine sale', cls: 'v-routine' };
}
export function dealScore(deal) {
  const s = savings(deal);
  const bonus = s >= 150 ? 10 : s >= 75 ? 7 : s >= 40 ? 4 : s >= 15 ? 2 : 0;
  return Math.min(99, discountPct(deal) + bonus);
}
