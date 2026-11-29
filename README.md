<div align="center">

# TikTok Filter Glass

**Less noise in your feed. More control over what you see.**

Bulk keyword filtering for TikTok Web, with an iOS-inspired glass interface.

![Version](https://img.shields.io/badge/version-1.0.1-0A84FF?style=flat-square)
[![MIT License](https://img.shields.io/badge/license-MIT-34C759?style=flat-square)](LICENSE)
![JavaScript](https://img.shields.io/badge/JavaScript-ES6+-F7DF1E?style=flat-square&logo=javascript&logoColor=black)
![Tampermonkey](https://img.shields.io/badge/Tampermonkey-userscript-333333?style=flat-square&logo=tampermonkey)

[![Install userscript](https://img.shields.io/badge/INSTALL-USERSCRIPT-0A84FF?style=for-the-badge)](https://raw.githubusercontent.com/hpuglia/tiktok-keyword-automator/main/tiktok-filter-glass.user.js)

[English](README.md) · [Português (Brasil)](README.pt-BR.md) · [Changelog](CHANGELOG.md) · [Issues](https://github.com/hpuglia/tiktok-keyword-automator/issues)

</div>

---

## Why this project?

TikTok's keyword filter lets you customize recommendations, but adding a long list manually means repeatedly opening a form, entering a word, selecting feeds and saving.

**TikTok Filter Glass automates that repetitive workflow** using the existing website controls. Paste a list, start the queue and watch its progress. TikTok remains responsible for accepting or rejecting each keyword.

## Features

| Feature | What it does |
| :--- | :--- |
| Bulk input | Processes individual words separated by spaces, commas, semicolons or line breaks. |
| All feeds | Selects all available feed options before saving. |
| Rejection handling | Detects known rejection messages before and after saving, records the word and moves on. |
| Duplicate detection | Deduplicates input and checks the visible list for existing keywords. |
| Persistent queue | Keeps pending words, rejection history and panel position in local browser storage. |
| Glass interface | Translucent, draggable and collapsible panel, isolated using Shadow DOM. |
| Progress and logs | Displays saved, rejected and duplicate counters and diagnostic messages. |
| Execution controls | Adjustable 2–30 second interval, stop button and automatic pause on repeated rejections or unexpected errors. |
| Updates | Userscript update and download URLs point to this repository. |

## Quick start

**Requirements:** a desktop browser with Tampermonkey installed and enabled, and a signed-in TikTok account.

1. Install [Tampermonkey](https://www.tampermonkey.net/).
2. [Install TikTok Filter Glass](https://raw.githubusercontent.com/hpuglia/tiktok-keyword-automator/main/tiktok-filter-glass.user.js) and confirm in the extension.
3. Open [TikTok keyword filtering](https://www.tiktok.com/setting/keyword-filtering) directly.
4. Paste your keywords into the floating panel and choose an interval.
5. Select **Iniciar cadastro** (Start registration).

If you installed an older development copy, disable it before installing this public version to avoid overlapping panels.

### Example input

```text
fofoca, treta, exposed, tigrinho, cassino, apostas
pegadinha, ostentação
```

> **Important:** spaces are separators, not part of a phrase. For example, `reality show` is processed as two independent keywords. Broad terms can hide useful content. Review the list before starting.

### Panel controls

| Control (Portuguese UI) | Meaning |
| :--- | :--- |
| Iniciar cadastro | Start or resume the pending queue |
| Parar | Stop processing |
| Intervalo | Delay between words; default 3 seconds |
| Cadastradas / Rejeitadas / Duplicadas | Session counters |
| Histórico de rejeições | View, copy or clear locally recorded rejected words |
| − / + | Collapse or expand the panel |

Drag the header to reposition the panel.

## How it works

```mermaid
flowchart TD
    A[Read next keyword] --> B{Already listed?}
    B -->|Yes| H[Advance queue]
    B -->|No| C[Open form and enter keyword]
    C --> D[Validate and select all feeds]
    D --> E[Save through TikTok UI]
    C -->|Explicit rejection| G[Record rejection]
    D -->|Explicit rejection| G
    E -->|Explicit rejection| G
    E -->|Confirmed in list| H
    G --> I{Three consecutive rejections?}
    I -->|Yes| J[Pause if queue remains]
    I -->|No| H
    H --> K{More keywords?}
    K -->|Yes| A
    K -->|No| L[Finish]
```

Unexpected errors pause the queue rather than treating an unconfirmed operation as successful. An explicit rejection is not proof that the word is prohibited.

## Troubleshooting

| Problem | Suggested action |
| :--- | :--- |
| Panel does not appear | Open the filter URL directly, refresh and check that the userscript is enabled. |
| A keyword is rejected | Review the history; the script skips explicit rejections. |
| Three rejections in a row | Pause and check TikTok manually before resuming. |
| Timeout or input not recognized | Review the diagnostic log, check the form and restart the pending queue. |
| Full page reload | Start again; pending words are retained locally. |
| Updates do not arrive | Check for updates in Tampermonkey or reinstall from the raw script link. |

## Compatibility & privacy

- Designed for TikTok Web with Brazilian Portuguese controls; English control recognition is experimental. Panel labels are currently in Portuguese.
- Uses native JavaScript, DOM selectors and browser storage; no project backend, API credentials or telemetry.
- Runs only on the keyword-filtering page and its add-edit route. TikTok UI changes or platform limits may interrupt operation.
- The public build has not yet completed end-to-end live-browser testing. It does not guarantee that filtered content will never appear.
- Use within TikTok's applicable rules and respect platform limits.

## Contributing

Bug reports and improvements are welcome via [GitHub Issues](https://github.com/hpuglia/tiktok-keyword-automator/issues). Include browser, script version, TikTok language, failed step and sanitized diagnostic logs. Never include account identifiers, cookies or tokens.

## License

[MIT](LICENSE). Independent, unofficial project; not affiliated with or endorsed by TikTok, Apple or Tampermonkey.

## Optional Privacy Shield (v1.1.1, experimental)

A separate network protection and distraction-reduction companion is available in [privacy-shield/](privacy-shield/README.md). It provides a small TikTok-scoped Chromium Manifest V3 extension and a [custom filter subscription](https://raw.githubusercontent.com/hpuglia/tiktok-keyword-automator/main/privacy-shield/filters.txt) for compatible blockers. For broader tracking and advertising protection, prefer maintained EasyList/EasyPrivacy rules in uBlock Origin or uBlock Origin Lite. The Tampermonkey script is still v1.0.1; no broader permissions or automatic installation of the companion are introduced. See the companion documentation for installation, limitations and testing.

Privacy Shield 1.1.1 also hides like, comment and favorite controls and counters using a static stylesheet, while retaining sharing. No changes to the userscript or network rules.
