// Search results arrive with HTML entities in the text ("Hit &amp; Miss").
export const decodeText = (text = "") => {
  if (!text.includes("&")) return text;
  const el = document.createElement("textarea");
  el.innerHTML = text;
  return el.value;
};

export const formatCount = (value) => {
  const number = Number(value);
  if (value === undefined || value === null || Number.isNaN(number)) return null;
  return number.toLocaleString("en-US");
};

export const countLabel = (value, one, many) => {
  const count = formatCount(value);
  return count && `${count} ${count === "1" ? one : many}`;
};

// The API sends 1969/1970 when it does not know the date.
const parseDate = (value) => {
  const date = new Date(value);
  return date.getFullYear() >= 2005 ? date : null;
};

const units = [
  ["year", 31536000],
  ["month", 2592000],
  ["week", 604800],
  ["day", 86400],
  ["hour", 3600],
  ["minute", 60],
];

const relative = new Intl.RelativeTimeFormat("en", { numeric: "always" });

export const timeAgo = (value) => {
  const date = parseDate(value);
  if (!date) return null;
  const seconds = (Date.now() - date.getTime()) / 1000;
  if (seconds < 0) return fullDate(value);
  const unit = units.find(([, size]) => seconds >= size);
  return unit ? relative.format(-Math.floor(seconds / unit[1]), unit[0]) : "Just now";
};

export const fullDate = (value) => {
  const date = parseDate(value);
  return (
    date &&
    date.toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" })
  );
};
