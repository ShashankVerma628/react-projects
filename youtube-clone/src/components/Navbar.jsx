import { Link } from "react-router-dom";
import SearchBar from "./SearchBar";

function Navbar() {
  return (
    <header className="navbar">
      <Link to="/" className="logo" aria-label="YouTube Clone, home">
        <svg viewBox="0 0 24 24" width="26" height="26" aria-hidden="true">
          <path d="M4 2.6v18.8a1 1 0 0 0 1.5.9l16.2-9.4a1 1 0 0 0 0-1.8L5.5 1.7A1 1 0 0 0 4 2.6z" fill="#cc1f1a" />
        </svg>
        <span className="logo-text">YouTube Clone</span>
      </Link>
      <SearchBar />
    </header>
  );
}

export default Navbar;
