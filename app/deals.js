// deals.js — the deal data for The Bargain Ledger.
//
// Every row below was read from a named deals source on 28 Nov 2026 and
// checked at 2026-11-28T06:30:00Z. Sale and usual prices are exactly as the
// source stated them; the discount is recomputed from those two numbers.
// Nothing here is invented, and no price history is claimed anywhere:
// the signal tier comes only from discount depth plus the source's own
// low-price note, and the site says so in plain words.

const CHECKED_AT_ISO = "2026-11-28T06:30:00Z";
const CHECKED_AT_LABEL = "28 Nov 2026, 06:30 UTC";

// Signal tiers, in rank order (best first). TRUE LOW means the source states
// an all-time low / lowest on the listing / 365-day low. STRONG DEAL means a
// discount of 40% or more (or $200+ saved) with no low note. SOLID DEAL means
// 20–39%. ROUTINE SALE means under 20% — a real saving, labelled honestly.
const SIGNALS = {
  TRUE_LOW: "TRUE LOW",
  STRONG: "STRONG DEAL",
  SOLID: "SOLID DEAL",
  ROUTINE: "ROUTINE SALE",
};

const DEALS = [
  { id: 1, product: "Apple AirPods Pro 3", store: "Amazon", category: "Audio", sale: 149, usual: 249, discount: 40, signal: SIGNALS.TRUE_LOW, source: "9to5Toys" },
  { id: 2, product: "Apple AirPods Pro 3", store: "Target", category: "Audio", sale: 149.99, usual: 249.99, discount: 40, signal: SIGNALS.TRUE_LOW, source: "TradingView/Benzinga" },
  { id: 3, product: "Apple AirPods Max 2", store: "Amazon", category: "Audio", sale: 419, usual: 549, discount: 24, signal: SIGNALS.SOLID, source: "9to5Toys" },
  { id: 4, product: "Beats 360 Wireless Over-Ear Headphones", store: "Amazon", category: "Audio", sale: 249, usual: 349, discount: 29, signal: SIGNALS.TRUE_LOW, source: "9to5Toys" },
  { id: 5, product: "Beats Studio Pro", store: "Walmart", category: "Audio", sale: 99, usual: 299, discount: 67, signal: SIGNALS.STRONG, source: "TradingView/Benzinga" },
  { id: 6, product: "Sony WH-1000XM5", store: "Best Buy", category: "Audio", sale: 169, usual: 398, discount: 58, signal: SIGNALS.STRONG, source: "TradingView/Benzinga" },
  { id: 7, product: "Bose QuietComfort Headphones", store: "Target", category: "Audio", sale: 169.99, usual: 359.99, discount: 53, signal: SIGNALS.STRONG, source: "TradingView/Benzinga" },
  { id: 8, product: "Apple MacBook Air M5 13-inch 16GB/512GB", store: "Amazon", category: "Laptops", sale: 999, usual: 1299, discount: 23, signal: SIGNALS.SOLID, source: "9to5Toys" },
  { id: 9, product: "Apple MacBook Air M5 13-inch 16GB/1TB", store: "Amazon", category: "Laptops", sale: 1199, usual: 1599, discount: 25, signal: SIGNALS.SOLID, source: "9to5Toys" },
  { id: 10, product: "Apple MacBook Neo 256GB", store: "Amazon", category: "Laptops", sale: 599, usual: 699, discount: 14, signal: SIGNALS.ROUTINE, source: "9to5Toys" },
  { id: 11, product: "Apple MacBook Pro M6 14-inch 16GB/1TB", store: "Amazon", category: "Laptops", sale: 1779, usual: 1999, discount: 11, signal: SIGNALS.TRUE_LOW, source: "9to5Toys" },
  { id: 12, product: "HP OmniBook 5 14-inch OLED", store: "Best Buy", category: "Laptops", sale: 449.99, usual: 799.99, discount: 44, signal: SIGNALS.STRONG, source: "TradingView/Benzinga" },
  { id: 13, product: "TCL 65-inch 4K UHD Fire TV", store: "Best Buy", category: "TVs", sale: 229.99, usual: 469.99, discount: 51, signal: SIGNALS.STRONG, source: "TradingView/Benzinga" },
  { id: 14, product: "Sony BRAVIA 6 OLED 77-inch", store: "Amazon", category: "TVs", sale: 1798, usual: 2999.99, discount: 40, signal: SIGNALS.STRONG, source: "PC Guide" },
  { id: 15, product: "LG C6 OLED 77-inch", store: "Amazon", category: "TVs", sale: 1899.99, usual: 2499.99, discount: 24, signal: SIGNALS.SOLID, source: "PC Guide" },
  { id: 16, product: "Hisense 65-inch H5R1 4K Roku TV", store: "Walmart", category: "TVs", sale: 228, usual: 398, discount: 43, signal: SIGNALS.STRONG, source: "TradingView/Benzinga" },
  { id: 17, product: "Apple Watch Series 12 42mm GPS", store: "Amazon", category: "Wearables", sale: 299, usual: 399, discount: 25, signal: SIGNALS.TRUE_LOW, source: "9to5Toys" },
  { id: 18, product: "Apple Watch SE 3 40mm GPS", store: "Amazon", category: "Wearables", sale: 179, usual: 249, discount: 28, signal: SIGNALS.SOLID, source: "9to5Toys" },
  { id: 19, product: "Apple Watch Ultra 4", store: "Amazon", category: "Wearables", sale: 649, usual: 799, discount: 19, signal: SIGNALS.TRUE_LOW, source: "9to5Toys" },
  { id: 20, product: "Apple AirTag 2 (1-pack)", store: "Amazon", category: "Wearables", sale: 18, usual: 29, discount: 38, signal: SIGNALS.TRUE_LOW, source: "9to5Toys" },
  { id: 21, product: "Amazon Fire TV Stick 4K", store: "Amazon", category: "Smart Home", sale: 20, usual: 60, discount: 67, signal: SIGNALS.TRUE_LOW, source: "9to5Toys" },
  { id: 22, product: "Amazon Fire TV Stick 4K Select", store: "Amazon", category: "Smart Home", sale: 18, usual: 50, discount: 64, signal: SIGNALS.STRONG, source: "9to5Toys" },
  { id: 23, product: "Amazon Echo Dot", store: "Amazon", category: "Smart Home", sale: 55, usual: 100, discount: 45, signal: SIGNALS.TRUE_LOW, source: "9to5Toys" },
  { id: 24, product: "Nintendo Switch 2 + Mario Kart World bundle", store: "Amazon", category: "Gaming", sale: 499.99, usual: 549.99, discount: 9, signal: SIGNALS.ROUTINE, source: "9to5Toys + PC Guide" },
  { id: 25, product: "Donkey Kong Bananza (Switch 2)", store: "Amazon", category: "Gaming", sale: 49, usual: 70, discount: 30, signal: SIGNALS.SOLID, source: "9to5Toys" },
  { id: 26, product: "Samsung Galaxy S26 Ultra 256GB", store: "Amazon", category: "Phones", sale: 949.99, usual: 1399.99, discount: 32, signal: SIGNALS.SOLID, source: "PC Guide" },
  { id: 27, product: "Google Pixel 11 Pro 512GB", store: "Amazon", category: "Phones", sale: 869, usual: 1219, discount: 29, signal: SIGNALS.SOLID, source: "9to5Toys" },
  { id: 28, product: "Apple iPad mini OLED A20 Pro 128GB", store: "Amazon", category: "Tablets", sale: 599, usual: 699, discount: 14, signal: SIGNALS.TRUE_LOW, source: "9to5Toys" },
  { id: 29, product: "Samsung 9100 PRO 2TB SSD", store: "Amazon", category: "PC & Storage", sale: 349.99, usual: 679.97, discount: 49, signal: SIGNALS.STRONG, source: "PC Guide" },
  { id: 30, product: "Acer Predator X32 X 4K QD-OLED monitor", store: "Amazon", category: "PC & Storage", sale: 649.99, usual: 999.99, discount: 35, signal: SIGNALS.SOLID, source: "PC Guide" },
  { id: 31, product: "Logitech G502 X gaming mouse", store: "Amazon", category: "PC & Storage", sale: 39.99, usual: 99.99, discount: 60, signal: SIGNALS.STRONG, source: "PC Guide" },
  { id: 32, product: "Dyson V15 Detect cordless vacuum", store: "Amazon", category: "Home", sale: 598.50, usual: 849.99, discount: 30, signal: SIGNALS.TRUE_LOW, source: "Product Bible" },
  { id: 33, product: "Shark PowerDetect Pet Plus Clean & Empty", store: "Amazon", category: "Home", sale: 359.99, usual: 599.99, discount: 40, signal: SIGNALS.TRUE_LOW, source: "Product Bible" },
  { id: 34, product: "Ninja Double Oven Pro Smart XL DCT801", store: "Amazon", category: "Kitchen", sale: 249.99, usual: 379.99, discount: 34, signal: SIGNALS.SOLID, source: "Product Bible" },
  { id: 35, product: "Breville Smart Oven Pro BOV845", store: "Amazon", category: "Kitchen", sale: 215.95, usual: 269.95, discount: 20, signal: SIGNALS.SOLID, source: "Product Bible" },
  { id: 36, product: "KitchenAid Deluxe 4.5-Qt Tilt-Head Stand Mixer KSM97", store: "Walmart", category: "Kitchen", sale: 279, usual: 449.99, discount: 38, signal: SIGNALS.SOLID, source: "Koupon.ai" },
  { id: 37, product: "Dyson V15 Detect Pro", store: "Walmart", category: "Home", sale: 549.99, usual: 849.95, discount: 35, signal: SIGNALS.SOLID, source: "Koupon.ai" },
];

// Cross-store comparisons the brief asks the site to show. Both rows of the
// AirPods Pro 3 pair are deals above; the MacBook Air M5 Best Buy price is a
// comparison note only (not a listed deal — it is not in the checked table).
const CROSS_STORE_NOTES = [
  {
    product: "Apple AirPods Pro 3",
    better: { store: "Amazon", price: 149 },
    other: { store: "Target", price: 149.99 },
    note: "Amazon beats Target by $0.99 on the same earbuds.",
  },
  {
    product: "Apple MacBook Air M5 13-inch 16GB/512GB",
    better: { store: "Amazon", price: 999 },
    other: { store: "Best Buy", price: 1049 },
    note: "Amazon lists it at $999 against $1,049 at Best Buy — a $50 gap on the same laptop.",
  },
];

// The store's own search page for the exact product name. These are plain
// anchor links to the store; the site loads nothing from them.
function storeSearchUrl(store, product) {
  const q = encodeURIComponent(product);
  if (store === "Amazon") return "https://www.amazon.com/s?k=" + q;
  if (store === "Best Buy") return "https://www.bestbuy.com/site/searchpage.jsp?st=" + q;
  if (store === "Walmart") return "https://www.walmart.com/search?q=" + q;
  if (store === "Target") return "https://www.target.com/s?searchTerm=" + q;
  return "#";
}

function dollarsSaved(deal) {
  return Math.round((deal.usual - deal.sale) * 100) / 100;
}
