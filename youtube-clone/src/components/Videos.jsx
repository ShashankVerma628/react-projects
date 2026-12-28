import { Skeleton } from "@mui/material";
import { VideoCard, ChannelCard, ApiErrorMessage, Message } from "./";

const skeletonCount = { feed: 11, grid: 8, list: 6, compact: 6 };

const LoadingVideos = ({ layout }) => (
  <div role="status">
    <span className="visually-hidden">Loading videos</span>
    <div className={`videos videos-${layout}`} aria-hidden="true">
      {Array.from({ length: skeletonCount[layout] }, (_, i) => (
        <div className="video-card" key={i}>
          <Skeleton className="thumb" />
          <div className="video-text">
            <Skeleton height={15} width="92%" />
            <Skeleton height={15} width="60%" sx={{ mt: 1 }} />
            <Skeleton height={12} width="38%" sx={{ mt: 1.5 }} />
          </div>
        </div>
      ))}
    </div>
  </div>
);

// layout: "feed" (grid with a large first video), "grid", "list" or "compact"
const Videos = ({ items, loading, error, retry, layout, emptyText, hideChannel }) => {
  if (loading) return <LoadingVideos layout={layout} />;
  if (error) return <ApiErrorMessage error={error} onRetry={retry} />;

  // Search can also return playlists, which this app has no page for.
  const playable = items.filter(
    (item) => item.snippet && (item.id?.videoId || item.id?.channelId)
  );

  if (!playable.length) return <Message title="No videos here">{emptyText}</Message>;

  return (
    <ul className={`videos videos-${layout}`}>
      {playable.map((item, index) => (
        <li key={item.id.videoId || item.id.channelId}>
          {item.id.videoId ? (
            <VideoCard
              video={item}
              large={layout === "feed" && index === 0}
              eager={index < 4}
              hideChannel={hideChannel}
            />
          ) : (
            <ChannelCard channel={item} />
          )}
        </li>
      ))}
    </ul>
  );
};

export default Videos;
