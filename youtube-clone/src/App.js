import { useEffect } from "react";
import { BrowserRouter, Routes, Route, useLocation, useNavigationType } from "react-router-dom";

import { Navbar, Feed, VideoDetail, ChannelDetail, SearchFeed, NotFound } from "./components";

// New pages open at the top. Back and forward keep the browser's own position.
function ScrollToTop() {
  const { pathname, search } = useLocation();
  const type = useNavigationType();

  useEffect(() => {
    if (type !== "POP") window.scrollTo(0, 0);
  }, [pathname, search, type]);

  return null;
}

function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <a className="skip-link" href="#content">
        Skip to videos
      </a>
      <Navbar />
      <main id="content" tabIndex={-1}>
        <Routes>
          <Route path="/" element={<Feed />} />
          <Route path="/video/:id" element={<VideoDetail />} />
          <Route path="/channel/:id" element={<ChannelDetail />} />
          <Route path="/search/:searchTerm" element={<SearchFeed />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <footer className="site-footer">
        <p>Made by Shashank Verma. Videos and channel details come from YouTube.</p>
      </footer>
    </BrowserRouter>
  );
}

export default App;
