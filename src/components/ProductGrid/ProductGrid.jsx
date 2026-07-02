import { useMemo } from 'react';
import { searchProducts } from '../../search/searchProducts';
import { getFeaturedProducts } from '../../search/getFeaturedProducts';
import { ProductCard } from './ProductCard';
import styles from './ProductGrid.module.css';

const GRID_LIMIT = 24;

function describeCount(total, shown, isDefault) {
  if (isDefault) return `Showing ${shown} popular picks`;
  if (total === 0) return 'No matches';
  if (total <= shown) return `${total} match${total === 1 ? '' : 'es'}`;
  return `Showing ${shown} of ${total} matches`;
}

export function ProductGrid({ products, query }) {
  const trimmedQuery = query.trim();

  const { items, total, isDefault } = useMemo(() => {
    if (!trimmedQuery) {
      const featured = getFeaturedProducts(products, GRID_LIMIT);
      return { items: featured, total: featured.length, isDefault: true };
    }
    const matches = searchProducts(products, trimmedQuery);
    return {
      items: matches.slice(0, GRID_LIMIT).map((match) => match.item),
      total: matches.length,
      isDefault: false,
    };
  }, [products, trimmedQuery]);

  return (
    <section className={styles.section}>
      <div className={styles.header}>
        <h2 className={styles.heading}>
          {isDefault ? 'Popular right now' : `Results for “${trimmedQuery}”`}
        </h2>
        <span className={styles.count}>
          {describeCount(total, items.length, isDefault)}
        </span>
      </div>
      {items.length === 0 ? (
        <p className={styles.empty}>No products found for “{trimmedQuery}”.</p>
      ) : (
        <ul className={styles.grid}>
          {items.map((item) => (
            <ProductCard key={item.id} item={item} />
          ))}
        </ul>
      )}
    </section>
  );
}
