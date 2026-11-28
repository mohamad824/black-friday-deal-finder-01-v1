// filters.js — search, filter and sort logic for the deal finder.
// Pure functions over the DEALS array: no DOM here, so the rules are easy
// to test and the rendering in render.js stays dumb.

const VERDICT_RANK = {
  "TRUE LOW": 0,
  "STRONG DEAL": 1,
  "SOLID DEAL": 2,
  "ROUTINE SALE": 3,
};

const SORTS = {
  verdict: "Best verdict first",
  discount: "Biggest discount",
  saved: "Biggest saving ($)",
  priceAsc: "Lowest sale price",
  priceDesc: "Highest sale price",
};

function normalise(text) {
  return String(text).toLowerCase().trim();
}

// One deal matches the current filter state when every active rule passes:
// the search words all appear in product, store, category or source; the
// category and store picks match; and the discount clears the minimum.
function dealMatches(deal, state) {
  if (state.query) {
    const haystack = normalise(
      deal.product + " " + deal.store + " " + deal.category + " " + deal.source
    );
    const words = normalise(state.query).split(/\s+/);
    for (const word of words) {
      if (!haystack.includes(word)) return false;
    }
  }
  if (state.category && state.category !== "all" && deal.category !== state.category) {
    return false;
  }
  if (state.store && state.store !== "all" && deal.store !== state.store) {
    return false;
  }
  if (state.minDiscount && deal.discount < state.minDiscount) {
    return false;
  }
  return true;
}

function applyFilters(deals, state) {
  return deals.filter((deal) => dealMatches(deal, state));
}

// Default sort is verdict first, then discount, then dollars saved, then
// sale price — the best deals land at the top without the shopper asking.
function sortDeals(deals, sortKey) {
  const rows = deals.slice();
  const byVerdict = (a, b) =>
    VERDICT_RANK[a.signal] - VERDICT_RANK[b.signal] ||
    b.discount - a.discount ||
    dollarsSaved(b) - dollarsSaved(a) ||
    a.sale - b.sale;
  if (sortKey === "discount") {
    rows.sort((a, b) => b.discount - a.discount || byVerdict(a, b));
  } else if (sortKey === "saved") {
    rows.sort((a, b) => dollarsSaved(b) - dollarsSaved(a) || byVerdict(a, b));
  } else if (sortKey === "priceAsc") {
    rows.sort((a, b) => a.sale - b.sale || byVerdict(a, b));
  } else if (sortKey === "priceDesc") {
    rows.sort((a, b) => b.sale - a.sale || byVerdict(a, b));
  } else {
    rows.sort(byVerdict);
  }
  return rows;
}

function distinctValues(deals, field) {
  const seen = [];
  for (const deal of deals) {
    if (!seen.includes(deal[field])) seen.push(deal[field]);
  }
  return seen.sort();
}
