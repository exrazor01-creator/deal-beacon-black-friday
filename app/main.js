// Deal Beacon — boot and routing.
//
// Routes (hash only, so the static site works from any server):
//   #/                          the deal grid, filters in the query
//   #/?q=...&cat=...&store=...&min=...&sort=...
//   #/deal/<id>                 one deal's detail page
// Filter controls update the hash; the hash drives the render. After
// every render window.__shotReady is set, which the screenshot script
// waits for.

import { CATEGORIES, CHECKED_LABEL, DEALS, STORES } from "./data.js";
import {
  applyFilters,
  compareGroups,
  defaultFilters,
  summary,
} from "./filters.js";
import { bestStripHtml, compareHtml, detailHtml, esc, gridHtml } from "./views.js";

const root = document.getElementById("app");

function option(value, label, selected) {
  return `<option value="${esc(value)}"${value === selected ? " selected" : ""}>${esc(label)}</option>`;
}

function controlsHtml(f, count) {
  return `<form class="controls" id="controls" action="#/" method="get">
    <label class="ctl search">Search
      <input type="search" name="q" id="q" value="${esc(f.q)}" placeholder="Search deals, stores…" autocomplete="off">
    </label>
    <label class="ctl">Category
      <select name="cat" id="cat">${option("All", "All categories", f.cat)}${CATEGORIES.map((c) => option(c, c, f.cat)).join("")}</select>
    </label>
    <label class="ctl">Store
      <select name="store" id="store">${option("All", "All stores", f.store)}${STORES.map((s) => option(s, s, f.store)).join("")}</select>
    </label>
    <label class="ctl">Min. discount
      <select name="min" id="min">
        ${option("0", "Any discount", String(f.min))}
        ${option("15", "15% or more", String(f.min))}
        ${option("30", "30% or more", String(f.min))}
        ${option("50", "50% or more", String(f.min))}
      </select>
    </label>
    <label class="ctl">Sort by
      <select name="sort" id="sort">
        ${option("discount", "Biggest discount", f.sort)}
        ${option("saving", "Most dollars saved", f.sort)}
        ${option("price-low", "Price: low to high", f.sort)}
        ${option("price-high", "Price: high to low", f.sort)}
        ${option("name", "Name A–Z", f.sort)}
      </select>
    </label>
    <p class="result-count" role="status">${count} deal${count === 1 ? "" : "s"} shown</p>
  </form>`;
}

function headerHtml() {
  const s = summary(DEALS);
  return `<header class="hero">
    <div class="hero-inner">
      <p class="kicker">BLACK FRIDAY · CYBER MONDAY 2026</p>
      <h1>Deal Beacon</h1>
      <p class="tagline">Real Black Friday deals, checked today — sale price, usual price, discount and an honest verdict on every one.</p>
      <ul class="stats">
        <li><strong>${s.count}</strong> deals</li>
        <li><strong>${s.stores}</strong> stores</li>
        <li><strong>${s.categories}</strong> categories</li>
        <li><strong>$${Math.round(s.totalSaved).toLocaleString("en-US")}</strong> total savings</li>
        <li><strong>${esc(CHECKED_LABEL)}</strong></li>
      </ul>
    </div>
  </header>`;
}

function footerHtml() {
  return `<footer class="foot">
    <h2>How these deals were checked</h2>
    <p>Every price on this page was read on 27 November 2026 at the store or in a deals source that names the store — Popular Science's Amazon tracker (24 Nov), Tom's Guide, The Verge, Product Bible, Neeshu's tracker and Mashable's Black Friday ads. Each deal card names its source. “Usual price” is the store's list price as the source reported it; where a list price looks inflated, the card says so. Prices change fast — open the store link to confirm before you buy.</p>
    <p class="fine">Deal Beacon is an independent deal finder. Store names belong to their owners; this site copies no store's brand, text or images. Links open the store in a new tab.</p>
  </footer>`;
}

// Parse "#/..." into { route, params }.
function parseHash() {
  const raw = location.hash.replace(/^#/, "") || "/";
  const [path, query] = raw.split("?");
  const params = new URLSearchParams(query || "");
  return { path, params };
}

// Read the filter state from the hash query, falling back to defaults.
function filtersFromHash(params) {
  const f = defaultFilters();
  f.q = params.get("q") || "";
  const cat = params.get("cat");
  if (cat && (cat === "All" || CATEGORIES.includes(cat))) f.cat = cat;
  const store = params.get("store");
  if (store && (store === "All" || STORES.includes(store))) f.store = store;
  const min = Number(params.get("min"));
  if ([0, 15, 30, 50].includes(min)) f.min = min;
  const sort = params.get("sort");
  if (["discount", "saving", "price-low", "price-high", "name"].includes(sort)) f.sort = sort;
  return f;
}

function writeHash(f) {
  const params = new URLSearchParams();
  if (f.q) params.set("q", f.q);
  if (f.cat !== "All") params.set("cat", f.cat);
  if (f.store !== "All") params.set("store", f.store);
  if (f.min) params.set("min", String(f.min));
  if (f.sort !== "discount") params.set("sort", f.sort);
  const qs = params.toString();
  location.hash = "#/" + (qs ? "?" + qs : "");
}

function render() {
  const { path, params } = parseHash();
  const dealMatch = path.match(/^\/deal\/([\w-]+)$/);
  if (dealMatch) {
    const deal = DEALS.find((d) => d.id === dealMatch[1]);
    if (deal) {
      const same = deal.grp ? DEALS.filter((d) => d.grp === deal.grp) : [];
      root.innerHTML = headerHtml() + detailHtml(deal, same) + footerHtml();
      document.title = `${deal.name} — Deal Beacon`;
      window.__shotReady = true;
      window.scrollTo(0, 0);
      return;
    }
  }
  const f = filtersFromHash(params);
  const shown = applyFilters(DEALS, f);
  root.innerHTML =
    headerHtml() +
    controlsHtml(f, shown.length) +
    bestStripHtml(compareGroups(DEALS)) +
    gridHtml(shown) +
    compareHtml(compareGroups(DEALS)) +
    footerHtml();
  document.title = "Deal Beacon — Real Black Friday Deals, Checked Today";
  wireControls(f);
  window.__shotReady = true;
}

function wireControls(f) {
  const form = document.getElementById("controls");
  if (!form) return;
  form.addEventListener("submit", (e) => e.preventDefault());
  const read = () => ({
    q: document.getElementById("q").value,
    cat: document.getElementById("cat").value,
    store: document.getElementById("store").value,
    min: Number(document.getElementById("min").value),
    sort: document.getElementById("sort").value,
  });
  let timer = null;
  document.getElementById("q").addEventListener("input", () => {
    clearTimeout(timer);
    timer = setTimeout(() => writeHash(read()), 250);
  });
  for (const id of ["cat", "store", "min", "sort"]) {
    document.getElementById(id).addEventListener("change", () => writeHash(read()));
  }
}

window.addEventListener("hashchange", render);
render();
