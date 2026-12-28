// The name is also the search term sent to the API.
export const categoryGroups = [
  { heading: "Latest", categories: ["New", "Live"] },
  { heading: "Code", categories: ["JS Mastery", "Coding", "ReactJS", "NextJS"] },
  { heading: "Watch and listen", categories: ["Music", "Podcast", "Movie", "Comedy"] },
  { heading: "Play", categories: ["Gaming", "Sport", "Gym"] },
  { heading: "Other topics", categories: ["Education", "Fashion", "Beauty", "Crypto"] },
];

export const categories = categoryGroups.flatMap((group) => group.categories);

export const defaultCategory = "New";

export const categoryPath = (name) =>
  name === defaultCategory ? "/" : `/?category=${encodeURIComponent(name)}`;
