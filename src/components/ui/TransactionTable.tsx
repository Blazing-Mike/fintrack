"use client";

import { Transaction } from "@/types";
import { useState } from "react";
import "./TransactionTable.css";

interface TransactionTableProps {
  transactions: Transaction[];
}

type SortDirection = "asc" | "desc" | null;

export default function TransactionTable({
  transactions,
}: TransactionTableProps) {
  const [sortDirection, setSortDirection] = useState<SortDirection>(null);

  const handleDateSort = () => {
    if (sortDirection === null || sortDirection === "desc") {
      setSortDirection("asc");
    } else {
      setSortDirection("desc");
    }
  };

  const sortedTransactions = [...transactions].sort((a, b) => {
    if (sortDirection === null) return 0;

    const dateA = new Date(a.date);
    const dateB = new Date(b.date);

    if (sortDirection === "asc") {
      return dateA.getTime() - dateB.getTime();
    } else {
      return dateB.getTime() - dateA.getTime();
    }
  });

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
    });
  };

  const formatAmount = (amount: number) => {
    const absAmount = Math.abs(amount);
    const formattedAmount = absAmount.toLocaleString("en-US", {
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    });

    return amount < 0 ? `-$${formattedAmount}` : `$${formattedAmount}`;
  };

  const getSortArrow = () => {
    if (sortDirection === "asc") return "↑";
    if (sortDirection === "desc") return "↓";
    return "↕";
  };

  const getSortAriaLabel = () => {
    if (sortDirection === "asc") return "Sort by date descending";
    if (sortDirection === "desc") return "Sort by date ascending";
    return "Sort by date";
  };

  return (
    <div className="transaction-table-container">
      <table className="transaction-table">
        <thead>
          <tr>
            <th
              className={`sortable-header ${sortDirection ? "sorted" : ""}`}
              onClick={handleDateSort}
              role="button"
              tabIndex={0}
              aria-label={getSortAriaLabel()}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  handleDateSort();
                }
              }}
            >
              Date{" "}
              <span className={`sort-arrow ${sortDirection || "neutral"}`}>
                {getSortArrow()}
              </span>
            </th>
            <th>Remark</th>
            <th>Amount</th>
            <th>Currency</th>
            <th>Type</th>
          </tr>
        </thead>
        <tbody>
          {sortedTransactions.map((transaction, index) => (
            <tr
              key={transaction.id}
              className={`transaction-row ${
                index % 2 === 0 ? "even-row" : "odd-row"
              }`}
              role="row"
              tabIndex={0}
              aria-label={`Transaction: ${transaction.remark}, ${formatAmount(
                transaction.amount
              )} ${transaction.currency}`}
            >
              <td>{formatDate(transaction.date)}</td>
              <td className="remark-cell">{transaction.remark}</td>
              <td className={`amount ${transaction.type.toLowerCase()}`}>
                {formatAmount(transaction.amount)}
              </td>
              <td>{transaction.currency}</td>
              <td className="type-cell">
                <span
                  className={`type-dot ${transaction.type.toLowerCase()}`}
                  aria-hidden="true"
                ></span>
                {transaction.type}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
