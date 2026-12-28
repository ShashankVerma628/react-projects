import { useParams } from "react-router-dom";
import { Skeleton } from "@mui/material";

import { ApiErrorMessage, ChannelAvatar, Description, NotFound, Videos } from "./";
import { useApi } from "../utils/useApi";
import { usePageTitle } from "../utils/usePageTitle";
import { countLabel, decodeText } from "../utils/format";

// YouTube stores one big picture; this asks for the strip shown on desktop.
const bannerSize = "=w1707-fcrop64=1,00005a57ffffa5a8-k-c0xffffffff-no-nd-rj";

const ChannelHeader = ({ channel }) => {
  const { snippet, statistics, brandingSettings } = channel;
  const title = decodeText(snippet.title);
  const banner = brandingSettings?.image?.bannerExternalUrl;
  const subscribers =
    !statistics?.hiddenSubscriberCount &&
    countLabel(statistics?.subscriberCount, "subscriber", "subscribers");
  const videoCount = countLabel(statistics?.videoCount, "video", "videos");

  return (
    <>
      {banner && (
        <div className="banner">
          <img
            src={banner + bannerSize}
            alt=""
            referrerPolicy="no-referrer"
            onError={(e) => {
              e.currentTarget.parentElement.hidden = true;
            }}
          />
        </div>
      )}
      <header className="channel-header">
        <ChannelAvatar title={title} src={snippet.thumbnails?.high?.url} />
        <div className="channel-about">
          <h1>{title}</h1>
          <ul className="channel-facts">
            {snippet.customUrl && <li>{snippet.customUrl}</li>}
            {subscribers && <li>{subscribers}</li>}
            {videoCount && <li>{videoCount}</li>}
          </ul>
          <Description text={snippet.description} />
        </div>
      </header>
    </>
  );
};

const LoadingHeader = () => (
  <div className="channel-header" role="status">
    <span className="visually-hidden">Loading channel</span>
    <Skeleton variant="circular" className="avatar" />
    <div className="channel-about">
      <Skeleton height={28} width="45%" />
      <Skeleton height={14} width="60%" sx={{ mt: 1.5 }} />
      <Skeleton height={36} sx={{ mt: 2 }} />
    </div>
  </div>
);

const ChannelDetail = () => {
  const { id } = useParams();
  const { items, loading, error, retry } = useApi("channels", { part: "snippet", id });
  const videos = useApi("search", {
    channelId: id,
    part: "snippet,id",
    order: "date",
    maxResults: 50,
  });

  const channel = items?.find((item) => item.snippet);
  usePageTitle(channel && decodeText(channel.snippet.title));

  if (items && !channel) {
    return (
      <NotFound title="This channel isn’t available">
        It may have been closed, or the link may be wrong.
      </NotFound>
    );
  }

  // When both requests fail for the same reason, say it once.
  const sameError = error && videos.error;

  return (
    <div className="channel-page">
      {loading && <LoadingHeader />}
      {error && (
        <ApiErrorMessage
          error={error}
          onRetry={() => {
            retry();
            if (videos.error) videos.retry();
          }}
        />
      )}
      {channel && <ChannelHeader key={id} channel={channel} />}
      {!sameError && (
        <section aria-labelledby="channel-videos-title">
          <h2 id="channel-videos-title">Latest videos</h2>
          <Videos
            {...videos}
            layout="grid"
            hideChannel
            emptyText="This channel hasn’t published any videos."
          />
        </section>
      )}
    </div>
  );
};

export default ChannelDetail;
