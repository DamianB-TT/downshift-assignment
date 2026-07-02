import { formatPrice } from '../../utils/formatPrice';
import { ProductImage } from './ProductImage';
import styles from './ProductGrid.module.css';

export function ProductCard({ item }) {
  return (
    <li className={styles.card}>
      <ProductImage item={item} />
      <div className={styles.cardBody}>
        <p className={styles.cardTitle}>{item.title}</p>
        <p className={styles.cardMeta}>
          {item.category} · {item.brand}
        </p>
        {item.rating === null ? (
          <p className={styles.noReviews}>No reviews yet</p>
        ) : (
          <p className={styles.rating}>
            <span className={styles.star} aria-hidden="true">
              ★
            </span>
            {item.rating.toFixed(1)}
            <span className={styles.reviewCount}> ({item.reviews})</span>
          </p>
        )}
        <p className={styles.cardPrice}>{formatPrice(item.price)}</p>
      </div>
    </li>
  );
}
