// Multi-term AND matching: every whitespace-separated token in the query
// must match somewhere in the item's searchable fields (title, brand,
// category, tags combined), but different tokens can match different
// fields. This is what lets "kestrel lamp" find a Kestrel-brand lamp even
// though no single field contains that exact phrase.
//
// Ranking then favors items whose *title* explains the match, since a
// title hit is the strongest signal of relevance; brand/category/tag-only
// matches are real but weaker. description is excluded (see plan): it's
// templated boilerplate with low uniqueness.

function tokenMatchesItem(token, item) {
  return (
    item.title.toLowerCase().includes(token) ||
    item.brand.toLowerCase().includes(token) ||
    item.category.toLowerCase().includes(token) ||
    item.tags.some((tag) => tag.toLowerCase().includes(token))
  );
}

// Lower is better. 0-2: the query (as a whole phrase) relates directly to
// the title. 3-4: every/some token happens to live in the title, just not
// as a contiguous phrase. 5: title played no part in the match at all.
function scoreTitleMatch(title, tokens, fullQuery) {
  const titleLower = title.toLowerCase();
  if (titleLower === fullQuery) return 0;
  if (titleLower.startsWith(fullQuery)) return 1;
  if (titleLower.includes(fullQuery)) return 2;
  if (tokens.every((token) => titleLower.includes(token))) return 3;
  if (tokens.some((token) => titleLower.includes(token))) return 4;
  return 5;
}

// Returns every matching item, fully ranked — callers (the suggestion
// dropdown, the results grid) each slice to their own limit and can read
// .length for a total match count.
export function searchProducts(items, query) {
  const fullQuery = query.trim().toLowerCase();
  if (!fullQuery) return [];

  const tokens = fullQuery.split(/\s+/).filter(Boolean);

  const matches = items
    .filter((item) => tokens.every((token) => tokenMatchesItem(token, item)))
    .map((item) => ({
      item,
      titleScore: scoreTitleMatch(item.title, tokens, fullQuery),
    }));

  matches.sort((a, b) => {
    const scoreDiff = a.titleScore - b.titleScore;
    return scoreDiff !== 0 ? scoreDiff : b.item.reviews - a.item.reviews;
  });

  return matches;
}
