# Changelog

## Privacy Shield 1.1.1 — 2026-11-29

- Add a static Clean Feed stylesheet hiding likes, comments, favorites and their counters.
- Preserve sharing and playback controls.
- No changes to the network rules or userscript. Live-browser validation pending.


## Privacy Shield 1.1.0 — 2026-11-29

- Optional separate Chromium MV3 companion and custom filter subscription, scoped to TikTok-initiated requests.
- Five conservative analytics/event and third-party ad endpoint rules; no authentication or anti-abuse modifications.
- Experimental; no live browser validation. Userscript version remains 1.0.1.

## Userscript 1.0.1 — 2026-11-29

- Accept trailing slashes in the two supported keyword-filtering routes.


## 1.0.0 — 2026-11-29

- First public version of TikTok Filter Glass.
- Glass-style movable and collapsible panel with persistent position.
- Bulk keyword queue with whitespace, comma and semicolon separators.
- Automatic feed selection, explicit rejection handling and duplicate detection.
- Local queue persistence, rejection history and progress counters.
- Adjustable delay, stop button and pause after repeated rejections or unexpected errors.
- Support for both keyword-filtering routes.
- GitHub update and download metadata.
- Brazilian Portuguese interface; experimental English TikTok control recognition.

The public build has not yet been fully tested in a live browser.
