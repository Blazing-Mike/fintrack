"use client";

import { Menu, Search, User, X } from "lucide-react";
import { useState } from "react";
import "./TopHeader.css";

export default function TopHeader() {
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  const handleSearchToggle = () => {
    setIsSearchOpen(!isSearchOpen);
    if (isSearchOpen) {
      setSearchQuery("");
    }
  };

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // TODO: Implement search functionality
    console.log("Search query:", searchQuery);
  };

  const handleSearchClear = () => {
    setSearchQuery("");
  };

  return (
    <header className="top-header">
      <div className="header-left">
        {!isSearchOpen ? (
          <button
            className="header-icon-button"
            aria-label="Open search"
            onClick={handleSearchToggle}
          >
            <Search size={20} />
          </button>
        ) : (
          <form className="search-form" onSubmit={handleSearchSubmit}>
            <div className="search-input-container">
              <Search size={16} className="search-icon" />
              <input
                type="text"
                className="search-input"
                placeholder="Search transactions..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                autoFocus
                aria-label="Search transactions"
              />
              {searchQuery && (
                <button
                  type="button"
                  className="search-clear-button"
                  onClick={handleSearchClear}
                  aria-label="Clear search"
                >
                  <X size={16} />
                </button>
              )}
            </div>
            <button
              type="button"
              className="search-close-button"
              onClick={handleSearchToggle}
              aria-label="Close search"
            >
              <X size={20} />
            </button>
          </form>
        )}
      </div>

      <div className="header-right">
        <button className="header-icon-button" aria-label="Open menu">
          <Menu size={20} />
        </button>
        <button className="user-avatar-button" aria-label="Open user profile">
          <User size={20} />
        </button>
      </div>
    </header>
  );
}
