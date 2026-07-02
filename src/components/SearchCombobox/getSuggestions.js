// title/brand/category/tags are the highest-signal fields for matching (see
// plan); description is templated boilerplate and deliberately excluded.
const FIELD_RANK = { title: 0, brand: 1, category: 2, tag: 3 };

function matchItem(item, query) {
  if (item.title.toLowerCase().includes(query)) {
    return { item, matchedOn: 'title', matchedText: item.title };
  }
  if (item.brand.toLowerCase().includes(query)) {
    return { item, matchedOn: 'brand', matchedText: item.brand };
  }
  if (item.category.toLowerCase().includes(query)) {
    return { item, matchedOn: 'category', matchedText: item.category };
  }
  const matchedTag = item.tags.find((tag) => tag.toLowerCase().includes(query));
  if (matchedTag) {
    return { item, matchedOn: 'tag', matchedText: matchedTag };
  }
  return null;
}

export function getSuggestions(items, query, limit = 8) {
  const trimmed = query.trim().toLowerCase();
  if (!trimmed) return [];

  const matches = items
    .map((item) => matchItem(item, trimmed))
    .filter(Boolean);

  matches.sort((a, b) => {
    const rankDiff = FIELD_RANK[a.matchedOn] - FIELD_RANK[b.matchedOn];
    return rankDiff !== 0 ? rankDiff : b.item.reviews - a.item.reviews;
  });

  return matches.slice(0, limit);
}
