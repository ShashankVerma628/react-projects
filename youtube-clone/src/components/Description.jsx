import { useEffect, useRef, useState } from "react";

const linkPattern = /(https?:\/\/[^\s<>"]+[^\s<>".,;:!?)\]'])/g;

const withLinks = (text) =>
  text.split(linkPattern).map((part, i) =>
    i % 2 ? (
      <a key={i} href={part} target="_blank" rel="noopener noreferrer nofollow">
        {part}
      </a>
    ) : (
      part
    )
  );

const Description = ({ text }) => {
  const textRef = useRef(null);
  const [open, setOpen] = useState(false);
  const [overflows, setOverflows] = useState(false);

  useEffect(() => {
    if (open) return undefined;
    const measure = () => {
      const el = textRef.current;
      if (el) setOverflows(el.scrollHeight > el.clientHeight + 2);
    };
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, [text, open]);

  if (!text?.trim()) return null;

  // Tabbing to a link in the hidden part opens the text, so focus stays visible.
  const openIfHidden = (e) => {
    const box = textRef.current.getBoundingClientRect();
    if (e.target.getBoundingClientRect().bottom > box.bottom || textRef.current.scrollTop) setOpen(true);
  };

  return (
    <div className="description">
      <p ref={textRef} className={open ? undefined : "clamped"} onFocus={openIfHidden}>
        {withLinks(text.trim())}
      </p>
      {(overflows || open) && (
        <button
          type="button"
          className="text-button"
          aria-expanded={open}
          onClick={() => setOpen(!open)}
        >
          {open ? "Show less" : "Show more"}
        </button>
      )}
    </div>
  );
};

export default Description;
