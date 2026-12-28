import { useSearchParams } from "react-router-dom";

import { Sidebar, Videos } from "./";
import { categories, defaultCategory } from "../utils/constants";
import { useApi } from "../utils/useApi";
import { usePageTitle } from "../utils/usePageTitle";

const Feed = () => {
  const [searchParams] = useSearchParams();
  const requested = searchParams.get("category");
  const category = categories.includes(requested) ? requested : defaultCategory;

  const feed = useApi("search", { part: "snippet", q: category, maxResults: 50 });
  usePageTitle(category === defaultCategory ? "" : category);

  return (
    <div className="feed">
      <Sidebar selectedCategory={category} />
      <section className="feed-videos" aria-labelledby="feed-title">
        <h1 id="feed-title">{category}</h1>
        <Videos {...feed} layout="feed" emptyText={`Nothing came back for ${category}. Pick another category.`} />
      </section>
    </div>
  );
};

export default Feed;
