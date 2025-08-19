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
} from "../formatters";

describe("Currency Formatting", () => {
  test("formatCurrency should format positive amounts correctly", () => {
    expect(formatCurrency(12345)).toBe("$12,345");
    expect(formatCurrency(1000.5)).toBe("$1,001");
    expect(formatCurrency(0)).toBe("$0");
  });

  test("formatCurrency should handle different currencies", () => {
    expect(formatCurrency(1000, "EUR", "en-US")).toBe("€1,000");
  });

  test("formatAmountWithSign should handle positive and negative amounts", () => {
    expect(formatAmountWithSign(3000)).toBe("$3,000");
    expect(formatAmountWithSign(-150)).toBe("-$150");
    expect(formatAmountWithSign(0)).toBe("$0");
  });
});

describe("Date Formatting", () => {
  test("formatDate should format dates correctly", () => {
    expect(formatDate("2023-10-01")).toBe("Oct 1, 2023");
    expect(formatDate("2023-12-25")).toBe("Dec 25, 2023");
  });

  test("formatDateShort should format dates in short format", () => {
    expect(formatDateShort("2023-10-01")).toBe("10/01/2023");
    expect(formatDateShort("2023-12-25")).toBe("12/25/2023");
  });
});

describe("Percentage Change Formatting", () => {
  test("formatPercentageChange should format percentages correctly", () => {
    expect(formatPercentageChange(5)).toBe("+5%");
    expect(formatPercentageChange(-2)).toBe("-2%");
    expect(formatPercentageChange(0)).toBe("0%");
    expect(formatPercentageChange(10, false)).toBe("10%");
  });

  test("calculatePercentageChange should calculate changes correctly", () => {
    expect(calculatePercentageChange(100, 105)).toBe(5);
    expect(calculatePercentageChange(100, 98)).toBe(-2);
    expect(calculatePercentageChange(0, 100)).toBe(100);
    expect(calculatePercentageChange(100, 100)).toBe(0);
  });
});

describe("Transaction Type Styling", () => {
  test("getTransactionTypeClass should return correct classes", () => {
    expect(getTransactionTypeClass("Credit")).toBe("transaction-credit");
    expect(getTransactionTypeClass("Debit")).toBe("transaction-debit");
  });

  test("getTransactionTypeColor should return correct colors", () => {
    expect(getTransactionTypeColor("Credit")).toBe("#10b981");
    expect(getTransactionTypeColor("Debit")).toBe("#ef4444");
  });

  test("getChangeColor should return correct colors for changes", () => {
    expect(getChangeColor(5)).toBe("#10b981");
    expect(getChangeColor(-2)).toBe("#ef4444");
    expect(getChangeColor(0)).toBe("#6b7280");
  });

  test("getChangeType should return correct change types", () => {
    expect(getChangeType(5)).toBe("positive");
    expect(getChangeType(-2)).toBe("negative");
    expect(getChangeType(0)).toBe("neutral");
  });
});
