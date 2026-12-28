# WATCHIT

A responsive static movie discovery and watchlist app. No build step or server-side credential is required.

## Run locally

Open `index.html` in a modern browser, or serve this folder with any static HTTP server (for example, `python -m http.server 8000`). The app starts in a clearly labeled demo mode and works without a TMDB credential.

## Live TMDB data

1. Create your own TMDB API credential using the [official getting started guide](https://developer.themoviedb.org/docs/getting-started).
2. Open **TMDB settings** in WATCHIT and choose whether you supplied a v3 API key or v4 API Read Access Token.
3. Paste it in the password field and choose **Save & load films**.

The credential is stored only in that browser's `localStorage`; this project contains no TMDB key. A v3 key is included as a query parameter in requests to TMDB. A v4 token is sent in an `Authorization: Bearer` header. Because this is a client-side app, browser storage is not a secure secrets vault. Use only a credential that is appropriate to store on that device. **Remove key** clears the saved value.

## Demo catalog

The starter catalog has TMDB movie IDs, poster/backdrop image paths, sample ratings, and sample descriptions. Demo entries are visibly marked. Add your own credential to replace these with TMDB's live Trending, Popular, Top Rated, and movie search results.

## Favorites

Saved movie IDs are held in this browser's local storage and are not synced between devices.

## External playback and rights

The Play action opens `https://framextv.cc/embed/{tmdbId}` in a lazy-created iframe only after an explicit click. WATCHIT does not host video or verify FrameXTV playback availability, licensing, or rights. The user must have the right to access any content they play. The iframe uses the documented public embed URL; no app credentials or access controls are extracted or bypassed.

## Attribution

This product uses the TMDB API but is not endorsed or certified by TMDB. The footer links to TMDB and its developer documentation and displays the TMDB logo.
