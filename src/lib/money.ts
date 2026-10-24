import { site } from "@/config/site";

// Prices are stored as whole units of the store currency (integers) to avoid
// floating-point rounding. To add USD or EUR later, add an entry here and
// convert from the stored price before formatting.
export type CurrencyCode = "KES" | "USD" | "EUR";

const currencies: Record<CurrencyCode, { locale: string; fractionDigits: number }> = {
  KES: { locale: "en-KE", fractionDigits: 0 },
  USD: { locale: "en-US", fractionDigits: 2 },
  EUR: { locale: "en-IE", fractionDigits: 2 },
};

const formatters = new Map<CurrencyCode, Intl.NumberFormat>();

function formatterFor(currency: CurrencyCode): Intl.NumberFormat {
  let f = formatters.get(currency);
  if (!f) {
    const { locale, fractionDigits } = currencies[currency];
    f = new Intl.NumberFormat(locale, {
      style: "currency",
      currency,
      currencyDisplay: "code",
      minimumFractionDigits: 0,
      maximumFractionDigits: fractionDigits,
    });
    formatters.set(currency, f);
  }
  return f;
}

export function formatPrice(amount: number, currency: CurrencyCode = site.currency): string {
  return formatterFor(currency).format(amount);
}
