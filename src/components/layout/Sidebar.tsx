import { Menu } from "lucide-react";
import "./Sidebar.css";

interface SidebarProps {
  className?: string;
}

export default function Sidebar({ className = "" }: SidebarProps) {
  const navigationItems = [
    { id: "dashboard", label: "Dashboard", active: true },
    { id: "transactions", label: "Transactions", active: false },
    { id: "reports", label: "Reports", active: false },
    { id: "settings", label: "Settings", active: false },
  ];

  return (
    <aside className={`sidebar ${className}`}>
      <div className="sidebar-header">
        <div className="logo-section">
          <h2 className="logo-text">FinTrack</h2>
          <button className="hamburger-menu" aria-label="Toggle menu">
            <Menu size={20} />
          </button>
        </div>
      </div>

      <nav
        className="sidebar-nav"
        role="navigation"
        aria-label="Main navigation"
      >
        <ul className="nav-menu">
          {navigationItems.map((item) => (
            <li key={item.id}>
              <button
                className={`nav-item ${item.active ? "active" : ""}`}
                aria-current={item.active ? "page" : undefined}
                type="button"
              >
                {item.label}
              </button>
            </li>
          ))}
        </ul>
      </nav>
    </aside>
  );
}
