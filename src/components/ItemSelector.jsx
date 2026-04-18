import { useState, useMemo, useRef, useEffect } from "react";
import { getProducibleItems, getCategories } from "../data/gameData";

export default function ItemSelector({ onSelect, selectedItems }) {
  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef(null);

  const allItems = useMemo(() => getProducibleItems(), []);
  const categories = useMemo(() => ["All", ...getCategories()], []);

  const filteredItems = useMemo(() => {
    return allItems.filter((item) => {
      const matchesSearch = item.name.toLowerCase().includes(search.toLowerCase());
      const matchesCategory = selectedCategory === "All" || item.category === selectedCategory;
      const notSelected = !selectedItems.includes(item.name);
      return matchesSearch && matchesCategory && notSelected;
    });
  }, [allItems, search, selectedCategory, selectedItems]);

  useEffect(() => {
    function handleClickOutside(e) {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setIsOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <div className="item-selector" ref={dropdownRef}>
      <div className="selector-controls">
        <input
          type="text"
          className="search-input"
          placeholder="🔍 Search items..."
          value={search}
          onChange={(e) => {
            setSearch(e.target.value);
            setIsOpen(true);
          }}
          onFocus={() => setIsOpen(true)}
        />
        <select
          className="category-select"
          value={selectedCategory}
          onChange={(e) => setSelectedCategory(e.target.value)}
        >
          {categories.map((cat) => (
            <option key={cat} value={cat}>
              {cat}
            </option>
          ))}
        </select>
      </div>

      {isOpen && (
        <div className="item-dropdown">
          {filteredItems.length === 0 ? (
            <div className="dropdown-empty">No items found</div>
          ) : (
            filteredItems.map((item) => (
              <button
                key={item.name}
                className="dropdown-item"
                onClick={() => {
                  onSelect(item.name);
                  setSearch("");
                  setIsOpen(false);
                }}
              >
                <span className="item-name">{item.name}</span>
                <span className="item-category">{item.category}</span>
              </button>
            ))
          )}
        </div>
      )}
    </div>
  );
}
