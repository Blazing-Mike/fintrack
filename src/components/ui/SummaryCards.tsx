import { DashboardSummary } from "@/types";
import React from "react";
import SummaryCard from "./SummaryCard";
import "./SummaryCards.css";

interface SummaryCardsProps {
  summary: DashboardSummary;
}

const SummaryCards: React.FC<SummaryCardsProps> = ({ summary }) => {
  // Format currency values
  const formatCurrency = (amount: number): string => {
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(amount);
  };

  // Format transaction count
  const formatCount = (count: number): string => {
    return count.toLocaleString();
  };

  return (
    <div className="summary-cards-grid">
      <SummaryCard
        title="Total Balance"
        value={formatCurrency(summary.totalBalance)}
        change={summary.balanceChange}
        changeType="percentage"
      />

      <SummaryCard
        title="Total Credits"
        value={formatCurrency(summary.totalCredits)}
        change={summary.creditsChange}
        changeType="percentage"
      />

      <SummaryCard
        title="Total Debits"
        value={formatCurrency(summary.totalDebits)}
        change={summary.debitsChange}
        changeType="percentage"
      />

      <SummaryCard
        title="Transactions"
        value={formatCount(summary.transactionCount)}
        change={summary.transactionChange}
        changeType="percentage"
      />
    </div>
  );
};

export default SummaryCards;
