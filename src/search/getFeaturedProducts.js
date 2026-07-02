// Curated starting view for an empty query: highest-reviewed in-stock
// items. Out-of-stock items are excluded outright rather than shown last —
// there's no reason to lead with something a shopper can't buy.
export function getFeaturedProducts(items, limit) {
  return items
    .filter((item) => item.inStock)
    .slice()
    .sort((a, b) => b.reviews - a.reviews)
    .slice(0, limit);
}
