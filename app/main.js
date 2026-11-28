// main.js — wires the finder together: reads the filter state (from the
// controls, or from the URL so a filtered view can be shared and screenshotted),
// re-renders the table on every change, and opens the per-deal detail drawer.

(function () {
  var searchInput = document.getElementById("search");
  var categorySelect = document.getElementById("category");
  var storeSelect = document.getElementById("store");
  var discountSelect = document.getElementById("min-discount");
  var sortSelect = document.getElementById("sort");
  var resetButton = document.getElementById("reset-filters");
  var countLine = document.getElementById("deal-count");
  var tableWrap = document.getElementById("deal-table");
  var detailWrap = document.getElementById("deal-detail");
  var kpiStrip = document.getElementById("kpi-strip");

  function fillOptions(select, values, allLabel) {
    select.innerHTML =
      '<option value="all">' +
      allLabel +
      "</option>" +
      values
        .map(function (v) {
          return '<option value="' + v.replace(/"/g, "&quot;") + '">' + v + "</option>";
        })
        .join("");
  }

  function fillSortOptions() {
    sortSelect.innerHTML = Object.keys(SORTS)
      .map(function (key) {
        return '<option value="' + key + '">' + SORTS[key] + "</option>";
      })
      .join("");
  }

  // URL parameters preset the filters, so a link (or a screenshot run) can
  // open the finder already filtered, e.g. ?category=TVs&minDiscount=40.
  function stateFromUrl() {
    var params = new URLSearchParams(window.location.search);
    return {
      query: params.get("q") || "",
      category: params.get("category") || "all",
      store: params.get("store") || "all",
      minDiscount: parseInt(params.get("minDiscount") || "0", 10) || 0,
      sort: params.get("sort") || "verdict",
      dealId: parseInt(params.get("deal") || "0", 10) || 0,
    };
  }

  var state = stateFromUrl();

  function readStateFromControls() {
    state.query = searchInput.value;
    state.category = categorySelect.value;
    state.store = storeSelect.value;
    state.minDiscount = parseInt(discountSelect.value, 10) || 0;
    state.sort = sortSelect.value;
  }

  function render() {
    var filtered = applyFilters(DEALS, state);
    var sorted = sortDeals(filtered, state.sort);
    tableWrap.innerHTML = renderTable(sorted);
    countLine.textContent = renderCount(sorted.length, DEALS.length);
    countLine.classList.toggle("count-filtered", sorted.length !== DEALS.length);
  }

  function openDetail(dealId) {
    var deal = null;
    for (var i = 0; i < DEALS.length; i++) {
      if (DEALS[i].id === dealId) deal = DEALS[i];
    }
    if (!deal) {
      detailWrap.innerHTML = "";
      detailWrap.hidden = true;
      return;
    }
    detailWrap.innerHTML = renderDetail(deal);
    detailWrap.hidden = false;
    var closeButton = detailWrap.querySelector(".detail-close");
    if (closeButton) {
      closeButton.addEventListener("click", function () {
        detailWrap.innerHTML = "";
        detailWrap.hidden = true;
      });
    }
  }

  function bindEvents() {
    searchInput.addEventListener("input", function () {
      readStateFromControls();
      render();
    });
    categorySelect.addEventListener("change", function () {
      readStateFromControls();
      render();
    });
    storeSelect.addEventListener("change", function () {
      readStateFromControls();
      render();
    });
    discountSelect.addEventListener("change", function () {
      readStateFromControls();
      render();
    });
    sortSelect.addEventListener("change", function () {
      readStateFromControls();
      render();
    });
    resetButton.addEventListener("click", function () {
      state = { query: "", category: "all", store: "all", minDiscount: 0, sort: "verdict", dealId: 0 };
      searchInput.value = "";
      categorySelect.value = "all";
      storeSelect.value = "all";
      discountSelect.value = "0";
      sortSelect.value = "verdict";
      detailWrap.innerHTML = "";
      detailWrap.hidden = true;
      render();
    });
    // Clicking (or pressing Enter on) a row opens its detail drawer.
    tableWrap.addEventListener("click", function (event) {
      var row = event.target.closest(".deal-row");
      if (row) openDetail(parseInt(row.getAttribute("data-deal-id"), 10));
    });
    tableWrap.addEventListener("keydown", function (event) {
      if (event.key !== "Enter") return;
      var row = event.target.closest(".deal-row");
      if (row) openDetail(parseInt(row.getAttribute("data-deal-id"), 10));
    });
  }

  function init() {
    kpiStrip.innerHTML = renderKpis(DEALS);
    fillOptions(categorySelect, distinctValues(DEALS, "category"), "All categories");
    fillOptions(storeSelect, distinctValues(DEALS, "store"), "All stores");
    fillSortOptions();
    searchInput.value = state.query;
    categorySelect.value = state.category;
    storeSelect.value = state.store;
    discountSelect.value = String(state.minDiscount);
    sortSelect.value = state.sort in SORTS ? state.sort : "verdict";
    state.sort = sortSelect.value;
    bindEvents();
    render();
    if (state.dealId) openDetail(state.dealId);
  }

  init();
})();
