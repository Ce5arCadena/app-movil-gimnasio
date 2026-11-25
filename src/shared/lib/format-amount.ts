const CURRENCY_SYMBOL = '$';
const THOUSANDS_SEPARATOR = '.';
const DIGITS_PER_GROUP = 3;

// Intl.NumberFormat se evita: Hermes puede no traer los datos de locale.
function groupThousands(digits: string): string {
  const groups: string[] = [];
  for (let end = digits.length; end > 0; end -= DIGITS_PER_GROUP) {
    const start = Math.max(0, end - DIGITS_PER_GROUP);
    groups.unshift(digits.slice(start, end));
  }
  return groups.join(THOUSANDS_SEPARATOR);
}

/** Formatea un monto entero: 60000 -> "$60.000", -1500 -> "-$1.500". */
export function formatAmount(amount: number): string {
  const whole = Math.trunc(amount);
  const sign = whole < 0 ? '-' : '';
  const digits = String(Math.abs(whole));
  return `${sign}${CURRENCY_SYMBOL}${groupThousands(digits)}`;
}
