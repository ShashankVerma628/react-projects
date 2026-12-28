import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import Search from "@mui/icons-material/Search";

import { searchPath, useSearchTerm } from "../utils/useSearchTerm";

function SearchBar() {
  const navigate = useNavigate();
  const currentTerm = useSearchTerm();
  const [searchTerm, setSearchTerm] = useState(currentTerm);

  useEffect(() => setSearchTerm(currentTerm), [currentTerm]);

  const handleSubmit = (e) => {
    e.preventDefault();
    const term = searchTerm.trim();
    if (term) navigate(searchPath(term));
  };

  return (
    <form className="search-bar" role="search" onSubmit={handleSubmit}>
      <input
        type="search"
        aria-label="Search videos and channels"
        placeholder="Search"
        autoComplete="off"
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
      />
      <button type="submit" aria-label="Search">
        <Search fontSize="small" />
      </button>
    </form>
  );
}

export default SearchBar;
