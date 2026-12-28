import { Link } from "react-router-dom";

import { Thumbnail } from "./";
import { decodeText, fullDate, timeAgo } from "../utils/format";
import { wasOpened } from "../utils/openedVideos";

const broadcastLabels = { live: "Live", upcoming: "Upcoming" };

function VideoCard({ video, large, eager, hideChannel }) {
  const { snippet } = video;
  const path = `/video/${video.id.videoId}`;
  const title = decodeText(snippet.title);
  const broadcast = broadcastLabels[snippet.liveBroadcastContent];
  const published = timeAgo(snippet.publishedAt);

  return (
    <article className="video-card">
      <Link to={path} className="thumb-link" tabIndex={-1} aria-hidden="true">
        <Thumbnail thumbnails={snippet.thumbnails} large={large} eager={eager} />
      </Link>
      <div className="video-text">
        <h3>
          <Link to={path} className={`video-title${wasOpened(video.id.videoId) ? " opened" : ""}`} title={title}>
            {title}
          </Link>
        </h3>
        {!hideChannel && snippet.channelTitle && (
          <p className="video-meta">
            <Link to={`/channel/${snippet.channelId}`}>{decodeText(snippet.channelTitle)}</Link>
          </p>
        )}
        <p className="video-meta">
          {broadcast && (
            <span className={`tag tag-${snippet.liveBroadcastContent}`}>{broadcast}</span>
          )}
          {published && <span title={fullDate(snippet.publishedAt)}>{published}</span>}
        </p>
        {snippet.description && (
          <p className="video-description">{decodeText(snippet.description)}</p>
        )}
      </div>
    </article>
  );
}

export default VideoCard;
