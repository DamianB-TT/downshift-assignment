import { useMemo, useState } from 'react';
import { useProductIndex } from './data/useProductIndex';
import { applyFilters, DEFAULT_FILTERS } from './search/applyFilters';
import { SearchCombobox } from './components/SearchCombobox/SearchCombobox';
import { FilterBar } from './components/FilterBar/FilterBar';
import { ProductGrid } from './components/ProductGrid/ProductGrid';

function uniqueSorted(values) {
  return [...new Set(values)].sort();
}

function App() {
  const products = useProductIndex();
  const [query, setQuery] = useState('');
  const [filters, setFilters] = useState(DEFAULT_FILTERS);

  const categories = useMemo(
    () => uniqueSorted(products.map((item) => item.category)),
    [products],
  );
  const brands = useMemo(
    () => uniqueSorted(products.map((item) => item.brand)),
    [products],
  );
  const filteredProducts = useMemo(
    () => applyFilters(products, filters),
    [products, filters],
  );

  return (
    <main className="page">
      <h1 className="pageTitle">Home Goods Search</h1>
      <SearchCombobox
        products={filteredProducts}
        query={query}
        onQueryChange={setQuery}
      />
      <FilterBar
        categories={categories}
        brands={brands}
        filters={filters}
        onFiltersChange={setFilters}
      />
      <ProductGrid products={filteredProducts} query={query} />
    </main>
  );
}

export default App;
