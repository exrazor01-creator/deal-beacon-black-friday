// Deal Beacon — deal math, verdicts, filtering and sorting.
//
// Everything here is pure: it takes the deal list and a filter state and
// returns the deals to show. No network, no storage, no side effects.

import { DEALS } from "./data.js";

// Discount percentage, whole number, from the two prices on the deal.
export function discountPct(deal) {
  if (!deal.was || deal.was <= deal.sale) return 0;
  return Math.round((1 - deal.sale / deal.was) * 100);
}

// Dollars saved.
export function saved(deal) {
  return Math.max(0, deal.was - deal.sale);
}

// The honest "is it really a deal" verdict, from the discount alone.
// A big % is not proof by itself: deals whose source warned about an
// inflated list price carry a `note` (shown with the verdict), and a
// small % is labelled a routine sale, not a bargain.
export function verdict(deal) {
  const pct = discountPct(deal);
  if (pct >= 50) return { label: "Standout deal", tone: "hot" };
  if (pct >= 30) return { label: "Strong deal", tone: "good" };
  if (pct >= 15) return { label: "Solid deal", tone: "ok" };
  return { label: "Routine sale", tone: "flat" };
}

// Format a dollar amount the way the stores show it.
export function money(n) {
  return "$" + n.toFixed(2).replace(/\.00$/, "");
}

// The filter state the page reads from the hash query (or the controls).
export function defaultFilters() {
  return { q: "", cat: "All", store: "All", min: 0, sort: "discount" };
}

// Apply search + category + store + minimum-discount filters, then sort.
// sort: "discount" (biggest % first), "saving" (most dollars first),
// "price-low", "price-high", "name".
export function applyFilters(deals, f) {
  const q = (f.q || "").trim().toLowerCase();
  let out = deals.filter((d) => {
    if (f.cat !== "All" && d.cat !== f.cat) return false;
    if (f.store !== "All" && d.store !== f.store) return false;
    if (discountPct(d) < (f.min || 0)) return false;
    if (q) {
      const hay = (d.name + " " + d.store + " " + d.cat).toLowerCase();
      if (!hay.includes(q)) return false;
    }
    return true;
  });
  const by = {
    discount: (a, b) => discountPct(b) - discountPct(a) || saved(b) - saved(a),
    saving: (a, b) => saved(b) - saved(a),
    "price-low": (a, b) => a.sale - b.sale,
    "price-high": (a, b) => b.sale - a.sale,
    name: (a, b) => a.name.localeCompare(b.name),
  };
  out = [...out].sort(by[f.sort] || by.discount);
  return out;
}

// Group the same product sold at more than one store (deals sharing a
// `grp` key). Returns groups sorted by the best saving, each with its
// deals cheapest first and the cheapest one flagged.
export function compareGroups(deals) {
  const byGroup = new Map();
  for (const d of deals) {
    if (!d.grp) continue;
    if (!byGroup.has(d.grp)) byGroup.set(d.grp, []);
    byGroup.get(d.grp).push(d);
  }
  const groups = [];
  for (const [key, list] of byGroup) {
    if (list.length < 2) continue;
    const sorted = [...list].sort((a, b) => a.sale - b.sale);
    groups.push({
      key,
      name: sorted[0].name,
      deals: sorted,
      best: sorted[0],
      spread: sorted[sorted.length - 1].sale - sorted[0].sale,
    });
  }
  return groups.sort((a, b) => saved(b.best) - saved(a.best));
}

// One-line summary numbers for the header stats.
export function summary(deals) {
  const totalSaved = deals.reduce((s, d) => s + saved(d), 0);
  const best = [...deals].sort((a, b) => discountPct(b) - discountPct(a))[0];
  return {
    count: deals.length,
    stores: new Set(deals.map((d) => d.store)).size,
    categories: new Set(deals.map((d) => d.cat)).size,
    totalSaved,
    best,
  };
}
