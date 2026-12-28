// Remembers which videos were opened, in this browser only. The CSS :visited
// state is not reliable when pages change without a full load.
const storageKey = "opened-videos";
const limit = 500;

const load = () => {
  try {
    const saved = JSON.parse(localStorage.getItem(storageKey));
    return new Set(Array.isArray(saved) ? saved : []);
  } catch {
    return new Set();
  }
};

const opened = load();

export const wasOpened = (id) => opened.has(id);

export const markOpened = (id) => {
  opened.delete(id);
  opened.add(id);
  if (opened.size > limit) opened.delete(opened.values().next().value);
  try {
    localStorage.setItem(storageKey, JSON.stringify([...opened]));
  } catch {
    // Storage can be blocked; the list then lasts until the page is reloaded.
  }
};
