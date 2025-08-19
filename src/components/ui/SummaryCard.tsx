import React from "react";
import "./SummaryCard.css";

interface SummaryCardProps {
  title: string;
  value: string;
  change: number;
  changeType: "percentage" | "count";
}

const SummaryCard: React.FC<SummaryCardProps> = ({
  title,
  value,
  change,
  changeType,
}) => {
  const isPositive = change >= 0;
  const changeSymbol = isPositive ? "+" : "";
  const changeSuffix = changeType === "percentage" ? "%" : "";

  return (
    <div className="summary-card">
      <div className="summary-card-header">
        <h3 className="summary-card-title">{title}</h3>
        <button className="summary-card-menu" aria-label="More options">
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
            <circle cx="8" cy="2" r="1.5" fill="currentColor" />
            <circle cx="8" cy="8" r="1.5" fill="currentColor" />
            <circle cx="8" cy="14" r="1.5" fill="currentColor" />
          </svg>
        </button>
      </div>

      <div className="summary-card-content">
        <div className="summary-card-value">{value}</div>
        <div
          className={`summary-card-change ${
            isPositive ? "positive" : "negative"
          }`}
        >
          {changeSymbol}
          {change}
          {changeSuffix}
        </div>
      </div>
    </div>
  );
};

export default SummaryCard;
