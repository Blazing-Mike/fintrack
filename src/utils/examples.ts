/**
 * Example usage of utility functions
 * This file demonstrates how to use the formatter utilities
 */

import {
  calculatePercentageChange,
  formatAmountWithSign,
  formatCurrency,
  formatDate,
  formatDateShort,
  formatPercentageChange,
  getChangeColor,
  getChangeType,
  getTransactionTypeClass,
  getTransactionTypeColor,
} from "./formatters";

// Example usage for currency formatting
console.log("=== Currency Formatting Examples ===");
console.log("formatCurrency(12345):", formatCurrency(12345)); // $12,345
console.log("formatCurrency(7890):", formatCurrency(7890)); // $7,890
console.log("formatAmountWithSign(3000):", formatAmountWithSign(3000)); // $3,000
console.log("formatAmountWithSign(-150):", formatAmountWithSign(-150)); // -$150

// Example usage for date formatting
console.log("\n=== Date Formatting Examples ===");
console.log('formatDate("2023-10-01"):', formatDate("2023-10-01")); // Oct 1, 2023
console.log('formatDateShort("2023-10-01"):', formatDateShort("2023-10-01")); // 10/01/2023

// Example usage for percentage formatting
console.log("\n=== Percentage Formatting Examples ===");
console.log("formatPercentageChange(5):", formatPercentageChange(5)); // +5%
console.log("formatPercentageChange(-2):", formatPercentageChange(-2)); // -2%
console.log(
  "calculatePercentageChange(100, 105):",
  calculatePercentageChange(100, 105)
); // 5

// Example usage for transaction type styling
console.log("\n=== Transaction Type Styling Examples ===");
console.log(
  'getTransactionTypeClass("Credit"):',
  getTransactionTypeClass("Credit")
); // transaction-credit
console.log(
  'getTransactionTypeColor("Debit"):',
  getTransactionTypeColor("Debit")
); // #ef4444
console.log("getChangeColor(5):", getChangeColor(5)); // #10b981
console.log("getChangeType(-2):", getChangeType(-2)); // negative
