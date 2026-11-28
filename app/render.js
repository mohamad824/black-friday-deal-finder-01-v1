// render.js — turns filtered deals into HTML. All money is formatted here,
// all verdict badges are built here, and every row carries its check time
// and its source so a shopper never has to hunt for them.

function formatMoney(amount) {
  const fixed = amount % 1 === 0 ? 0 : 2;
  return "$" + amount.toLocaleString("en-US", {
    minimumFractionDigits: fixed,
    maximumFractionDigits: 2,
  });
}

function escapeHtml(text) {
  return String(text)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function verdictClass(signal) {
  if (signal === "TRUE LOW") return "badge badge-true-low";
  if (signal === "STRONG DEAL") return "badge badge-strong";
  if (signal === "SOLID DEAL") return "badge badge-solid";
  return "badge badge-routine";
}

function verdictBlurb(signal) {
  if (signal === "TRUE LOW") {
    return "The source calls this an all-time low — the cheapest it has listed.";
  }
  if (signal === "STRONG DEAL") {
    return "A deep cut: 40% or more off (or $200+ saved), with no low-price note.";
  }
  if (signal === "SOLID DEAL") {
    return "A solid 20–39% cut off the usual price.";
  }
  return "A real saving under 20% — a small cut, labelled honestly.";
}

// The KPI strip across the top: big numbers, one line each. Computed from
// the data, never typed in, so the strip can never disagree with the table.
function renderKpis(deals) {
  const stores = distinctValues(deals, "store").length;
  const categories = distinctValues(deals, "category").length;
  const trueLows = deals.filter((d) => d.signal === "TRUE LOW").length;
  const bestCut = Math.max.apply(null, deals.map((d) => d.discount));
  const totalSaved = deals.reduce((sum, d) => sum + dollarsSaved(d), 0);
  const kpis = [
    { value: String(deals.length), label: "deals checked" },
    { value: String(stores), label: "stores" },
    { value: String(categories), label: "categories" },
    { value: bestCut + "%", label: "biggest cut" },
    { value: String(trueLows), label: "true lows" },
    { value: formatMoney(totalSaved), label: "saved if you bought one of each" },
  ];
  return kpis
    .map(
      (kpi) =>
        '<div class="kpi"><div class="kpi-value">' +
        escapeHtml(kpi.value) +
        '</div><div class="kpi-label">' +
        escapeHtml(kpi.label) +
        "</div></div>"
    )
    .join("");
}

function renderRow(deal, index) {
  const saved = dollarsSaved(deal);
  return (
    '<tr class="deal-row" data-deal-id="' +
    deal.id +
    '" tabindex="0">' +
    '<td class="col-num">' + (index + 1) + "</td>" +
    '<td class="col-product"><div class="product-name">' +
    escapeHtml(deal.product) +
    '</div><div class="product-meta">Checked ' +
    CHECKED_AT_LABEL +
    " · Source: " +
    escapeHtml(deal.source) +
    "</div></td>" +
    '<td class="col-store"><span class="store-tag store-' +
    deal.store.toLowerCase().replace(/\s+/g, "-") +
    '">' +
    escapeHtml(deal.store) +
    "</span></td>" +
    '<td class="col-category">' +
    escapeHtml(deal.category) +
    "</td>" +
    '<td class="col-sale">' +
    formatMoney(deal.sale) +
    "</td>" +
    '<td class="col-usual"><s>' +
    formatMoney(deal.usual) +
    "</s></td>" +
    '<td class="col-saved">−' +
    formatMoney(saved) +
    "</td>" +
    '<td class="col-cut"><span class="cut">−' +
    deal.discount +
    "%</span></td>" +
    '<td class="col-verdict"><span class="' +
    verdictClass(deal.signal) +
    '">' +
    deal.signal +
    "</span></td>" +
    '<td class="col-link"><a class="store-link" href="' +
    storeSearchUrl(deal.store, deal.product) +
    '" target="_blank" rel="noopener">View at ' +
    escapeHtml(deal.store) +
    " →</a></td>" +
    "</tr>"
  );
}

function renderTable(deals) {
  if (deals.length === 0) {
    return (
      '<p class="empty-note">No deals match those filters. ' +
      "Clear the search or widen a filter — every one of the 37 checked deals is still here.</p>"
    );
  }
  return (
    '<table class="deal-table"><thead><tr>' +
    "<th>#</th><th>Deal</th><th>Store</th><th>Category</th>" +
    "<th>Sale</th><th>Usual</th><th>You save</th><th>Cut</th><th>Verdict</th><th></th>" +
    "</tr></thead><tbody>" +
    deals.map(renderRow).join("") +
    "</tbody></table>"
  );
}

// The per-deal detail drawer: full numbers, what the verdict means, the
// check time and source again, the store link, and — for the two products
// sold at more than one store — the cross-store comparison.
function renderDetail(deal) {
  const saved = dollarsSaved(deal);
  const cross = CROSS_STORE_NOTES.find((n) => n.product === deal.product);
  const crossHtml = cross
    ? '<div class="detail-cross"><h3>Same product, two stores</h3><p>' +
      "<strong>" + escapeHtml(cross.better.store) + " " + formatMoney(cross.better.price) + "</strong>" +
      " vs " + escapeHtml(cross.other.store) + " " + formatMoney(cross.other.price) +
      " — " + escapeHtml(cross.note) + "</p></div>"
    : "";
  return (
    '<div class="detail-card">' +
    '<button class="detail-close" type="button" aria-label="Close deal detail">×</button>' +
    '<div class="detail-kicker">DEAL DETAIL · ' +
    escapeHtml(deal.category.toUpperCase()) +
    "</div>" +
    '<h2 class="detail-title">' +
    escapeHtml(deal.product) +
    "</h2>" +
    '<div class="detail-prices">' +
    '<div class="detail-price"><span class="detail-price-label">Sale price</span><span class="detail-price-value">' +
    formatMoney(deal.sale) +
    "</span></div>" +
    '<div class="detail-price"><span class="detail-price-label">Usual price</span><span class="detail-price-value"><s>' +
    formatMoney(deal.usual) +
    "</s></span></div>" +
    '<div class="detail-price"><span class="detail-price-label">You save</span><span class="detail-price-value">' +
    formatMoney(saved) +
    " (" + deal.discount + "%)</span></div>" +
    '<div class="detail-price"><span class="detail-price-label">Verdict</span><span class="' +
    verdictClass(deal.signal) +
    '">' +
    deal.signal +
    "</span></div>" +
    "</div>" +
    '<p class="detail-blurb">' +
    verdictBlurb(deal.signal) +
    "</p>" +
    crossHtml +
    '<p class="detail-provenance">Price read from <strong>' +
    escapeHtml(deal.source) +
    "</strong> and checked " +
    CHECKED_AT_LABEL +
    ". Discount recomputed from sale vs usual; no price history invented.</p>" +
    '<a class="store-link store-link-big" href="' +
    storeSearchUrl(deal.store, deal.product) +
    '" target="_blank" rel="noopener">View this exact product at ' +
    escapeHtml(deal.store) +
    " →</a>" +
    "</div>"
  );
}

function renderCount(shown, total) {
  return shown + " of " + total + " deals";
}
