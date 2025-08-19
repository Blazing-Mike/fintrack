"use client";

import React, { useRef, useState } from "react";
import "./TabNavigation.css";

interface Tab {
  id: string;
  label: string;
}

interface TabNavigationProps {
  tabs?: Tab[];
  activeTab?: string;
  onTabChange?: (tabId: string) => void;
}

export default function TabNavigation({
  tabs = [
    { id: "overview", label: "Overview" },
    { id: "transactions", label: "Transactions" },
  ],
  activeTab = "overview",
  onTabChange,
}: TabNavigationProps) {
  const [focusedTab, setFocusedTab] = useState<string | null>(null);
  const tabRefs = useRef<{ [key: string]: HTMLButtonElement | null }>({});

  const handleTabClick = (tabId: string) => {
    onTabChange?.(tabId);
  };

  const handleKeyDown = (event: React.KeyboardEvent, tabId: string) => {
    const tabIds = tabs.map((tab) => tab.id);
    const currentIndex = tabIds.indexOf(tabId);

    switch (event.key) {
      case "ArrowLeft":
        event.preventDefault();
        const prevIndex =
          currentIndex > 0 ? currentIndex - 1 : tabIds.length - 1;
        const prevTabId = tabIds[prevIndex];
        setFocusedTab(prevTabId);
        tabRefs.current[prevTabId]?.focus();
        break;

      case "ArrowRight":
        event.preventDefault();
        const nextIndex =
          currentIndex < tabIds.length - 1 ? currentIndex + 1 : 0;
        const nextTabId = tabIds[nextIndex];
        setFocusedTab(nextTabId);
        tabRefs.current[nextTabId]?.focus();
        break;

      case "Enter":
      case " ":
        event.preventDefault();
        handleTabClick(tabId);
        break;

      case "Home":
        event.preventDefault();
        const firstTabId = tabIds[0];
        setFocusedTab(firstTabId);
        tabRefs.current[firstTabId]?.focus();
        break;

      case "End":
        event.preventDefault();
        const lastTabId = tabIds[tabIds.length - 1];
        setFocusedTab(lastTabId);
        tabRefs.current[lastTabId]?.focus();
        break;
    }
  };

  const handleFocus = (tabId: string) => {
    setFocusedTab(tabId);
  };

  const handleBlur = () => {
    setFocusedTab(null);
  };

  return (
    <div className="tab-navigation" role="tablist">
      {tabs.map((tab) => (
        <button
          key={tab.id}
          ref={(el) => {
            tabRefs.current[tab.id] = el;
          }}
          className={`tab-button ${activeTab === tab.id ? "active" : ""} ${
            focusedTab === tab.id ? "focused" : ""
          }`}
          role="tab"
          aria-selected={activeTab === tab.id}
          aria-controls={`tabpanel-${tab.id}`}
          tabIndex={activeTab === tab.id ? 0 : -1}
          onClick={() => handleTabClick(tab.id)}
          onKeyDown={(e) => handleKeyDown(e, tab.id)}
          onFocus={() => handleFocus(tab.id)}
          onBlur={handleBlur}
        >
          {tab.label}
        </button>
      ))}
    </div>
  );
}
