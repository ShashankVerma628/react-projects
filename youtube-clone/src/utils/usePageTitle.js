import { useEffect } from "react";

export const usePageTitle = (title) => {
  useEffect(() => {
    document.title = title ? `${title} - YouTube Clone` : "YouTube Clone";
  }, [title]);
};
