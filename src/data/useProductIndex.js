import { useMemo } from 'react';
import rawItems from './items.json';
import { normalizeItem } from './normalizeItem';

// Normalizing all 4,000 items is cheap and only needs to happen once per
// app load, so we memoize with an empty dependency array rather than
// re-deriving on every render.
export function useProductIndex() {
  return useMemo(() => rawItems.map(normalizeItem), []);
}
