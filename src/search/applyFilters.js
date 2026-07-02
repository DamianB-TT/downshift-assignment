export const DEFAULT_FILTERS = {
  category: '',
  brand: '',
  inStockOnly: false,
};

export function applyFilters(items, filters) {
  return items.filter((item) => {
    if (filters.category && item.category !== filters.category) return false;
    if (filters.brand && item.brand !== filters.brand) return false;
    if (filters.inStockOnly && !item.inStock) return false;
    return true;
  });
}
