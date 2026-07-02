import { useState } from 'react';
import styles from './ProductGrid.module.css';

function PlaceholderIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      className={styles.placeholderIcon}
      aria-hidden="true"
    >
      <rect
        x="2.5"
        y="4.5"
        width="19"
        height="15"
        rx="2"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
      />
      <circle cx="8.5" cy="10" r="1.5" fill="currentColor" />
      <path
        d="M4 16.5l4.5-4.5 3.5 3.5 3-3 5 5"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

// Covers both known-missing images (hasImage: false) and images that fail
// to actually load at runtime, so a broken URL never renders as a broken
// <img> icon.
export function ProductImage({ item }) {
  const [failedToLoad, setFailedToLoad] = useState(false);
  const showPlaceholder = !item.hasImage || failedToLoad;

  return (
    <div className={styles.imageWrapper}>
      {showPlaceholder ? (
        <div className={styles.placeholder}>
          <PlaceholderIcon />
          <span className={styles.placeholderText}>No image available</span>
        </div>
      ) : (
        <img
          src={item.image}
          alt={item.title}
          className={item.inStock ? styles.image : `${styles.image} ${styles.imageFaded}`}
          loading="lazy"
          onError={() => setFailedToLoad(true)}
        />
      )}
      {!item.inStock && <span className={styles.stockBadge}>Out of stock</span>}
    </div>
  );
}
