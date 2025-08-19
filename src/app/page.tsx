"use client";

import DashboardLayout from "@/components/layout/DashboardLayout";
import PageHeader from "@/components/ui/PageHeader";
import SummaryCards from "@/components/ui/SummaryCards";
import TabNavigation from "@/components/ui/TabNavigation";
import TransactionTable from "@/components/ui/TransactionTable";
import { mockDashboardSummary, mockTransactions } from "@/data/mockData";
import { useState } from "react";

export default function Home() {
  const [activeTab, setActiveTab] = useState<string>("overview");

  const handleTabChange = (tabId: string) => {
    setActiveTab(tabId);
  };

  return (
    <DashboardLayout>
      <PageHeader />
      <TabNavigation activeTab={activeTab} onTabChange={handleTabChange} />

      <div className="dashboard-content">
        {activeTab === "overview" && (
          <>
            <SummaryCards summary={mockDashboardSummary} />
            <TransactionTable transactions={mockTransactions} />
          </>
        )}
        {activeTab === "transactions" && (
          <TransactionTable transactions={mockTransactions} />
        )}
      </div>
    </DashboardLayout>
  );
}
