import { Videos } from "./";
import { useApi } from "../utils/useApi";
import { usePageTitle } from "../utils/usePageTitle";
import { useSearchTerm } from "../utils/useSearchTerm";

const SearchFeed = () => {
  const searchTerm = useSearchTerm();
  const results = useApi("search", { part: "snippet", q: searchTerm, maxResults: 50 });
  usePageTitle(searchTerm);

  return (
    <section className="search-page" aria-labelledby="search-title">
      <h1 id="search-title">Results for “{searchTerm}”</h1>
      <Videos
        {...results}
        layout="list"
        emptyText="No videos or channels match. Check the spelling or try fewer words."
      />
    </section>
  );
};

export default SearchFeed;
