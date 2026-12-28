# WATCHIT

Static, responsive film and TV discovery/watchlist interface. No build step, backend, or bundled API secret. Open `index.html` or use any static host.

## Search & detail

Without credentials, WATCHIT has a limited sample catalog (9 films and 3 series); search only checks that sample. Add your own TMDB credential in settings for full movie + TV multi-search, title details, cast, clips, South African provider listings, and TV season/episode lists. TMDB is metadata, not a source of movie or episode streams. Listings may be incomplete; verify access and rights with each provider. This product uses TMDB and is not endorsed or certified by TMDB.

Credential and favorites are stored in localStorage on this device. Browser storage is not a secure vault; v3 keys appear in TMDB request URLs. Do not use a shared or untrusted device. No API key belongs in the project files.

## Playback and downloads

WATCHIT does not host commercial movies or series or bypass DRM/paywalls. On a title page, you can enter a direct HTTPS URL ending in `.mp4` or `.webm` only for media you own or are authorized to access. The Play button uses native browser video controls; **Download authorized file** opens the direct URL in a new tab. The host may choose inline playback or block downloads, so use the browser's own save option if available. A file URL is not supplied by TMDB, and no provider listing means a download link.

The separate Big Buck Bunny sample can be played or downloaded from `https://archive.org/download/BigBuckBunny_328/BigBuckBunny_512kb.mp4`. Attribution: Blender Foundation, *Big Buck Bunny*, [peach.blender.org](https://peach.blender.org/), Creative Commons Attribution 3.0 (CC BY 3.0). Playback/download depends on the remote host and browser.

## Safety

Remote text is inserted as text, not HTML. Outbound links are HTTPS-checked, TMDB image paths are validated, and user media URLs must be HTTPS with an `.mp4`/`.webm` path. Third-party server behavior cannot be guaranteed.
