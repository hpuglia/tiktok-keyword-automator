# Privacy Shield (experimental) — v1.1.1

Optional privacy and distraction-reduction companion to TikTok Filter Glass. The existing Tampermonkey script remains unchanged. For network protection, choose a maintained blocker or the standalone extension. The standalone extension also provides cosmetic cleanup.

## Recommended: maintained content blocker

Use [uBlock Origin Lite](https://github.com/uBlockOrigin/uBOL-home) on Chromium or [uBlock Origin](https://github.com/gorhill/uBlock) on Firefox, with EasyList and EasyPrivacy enabled. These offer much broader coverage than this small experimental ruleset.

If your blocker supports custom subscriptions, add [filters.txt](https://raw.githubusercontent.com/hpuglia/tiktok-keyword-automator/main/privacy-shield/filters.txt). Subscription refresh is managed by the blocker. uBO Lite does not necessarily support custom subscriptions; use its built-in lists instead.

## Optional standalone Chromium extension

1. Download the repository ZIP from GitHub and extract it.
2. Open chrome://extensions (or edge://extensions).
3. Enable Developer mode, choose Load unpacked, and select the privacy-shield folder.
4. Reload TikTok. Disable the extension if any feature stops working.

No popup, JavaScript content script, background process, remote code or telemetry. A static stylesheet (clean-feed.css) hides like, comment and favorite buttons and counters on www.tiktok.com; sharing remains available. Uses Manifest V3 declarativeNetRequest with five static network rules limited to TikTok-initiated requests. Unpacked extensions need manual updates.

## Clean Feed

The stylesheet targets the observed data-e2e and data-key-interaction attributes. It does not delete interactions or change account settings. No additional JavaScript is injected. Disable the extension to restore these controls. The CSS has not yet been tested in a live browser.

## Scope and rationale

- analytics.tiktok.com: dedicated analytics hostname, documented in third-party network research.
- mcs-va.tiktokv.com/v1/list and mcs16-normal-useastred.tiktokw.eu/v1/list: event collection paths observed in a TikTok homepage scan on 2026-11-15.
- securepubads.g.doubleclick.net and pagead2.googlesyndication.com: optional general third-party ad-delivery endpoints, not verified to occur in every TikTok session.

No broad blocking of TikTok API/CDN hosts, authentication, cookies, CAPTCHA, fingerprinting or anti-abuse SDKs. Does not remove all tracking, guarantee anonymity, or reliably block sponsored videos embedded in the feed. Some event collection may be required for site functions; compatibility has not been verified in a live browser. No automatic retries or bypasses.

## Validate locally

In DevTools Network, reload TikTok with and without the companion. Look for blocked requests to the listed hosts (e.g. ERR_BLOCKED_BY_CLIENT). Verify login, playback, search, and keyword registration. Compare under the same conditions and with other blockers disabled only if you want to isolate this module. Do not share raw HAR files containing cookies, tokens or account identifiers.

## Research / upstream references

- [EasyPrivacy](https://github.com/easylist/easylist)
- [uBlock Origin Lite](https://github.com/uBlockOrigin/uBOL-home)
- [HaGeZi](https://github.com/hagezi/dns-blocklists)
- [TikTok Web scan, 2026-11-15](https://whogetsmydata.com/scan/198082)
- [Independent network endpoint research](https://github.com/akitaonrails/tiktok_analysis/blob/main/docs/04-network-endpoints.md)
- [Chrome declarativeNetRequest](https://developer.chrome.com/docs/extensions/reference/api/declarativeNetRequest)

The small ruleset is independently assembled from documented endpoints; it does not redistribute entire upstream lists. Review future changes for false positives before adding rules.
