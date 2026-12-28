import { useEffect, useState } from "react";

const Thumbnail = ({ thumbnails, large, eager }) => {
  const sources = [large && thumbnails?.maxres?.url, thumbnails?.high?.url, thumbnails?.medium?.url].filter(Boolean);
  const first = sources[0];
  const [failed, setFailed] = useState(0);

  useEffect(() => setFailed(0), [first]);

  const src = sources[failed];

  return (
    <span className="thumb">
      {src && (
        <img
          src={src}
          alt=""
          loading={eager ? "eager" : "lazy"}
          onError={() => setFailed((n) => n + 1)}
        />
      )}
    </span>
  );
};

export default Thumbnail;
