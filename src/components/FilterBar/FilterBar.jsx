import { DEFAULT_FILTERS } from '../../search/applyFilters';
import styles from './FilterBar.module.css';

export function FilterBar({ categories, brands, filters, onFiltersChange }) {
  const hasActiveFilters =
    filters.category || filters.brand || filters.inStockOnly;

  return (
    <div className={styles.bar}>
      <select
        className={styles.select}
        aria-label="Filter by category"
        value={filters.category}
        onChange={(event) =>
          onFiltersChange({ ...filters, category: event.target.value })
        }
      >
        <option value="">All categories</option>
        {categories.map((category) => (
          <option key={category} value={category}>
            {category}
          </option>
        ))}
      </select>

      <select
        className={styles.select}
        aria-label="Filter by brand"
        value={filters.brand}
        onChange={(event) =>
          onFiltersChange({ ...filters, brand: event.target.value })
        }
      >
        <option value="">All brands</option>
        {brands.map((brand) => (
          <option key={brand} value={brand}>
            {brand}
          </option>
        ))}
      </select>

      <label className={styles.checkboxLabel}>
        <input
          type="checkbox"
          checked={filters.inStockOnly}
          onChange={(event) =>
            onFiltersChange({ ...filters, inStockOnly: event.target.checked })
          }
        />
        In stock only
      </label>

      {hasActiveFilters && (
        <button
          type="button"
          className={styles.clearButton}
          onClick={() => onFiltersChange(DEFAULT_FILTERS)}
        >
          Clear filters
        </button>
      )}
    </div>
  );
}
