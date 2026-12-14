/**
 * Converts a displayed money string such as "$29.99" or "Item total: $29.99" into cents.
 * Integer cents keep item, tax, and total comparisons exact.
 */
function toCents(displayedAmount) {
  const match = String(displayedAmount).replace(/,/g, '').match(/-?\d+(?:\.\d+)?/);
  if (!match) {
    throw new Error(`Unable to parse a currency amount from "${displayedAmount}".`);
  }

  return Math.round(Number(match[0]) * 100);
}

module.exports = { toCents };
