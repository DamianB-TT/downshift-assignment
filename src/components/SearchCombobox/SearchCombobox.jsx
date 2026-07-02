import { useMemo, useState } from 'react';
import { useCombobox } from 'downshift';
import { useProductIndex } from '../../data/useProductIndex';
import { getSuggestions } from './getSuggestions';
import styles from './SearchCombobox.module.css';

function itemToString(suggestion) {
  return suggestion ? suggestion.item.title : '';
}

function formatPrice(price) {
  return price === null
    ? 'Price unavailable'
    : price.toLocaleString('en-US', { style: 'currency', currency: 'USD' });
}

export function SearchCombobox() {
  const products = useProductIndex();
  const [inputValue, setInputValue] = useState('');
  const suggestions = useMemo(
    () => getSuggestions(products, inputValue),
    [products, inputValue],
  );

  const {
    isOpen,
    getMenuProps,
    getInputProps,
    getItemProps,
    highlightedIndex,
  } = useCombobox({
    items: suggestions,
    itemToString,
    inputValue,
    onInputValueChange({ inputValue: newValue }) {
      setInputValue(newValue ?? '');
    },
    onSelectedItemChange({ selectedItem }) {
      if (selectedItem) setInputValue(selectedItem.item.title);
    },
  });

  const showEmptyState =
    isOpen && inputValue.trim().length > 0 && suggestions.length === 0;

  return (
    <div className={styles.wrapper}>
      <div className={styles.comboboxRow}>
        <input
          {...getInputProps({
            placeholder: 'Search products, brands, tags…',
            className: styles.input,
            'aria-label': 'Search products',
          })}
        />
      </div>
      <ul {...getMenuProps()} className={styles.menu}>
        {isOpen &&
          suggestions.map((suggestion, index) => {
            const { item, matchedOn, matchedText } = suggestion;
            return (
              <li
                key={item.id}
                {...getItemProps({ item: suggestion, index })}
                className={
                  index === highlightedIndex
                    ? `${styles.menuItem} ${styles.highlighted}`
                    : styles.menuItem
                }
              >
                <span className={styles.itemTitle}>{item.title}</span>
                <span className={styles.itemMeta}>
                  {item.category} · {item.brand} · {formatPrice(item.price)}
                  {matchedOn === 'tag' && ` · tag: ${matchedText}`}
                </span>
              </li>
            );
          })}
        {showEmptyState && (
          <li className={styles.emptyState}>No products found for “{inputValue}”</li>
        )}
      </ul>
    </div>
  );
}
