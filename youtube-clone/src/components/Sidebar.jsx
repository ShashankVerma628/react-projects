import { useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import { categoryGroups, categoryPath } from "../utils/constants";

// A grouped list beside the feed on wide screens, one scrolling row on small ones.
function Sidebar({ selectedCategory }) {
  const navRef = useRef(null);

  useEffect(() => {
    const nav = navRef.current;
    const link = nav?.querySelector("[aria-current]");
    if (link && nav.scrollWidth > nav.clientWidth) {
      nav.scrollLeft = link.offsetLeft - (nav.clientWidth - link.offsetWidth) / 2;
    }
  }, [selectedCategory]);

  return (
    <nav
      className="categories"
      aria-label="Categories"
      ref={navRef}
      onFocus={(e) => e.target.scrollIntoView({ block: "nearest", inline: "nearest" })}
    >
      {categoryGroups.map(({ heading, categories }) => (
        <div className="category-group" key={heading}>
          <h2>{heading}</h2>
          <ul>
            {categories.map((name) => (
              <li key={name}>
                <Link
                  to={categoryPath(name)}
                  aria-current={name === selectedCategory ? "page" : undefined}
                >
                  {name}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </nav>
  );
}

export default Sidebar;
