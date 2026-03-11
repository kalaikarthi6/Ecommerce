import { useState, useRef, useEffect } from "react";

const categories = [
  "All",
  "Mobile Accessories",
  "Electronics",
  "Computers",
  "Books",
  "Clothing",
  "Home & Kitchen",
  "Sports",
  "Toys",
  "Beauty",
  "Automotive",
];

export default function AmazonSearchBar() {
  const [selectedCategory, setSelectedCategory] = useState("Mobile Accessories");
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [focused, setFocused] = useState(false);
  const dropdownRef = useRef(null);
  const inputRef = useRef(null);

  useEffect(() => {
    function handleClickOutside(e) {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setDropdownOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleSearch = () => {
    if (query.trim()) {
      alert(`Searching for "${query}" in ${selectedCategory}`);
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter") handleSearch();
  };

  return (
    <div style={styles.page}>
      <div style={styles.wrapper}>
        <div style={{ ...styles.searchBar, ...(focused ? styles.searchBarFocused : {}) }}>
          {/* Category Dropdown */}
          <div ref={dropdownRef} style={styles.dropdownContainer}>
            <button
              style={styles.dropdownButton}
              onClick={() => setDropdownOpen((o) => !o)}
              aria-haspopup="listbox"
              aria-expanded={dropdownOpen}
            >
              <span style={styles.dropdownText}>{selectedCategory}</span>
              <svg
                style={{
                  ...styles.chevron,
                  transform: dropdownOpen ? "rotate(180deg)" : "rotate(0deg)",
                }}
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
              >
                <polyline points="6 9 12 15 18 9" />
              </svg>
            </button>

            {dropdownOpen && (
              <ul style={styles.dropdownMenu} role="listbox">
                {categories.map((cat) => (
                  <li
                    key={cat}
                    role="option"
                    aria-selected={cat === selectedCategory}
                    style={{
                      ...styles.dropdownItem,
                      ...(cat === selectedCategory ? styles.dropdownItemActive : {}),
                    }}
                    onClick={() => {
                      setSelectedCategory(cat);
                      setDropdownOpen(false);
                      inputRef.current?.focus();
                    }}
                    onMouseEnter={(e) => {
                      if (cat !== selectedCategory)
                        e.currentTarget.style.background = "#f0f2f2";
                    }}
                    onMouseLeave={(e) => {
                      if (cat !== selectedCategory)
                        e.currentTarget.style.background = "white";
                    }}
                  >
                    {cat}
                  </li>
                ))}
              </ul>
            )}
          </div>

          {/* Divider */}
          <div style={styles.divider} />

          {/* Input */}
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={handleKeyDown}
            onFocus={() => setFocused(true)}
            onBlur={() => setFocused(false)}
            placeholder="Search Amazon.in"
            style={styles.input}
            aria-label="Search Amazon.in"
          />

          {/* Search Button */}
          <button
            style={styles.searchButton}
            onClick={handleSearch}
            aria-label="Search"
            onMouseEnter={(e) => (e.currentTarget.style.background = "#f3a847")}
            onMouseLeave={(e) => (e.currentTarget.style.background = "#febd69")}
          >
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="#333"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              style={{ width: 20, height: 20 }}
            >
              <circle cx="11" cy="11" r="7" />
              <line x1="21" y1="21" x2="16.65" y2="16.65" />
            </svg>
          </button>
        </div>
      </div>
    </div>
  );
}

const styles = {
  page: {
    minHeight: "100vh",
    background: "#1a1a2e",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontFamily: "'Amazon Ember', 'Segoe UI', sans-serif",
    padding: "20px",
  },
  wrapper: {
    width: "100%",
    maxWidth: 700,
  },
  searchBar: {
    display: "flex",
    alignItems: "center",
    height: 42,
    borderRadius: 6,
    overflow: "visible",
    border: "2px solid transparent",
    background: "white",
    transition: "border-color 0.15s ease",
    position: "relative",
  },
  searchBarFocused: {
    borderColor: "#febd69",
  },
  dropdownContainer: {
    position: "relative",
    flexShrink: 0,
  },
  dropdownButton: {
    display: "flex",
    alignItems: "center",
    gap: 4,
    height: 38,
    padding: "0 10px 0 12px",
    background: "#f0f2f2",
    border: "none",
    borderRadius: "4px 0 0 4px",
    cursor: "pointer",
    fontSize: 13,
    color: "#333",
    whiteSpace: "nowrap",
    maxWidth: 180,
  },
  dropdownText: {
    overflow: "hidden",
    textOverflow: "ellipsis",
    whiteSpace: "nowrap",
    maxWidth: 140,
    display: "block",
  },
  chevron: {
    width: 14,
    height: 14,
    flexShrink: 0,
    transition: "transform 0.2s ease",
    color: "#555",
  },
  dropdownMenu: {
    position: "absolute",
    top: "calc(100% + 4px)",
    left: 0,
    background: "white",
    border: "1px solid #ccc",
    borderRadius: 4,
    boxShadow: "0 4px 16px rgba(0,0,0,0.2)",
    zIndex: 1000,
    minWidth: 200,
    maxHeight: 340,
    overflowY: "auto",
    padding: "4px 0",
    listStyle: "none",
    margin: 0,
  },
  dropdownItem: {
    padding: "8px 16px",
    fontSize: 13,
    color: "#333",
    cursor: "pointer",
    background: "white",
    transition: "background 0.1s",
  },
  dropdownItemActive: {
    background: "#febd69",
    fontWeight: 600,
  },
  divider: {
    width: 1,
    height: 28,
    background: "#ccc",
    flexShrink: 0,
  },
  input: {
    flex: 1,
    height: "100%",
    border: "none",
    outline: "none",
    padding: "0 12px",
    fontSize: 15,
    color: "#111",
    background: "transparent",
    minWidth: 0,
  },
  searchButton: {
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    height: 42,
    width: 46,
    background: "#febd69",
    border: "none",
    borderRadius: "0 4px 4px 0",
    cursor: "pointer",
    flexShrink: 0,
    transition: "background 0.15s ease",
    marginRight: -2,
  },
};