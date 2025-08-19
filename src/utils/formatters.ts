/**
 * Currency formatting utilities
 */

/**
 * Formats a number as currency with proper symbol and decimal places
 * @param amount - The amount to format
 * @param currency - The currency code (default: 'USD')
 * @param locale - The locale for formatting (default: 'en-US')
 * @returns Formatted currency string
 */
export function formatCurrency(
  amount: number,
  currency: string = "USD",
  locale: string = "en-US"
): string {
  return new Intl.NumberFormat(locale, {
    style: "currency",
    currency: currency,
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(Math.abs(amount));
}

/**
 * Formats amount with proper sign and currency symbol
 * @param amount - The amount to format (can be negative)
 * @param currency - The currency code (default: 'USD')
 * @param locale - The locale for formatting (default: 'en-US')
 * @returns Formatted currency string with sign
 */
export function formatAmountWithSign(
  amount: number,
  currency: string = "USD",
  locale: string = "en-US"
): string {
  const formattedAmount = formatCurrency(amount, currency, locale);
  return amount < 0 ? `-${formattedAmount}` : formattedAmount;
}

/**
 * Date formatting utilities
 */

/**
 * Formats a date string to a readable format
 * @param dateString - ISO date string (YYYY-MM-DD)
 * @param locale - The locale for formatting (default: 'en-US')
 * @returns Formatted date string
 */
export function formatDate(
  dateString: string,
  locale: string = "en-US"
): string {
  const date = new Date(dateString);
  return new Intl.DateTimeFormat(locale, {
    year: "numeric",
    month: "short",
    day: "numeric",
  }).format(date);
}

/**
 * Formats a date string to a short format (MM/DD/YYYY)
 * @param dateString - ISO date string (YYYY-MM-DD)
 * @param locale - The locale for formatting (default: 'en-US')
 * @returns Short formatted date string
 */
export function formatDateShort(
  dateString: string,
  locale: string = "en-US"
): string {
  const date = new Date(dateString);
  return new Intl.DateTimeFormat(locale, {
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(date);
}

/**
 * Percentage change calculation and formatting utilities
 */

/**
 * Formats a percentage change with proper sign and symbol
 * @param change - The percentage change value
 * @param showSign - Whether to show the + sign for positive values (default: true)
 * @returns Formatted percentage string
 */
export function formatPercentageChange(
  change: number,
  showSign: boolean = true
): string {
  const sign = change > 0 && showSign ? "+" : "";
  return `${sign}${change}%`;
}

/**
 * Calculates percentage change between two values
 * @param oldValue - The original value
 * @param newValue - The new value
 * @returns Percentage change rounded to 1 decimal place
 */
export function calculatePercentageChange(
  oldValue: number,
  newValue: number
): number {
  if (oldValue === 0) return newValue > 0 ? 100 : 0;
  const change = ((newValue - oldValue) / Math.abs(oldValue)) * 100;
  return Math.round(change * 10) / 10;
}

/**
 * Transaction type styling utilities
 */

/**
 * Gets the CSS class name for transaction type styling
 * @param type - The transaction type ('Credit' or 'Debit')
 * @returns CSS class name for styling
 */
export function getTransactionTypeClass(type: "Credit" | "Debit"): string {
  return type === "Credit" ? "transaction-credit" : "transaction-debit";
}

/**
 * Gets the color for transaction type indicators
 * @param type - The transaction type ('Credit' or 'Debit')
 * @returns Color string for the transaction type
 */
export function getTransactionTypeColor(type: "Credit" | "Debit"): string {
  return type === "Credit" ? "#10b981" : "#ef4444";
}

/**
 * Gets the appropriate color for percentage changes
 * @param change - The percentage change value
 * @returns Color string for the change indicator
 */
export function getChangeColor(change: number): string {
  if (change > 0) return "#10b981"; // Green for positive
  if (change < 0) return "#ef4444"; // Red for negative
  return "#6b7280"; // Gray for neutral
}

/**
 * Determines if a change is positive, negative, or neutral
 * @param change - The change value
 * @returns Change type as string
 */
export function getChangeType(
  change: number
): "positive" | "negative" | "neutral" {
  if (change > 0) return "positive";
  if (change < 0) return "negative";
  return "neutral";
}
