import { useEffect } from "react";
import { Link, useParams } from "react-router-dom";
import ReactPlayer from "react-player/youtube";
import { Skeleton } from "@mui/material";

import { ApiErrorMessage, Description, Message, Videos } from "./";
import { useApi } from "../utils/useApi";
import { usePageTitle } from "../utils/usePageTitle";
import { countLabel, decodeText, fullDate } from "../utils/format";
import { markOpened } from "../utils/openedVideos";

const VideoInfo = ({ video }) => {
  const { snippet, statistics } = video;
  const views = countLabel(statistics?.viewCount, "view", "views");
  const likes = countLabel(statistics?.likeCount, "like", "likes");
  const published = fullDate(snippet.publishedAt);

  return (
    <>
      <h1>{decodeText(snippet.title)}</h1>
      <div className="watch-facts">
        <div>
          <Link to={`/channel/${snippet.channelId}`} className="watch-channel">
            {decodeText(snippet.channelTitle)}
          </Link>
          {published && <p>Published on {published}</p>}
        </div>
        <div className="watch-counts">
          {views && <p className="watch-views">{views}</p>}
          {likes && <p>{likes}</p>}
        </div>
      </div>
      <Description key={video.id} text={snippet.description} />
    </>
  );
};

const LoadingInfo = () => (
  <div role="status">
    <span className="visually-hidden">Loading video details</span>
    <Skeleton height={26} width="75%" />
    <Skeleton height={16} width="30%" sx={{ mt: 2.5 }} />
    <Skeleton height={14} width="22%" sx={{ mt: 1 }} />
    <Skeleton height={80} sx={{ mt: 3 }} />
  </div>
);

function VideoDetail() {
  const { id } = useParams();
  const { items, loading, error, retry } = useApi("videos", {
    part: "snippet,statistics",
    id,
  });
  const related = useApi("search", {
    part: "snippet",
    relatedToVideoId: id,
    type: "video",
    maxResults: 15,
  });

  const video = items?.find((item) => item.snippet);
  usePageTitle(video && decodeText(video.snippet.title));

  const videoId = video?.id;
  useEffect(() => {
    if (videoId) markOpened(videoId);
  }, [videoId]);

  return (
    <>
      <div className="theatre">
        <div className="player">
          <ReactPlayer
            key={id}
            controls
            width="100%"
            height="100%"
            url={`https://www.youtube.com/watch?v=${id}`}
          />
        </div>
      </div>
      <div className="watch">
        <section className="watch-info" aria-label="About this video">
          {loading && <LoadingInfo />}
          {error && <ApiErrorMessage error={error} onRetry={retry} />}
          {items && !video && (
            <Message title="No details for this video">
              It may be private or deleted, or the link may be wrong.
            </Message>
          )}
          {video && <VideoInfo video={video} />}
        </section>
        <section className="watch-related" aria-labelledby="related-title">
          <h2 id="related-title">Related videos</h2>
          <Videos {...related} layout="compact" emptyText="There are no related videos for this one." />
        </section>
      </div>
    </>
  );
}

export default VideoDetail;
