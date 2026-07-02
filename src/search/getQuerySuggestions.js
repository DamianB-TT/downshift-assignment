import { searchProducts } from './searchProducts';

// Query-refinement suggestions, not product suggestions: each one is the
// current query plus one relevant term (brand/category/tag) drawn from
// items that already match. Selecting a suggestion appends to the query
// rather than replacing it, so the grid narrows without ever collapsing to
// a single dead-end result. Terms are walked in the same relevance order
// searchProducts already sorts by, so the best matches' facets surface
// first with no extra ranking logic needed.
export function getQuerySuggestions(items, query, limit = 5) {
  const trimmedQuery = query.trim();
  if (!trimmedQuery) return [];

  const queryLower = trimmedQuery.toLowerCase();
  const matches = searchProducts(items, trimmedQuery);

  const seen = new Set();
  const suggestions = [];

  for (const { item } of matches) {
    const candidateTerms = [item.brand, item.category, ...item.tags];

    for (const term of candidateTerms) {
      const termLower = term.toLowerCase();
      if (queryLower.includes(termLower) || seen.has(termLower)) continue;
      seen.add(termLower);
      suggestions.push({ term, text: `${trimmedQuery} ${term}` });
      if (suggestions.length >= limit) return suggestions;
    }
  }

  return suggestions;
}
