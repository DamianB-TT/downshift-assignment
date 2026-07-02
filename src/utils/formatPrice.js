export function formatPrice(price) {
  return price === null
    ? 'Price unavailable'
    : price.toLocaleString('en-US', { style: 'currency', currency: 'USD' });
}
