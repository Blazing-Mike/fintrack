import React from "react";
import "./DashboardLayout.css";
import Sidebar from "./Sidebar";
import TopHeader from "../ui/TopHeader";

interface DashboardLayoutProps {
  children: React.ReactNode;
}

export default function DashboardLayout({ children }: DashboardLayoutProps) {
  return (
    <div className="dashboard-layout">
      <Sidebar />

      <main className="main-content">
        <TopHeader />
        <div className="content-area">{children}</div>
      </main>
    </div>
  );
}
