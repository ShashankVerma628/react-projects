import { useLocation } from "react-router-dom";

const prefix = "/search/";

export const searchPath = (term) => prefix + encodeURIComponent(term);

// This version of React Router decodes params twice, which breaks searches such
// as "100% #1", so the term is read from the address instead.
export const useSearchTerm = () => {
  const { pathname } = useLocation();
  if (!pathname.startsWith(prefix)) return "";
  const raw = pathname.slice(prefix.length).replace(/\/$/, "");
  try {
    return decodeURIComponent(raw);
  } catch {
    return raw;
  }
};
