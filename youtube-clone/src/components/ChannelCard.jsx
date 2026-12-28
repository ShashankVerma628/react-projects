import { Link } from "react-router-dom";

import { ChannelAvatar } from "./";
import { decodeText } from "../utils/format";

const ChannelCard = ({ channel }) => {
  const { snippet } = channel;
  const path = `/channel/${channel.id.channelId}`;
  const title = decodeText(snippet.title);

  return (
    <article className="video-card channel-card">
      <Link to={path} className="thumb-link" tabIndex={-1} aria-hidden="true">
        <ChannelAvatar title={title} src={snippet.thumbnails?.high?.url} />
      </Link>
      <div className="video-text">
        <h3>
          <Link to={path} className="video-title">
            {title}
          </Link>
        </h3>
        <p className="video-meta">Channel</p>
        {snippet.description && (
          <p className="video-description">{decodeText(snippet.description)}</p>
        )}
      </div>
    </article>
  );
};

export default ChannelCard;
