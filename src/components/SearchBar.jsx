import { useDebounce } from "../hooks/useDebounce";
import { useEffect, useState } from "react";

const SearchBar = ({ onSearch, placeholder = "Search transactions by title or notes..." }) => {
  const [value, setValue] = useState("");
  const debounced = useDebounce(value, 300);

  useEffect(() => {
    onSearch(debounced);
  }, [debounced, onSearch]);

  return (
    <div className="search-wrapper">
      <span className="search-icon">🔍</span>
      <input
        id="search-transactions"
        className="form-control"
        value={value}
        onChange={(e) => setValue(e.target.value)}
        placeholder={placeholder}
      />
    </div>
  );
};

export default SearchBar;
