import { Button } from "@mui/material";
import { Message } from "./";

const keyHelp = (
  <>
    If you run this site, set <code>REACT_APP_RAPID_API_KEY</code> to a RapidAPI key that is
    subscribed to “YouTube v3”, then build the site again.
  </>
);

const messages = {
  "key-missing": {
    title: "Videos are switched off",
    text: <>This copy of the site has no API key, so it can’t ask for videos. {keyHelp}</>,
    canRetry: false,
  },
  "key-refused": {
    title: "The video service refused this site’s key",
    text: <>The API key has expired or its subscription has ended. {keyHelp}</>,
  },
  quota: {
    title: "The daily limit is used up",
    text: "YouTube allows this site a set number of requests each day. Other pages may still open, and the limit resets tomorrow.",
  },
  busy: {
    title: "Too many requests at once",
    text: "The video service is limiting this site for a moment. Wait a few seconds and try again.",
  },
  offline: {
    title: "Can’t reach the video service",
    text: "Check your internet connection, then try again.",
  },
  server: {
    title: "The video service isn’t answering properly",
    text: "This is a problem at the service’s end. Try again in a minute.",
  },
};

const ApiErrorMessage = ({ error, onRetry }) => {
  const { title, text, canRetry = true } = messages[error.kind] || messages.server;

  return (
    <Message
      role="alert"
      title={title}
      action={
        canRetry && (
          <Button variant="contained" onClick={onRetry}>
            Try again
          </Button>
        )
      }
    >
      {text}
    </Message>
  );
};

export default ApiErrorMessage;
