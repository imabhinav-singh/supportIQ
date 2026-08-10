import { CURRENCY } from "@/lib/constants";

/** Formats a number as USD currency, e.g. `1234.5` -> `"$1,234.50"`. */
export function formatCurrency(
  amount: number,
  currency: string = CURRENCY,
): string {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency,
    minimumFractionDigits: 2,
  }).format(amount);
}

/** Formats a number with thousands separators, e.g. `1234` -> `"1,234"`. */
export function formatNumber(value: number): string {
  return new Intl.NumberFormat("en-US").format(value);
}

/** Formats an ISO date string as a short human-readable date. */
export function formatDate(isoDate: string): string {
  return new Intl.DateTimeFormat("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
  }).format(new Date(isoDate));
}

/** Formats an ISO date string as a short date + time, e.g. "Jul 9, 2:34 PM". */
export function formatDateTime(isoDate: string): string {
  return new Intl.DateTimeFormat("en-US", {
    month: "short",
    day: "numeric",
    hour: "numeric",
    minute: "2-digit",
  }).format(new Date(isoDate));
}

/** Formats a decimal fraction as a percentage, e.g. `0.256` -> `"25.6%"`. */
export function formatPercent(fraction: number, fractionDigits = 1): string {
  return `${(fraction * 100).toFixed(fractionDigits)}%`;
}

/** Truncates text to a maximum length, appending an ellipsis if truncated. */
export function truncate(text: string, maxLength: number): string {
  return text.length > maxLength ? `${text.slice(0, maxLength - 1)}…` : text;
}
