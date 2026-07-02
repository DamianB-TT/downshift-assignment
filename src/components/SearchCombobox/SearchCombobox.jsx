import { useMemo, useRef } from 'react';
import { useCombobox } from 'downshift';
import { getQuerySuggestions } from '../../search/getQuerySuggestions';
import styles from './SearchCombobox.module.css';

function itemToString(suggestion) {
  return suggestion ? suggestion.text : '';
}

export function SearchCombobox({ products, query, onQueryChange }) {
  const inputRef = useRef(null);
  const suggestions = useMemo(
    () => getQuerySuggestions(products, query),
    [products, query],
  );

  const { isOpen, getMenuProps, getInputProps, getItemProps, highlightedIndex } =
    useCombobox({
      items: suggestions,
      itemToString,
      inputValue: query,
      onInputValueChange({ inputValue: newValue }) {
        onQueryChange(newValue ?? '');
      },
      onSelectedItemChange({ selectedItem }) {
        if (selectedItem) onQueryChange(selectedItem.text);
      },
    });

  return (
    <div className={styles.wrapper}>
      <div className={styles.comboboxRow}>
        <input
          {...getInputProps({
            ref: inputRef,
            placeholder: 'Search products, brands, tags…',
            className: styles.input,
            'aria-label': 'Search products',
          })}
        />
        {query.length > 0 && (
          <button
            type="button"
            className={styles.clearButton}
            aria-label="Clear search"
            onClick={() => {
              onQueryChange('');
              inputRef.current?.focus();
            }}
          >
            ×
          </button>
        )}
      </div>
      <ul {...getMenuProps()} className={styles.menu}>
        {isOpen &&
          suggestions.map((suggestion, index) => (
            <li
              key={suggestion.text}
              {...getItemProps({ item: suggestion, index })}
              className={
                index === highlightedIndex
                  ? `${styles.menuItem} ${styles.highlighted}`
                  : styles.menuItem
              }
            >
              {query.trim()}
              <span className={styles.suggestionTerm}> {suggestion.term}</span>
            </li>
          ))}
      </ul>
    </div>
  );
}
