export function formatPriceINR(amount) {
  if (amount === null || amount === undefined) {
    return 'Custom scope — no fixed sample price';
  }
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(amount);
}
