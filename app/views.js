// Deal Beacon — rendering: deal cards, the grid, the compare table and
// the deal detail page. All markup is built from the local deal data;
// nothing is fetched, and every store link is a plain <a href>.

import { CHECKED_LABEL } from "./data.js";
import { discountPct, money, saved, verdict } from "./filters.js";

export function esc(s) {
  return String(s)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

// Short category tag used on the card's art tile.
function catTag(cat) {
  const map = {
    Audio: "AUDIO",
    TVs: "TV",
    Laptops: "LAPTOP",
    "Tablets & E-Readers": "READ",
    Kitchen: "KITCHEN",
    "Home & Cleaning": "HOME",
    "Toys & Games": "TOYS",
    "Smart Home": "SMART",
    Gaming: "GAME",
    Cameras: "CAMERA",
    "Beauty & Personal Care": "BEAUTY",
  };
  return map[cat] || "DEAL";
}

// One deal card: product, store, sale price, usual price, discount,
// verdict, check time and the store link. The whole card links to the
// detail page; the store button links out to the store.
export function dealCard(d) {
  const pct = discountPct(d);
  const v = verdict(d);
  return `
  <article class="card" data-id="${esc(d.id)}">
    <a class="card-art" href="#/deal/${esc(d.id)}" aria-label="${esc(d.name)} details">
      <span class="art-tag">${esc(catTag(d.cat))}</span>
      <span class="art-pct">−${pct}%</span>
    </a>
    <div class="card-body">
      <div class="card-top"><span class="store">${esc(d.store)}</span><span class="cat">${esc(d.cat)}</span></div>
      <h3 class="card-name"><a href="#/deal/${esc(d.id)}">${esc(d.name)}</a></h3>
      <div class="prices">
        <span class="sale">${money(d.sale)}</span>
        <span class="was">${money(d.was)}</span>
        <span class="save">save ${money(saved(d))}</span>
      </div>
      <div class="verdict verdict-${v.tone}">${esc(v.label)} · ${pct}% off</div>
      ${d.note ? `<p class="note">${esc(d.note)}</p>` : ""}
      <div class="card-foot">
        <span class="checked">${esc(CHECKED_LABEL)}</span>
        <a class="store-btn" href="${esc(d.url)}" target="_blank" rel="noopener">View at ${esc(d.store)} ↗</a>
      </div>
    </div>
  </article>`;
}

export function gridHtml(deals) {
  if (!deals.length) {
    return `<div class="empty"><h2>No deals match</h2><p>Try a different search, or clear a filter above.</p></div>`;
  }
  return `<div class="grid">${deals.map(dealCard).join("")}</div>`;
}

// One compact line per product found at several stores: the cheapest
// listing first, so a shopper sees the cross-store winner at a glance.
export function bestStripHtml(groups) {
  if (!groups.length) return "";
  const lines = groups
    .map((g) => {
      const rest = g.deals
        .filter((d) => d !== g.best)
        .map((d) => `${esc(d.store)} ${money(d.sale)}`)
        .join(" · ");
      return `<li><strong>${esc(g.name)}</strong> — cheapest at <strong>${esc(g.best.store)} ${money(g.best.sale)}</strong>${rest ? ` <span class="strip-rest">(${esc(rest)})</span>` : ""}</li>`;
    })
    .join("");
  return `<section class="strip"><h2>Cheapest across stores</h2><ul>${lines}</ul></section>`;
}

// "Same product, different stores" — one row per product group.
export function compareHtml(groups) {
  if (!groups.length) return "";
  const rows = groups
    .map((g) => {
      const cells = g.deals
        .map(
          (d) =>
            `<a class="cmp-cell${d === g.best ? " cmp-best" : ""}" href="${esc(d.url)}" target="_blank" rel="noopener">
               <span class="cmp-store">${esc(d.store)}</span>
               <span class="cmp-price">${money(d.sale)}</span>
               <span class="cmp-was">${money(d.was)} · −${discountPct(d)}%</span>
               ${d === g.best ? `<span class="cmp-flag">Cheapest</span>` : ""}
             </a>`,
        )
        .join("");
      return `<div class="cmp-row"><h3>${esc(g.name)}</h3><div class="cmp-cells">${cells}</div></div>`;
    })
    .join("");
  return `<section class="compare"><h2>Same product, different stores</h2>
    <p class="section-sub">We found these at more than one store. The cheapest listing is flagged — check the store page before you buy, prices move fast.</p>
    ${rows}</section>`;
}

// Detail page for one deal: everything a shopper needs to act.
export function detailHtml(d, sameProduct) {
  const pct = discountPct(d);
  const v = verdict(d);
  const others = (sameProduct || []).filter((x) => x.id !== d.id);
  const cmp = others.length
    ? `<section class="detail-cmp"><h2>Same product elsewhere</h2>
       <table><thead><tr><th>Store</th><th>Sale price</th><th>Usual price</th><th>Off</th><th></th></tr></thead><tbody>
       ${[d, ...others]
         .sort((a, b) => a.sale - b.sale)
         .map(
           (x) =>
             `<tr${x.id === d.id ? ' class="this-row"' : ""}><td>${esc(x.store)}${x.id === d.id ? " (this deal)" : ""}</td><td><strong>${money(x.sale)}</strong></td><td>${money(x.was)}</td><td>−${discountPct(x)}%</td><td><a href="${esc(x.url)}" target="_blank" rel="noopener">View ↗</a></td></tr>`,
         )
         .join("")}
       </tbody></table></section>`
    : "";
  return `<article class="detail">
    <p class="crumbs"><a href="#/">← All deals</a> · ${esc(d.store)} · ${esc(d.cat)}</p>
    <div class="detail-head">
      <div class="detail-art"><span class="art-tag">${esc(catTag(d.cat))}</span><span class="art-pct">−${pct}%</span></div>
      <div>
        <h2>${esc(d.name)}</h2>
        <div class="prices big"><span class="sale">${money(d.sale)}</span><span class="was">${money(d.was)}</span><span class="save">save ${money(saved(d))} (${pct}% off)</span></div>
        <div class="verdict verdict-${v.tone}">${esc(v.label)} · ${pct}% off</div>
        ${d.note ? `<p class="note">${esc(d.note)}</p>` : ""}
        <p class="detail-meta">Price read at ${esc(d.store)} via ${esc(d.src)} · ${esc(CHECKED_LABEL)}. “Usual price” is the store's list price as the source reported it.</p>
        <a class="store-btn big" href="${esc(d.url)}" target="_blank" rel="noopener">View at ${esc(d.store)} ↗</a>
      </div>
    </div>
    ${cmp}
  </article>`;
}
