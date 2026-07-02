// Raw records have known data-quality issues (see plan): comma-formatted or
// null prices, null ratings, all-caps/whitespace-padded titles, and null
// image fields. This module is the single place those get cleaned up so
// every component downstream can trust a consistent shape.

function normalizeTitle(rawTitle) {
  const trimmed = rawTitle.trim();
  const isUniformCase =
    trimmed === trimmed.toUpperCase() || trimmed === trimmed.toLowerCase();

  if (!isUniformCase) return trimmed;

  return trimmed.replace(
    /\w\S*/g,
    (word) => word[0].toUpperCase() + word.slice(1).toLowerCase(),
  );
}

function normalizePrice(rawPrice) {
  const value =
    typeof rawPrice === 'string'
      ? Number(rawPrice.replace(/,/g, ''))
      : rawPrice;

  // Treat 0, null, and unparseable strings alike: nothing in this catalog
  // is actually free, so 0 is bad data, not a real price.
  return typeof value === 'number' && Number.isFinite(value) && value > 0
    ? value
    : null;
}

export function normalizeItem(raw) {
  return {
    ...raw,
    title: normalizeTitle(raw.title),
    price: normalizePrice(raw.price),
    rating: typeof raw.rating === 'number' ? raw.rating : null,
    description: typeof raw.description === 'string' ? raw.description : null,
    hasImage: typeof raw.image === 'string',
  };
}
