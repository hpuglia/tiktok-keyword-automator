# TikTok Filter Glass

Bulk keyword filtering for TikTok with an iOS-inspired glass interface.

[Português (Brasil)](README.pt-BR.md)

## Installation

1. Install Tampermonkey in your browser.
2. Open [Install userscript (v1.0.0)](https://raw.githubusercontent.com/hpuglia/tiktok-keyword-automator/main/tiktok-filter-glass.user.js) and confirm installation.
3. Open [TikTok keyword filtering](https://www.tiktok.com/setting/keyword-filtering).
4. Paste keywords separated by whitespace, commas or semicolons.
5. Start the queue.

## Features

- Automated individual keyword registration and selection of all feeds.
- Explicit rejection handling before and after saving.
- Duplicate detection, persistent queue and local rejection history.
- Movable, collapsible glass-style panel with persistent position.
- Progress counters, configurable delay and stop button.
- Pauses on unexpected errors or three consecutive rejections.
- Automatic update metadata pointing to GitHub.

## Compatibility and limitations

The panel is in Brazilian Portuguese; English TikTok control recognition is experimental. The script relies on the website interface and may break when TikTok changes it. Spaces split phrases into individual words, which may filter more content than intended. Full page reloads require restarting manually. Rejections do not necessarily indicate prohibited keywords. This public build has not yet been fully tested in a live browser.

## Privacy

No external API, credentials or project telemetry are used by the userscript. Queue and rejection history are stored locally. Independent project, not affiliated with TikTok.

## License

See [LICENSE](LICENSE).

## Changelog

See [CHANGELOG.md](CHANGELOG.md).
