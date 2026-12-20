export const CURRENCIES = {
  USD: { code: 'USD', symbol: '$', rate: 1, label: 'USD $' },
  EUR: { code: 'EUR', symbol: '€', rate: 0.92, label: 'EUR €' },
  INR: { code: 'INR', symbol: '₹', rate: 84, label: 'INR ₹' },
};

export function formatPrice(usdAmount, currencyCode = 'USD') {
  const cfg = CURRENCIES[currencyCode] || CURRENCIES.USD;
  const converted = Math.round(usdAmount * cfg.rate);
  if (currencyCode === 'INR') {
    return `${cfg.symbol}${converted.toLocaleString('en-IN')}`;
  }
  return `${cfg.symbol}${converted.toLocaleString('en-US')}`;
}
