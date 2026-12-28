import { useEffect, useState } from "react";

// Falls back to the channel's first letter when there is no picture.
const ChannelAvatar = ({ title = "", src }) => {
  const [failed, setFailed] = useState(false);

  useEffect(() => setFailed(false), [src]);

  return (
    <span className="avatar">
      {src && !failed ? (
        <img src={src} alt="" referrerPolicy="no-referrer" onError={() => setFailed(true)} />
      ) : (
        <span aria-hidden="true">{[...title][0]}</span>
      )}
    </span>
  );
};

export default ChannelAvatar;
