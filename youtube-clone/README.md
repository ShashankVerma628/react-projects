# YouTube Clone

Browse, search and watch YouTube videos. Built with React, Material UI and React Router.

Live: https://youtube-clone-ten-teal.vercel.app/

## Run it

1. Get a RapidAPI key and subscribe it to the "YouTube v3" API (`youtube-v31.p.rapidapi.com`).
2. Copy `.env.example` to `.env` and put the key in `REACT_APP_RAPID_API_KEY`.
3. `npm install`, then `npm start`.

`npm run build` makes the production build. The key is read at build time, so build again after
changing it. It ends up in the browser code, so use a free-plan key you can replace.

## Limits

The free plan allows a set number of requests a day and only a few per second. The app keeps
answers in memory until the page is reloaded, retries short-lived limits, and shows a message when
the daily limit is reached.
