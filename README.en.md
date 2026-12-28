# Raptor Status

[Open the live status page](https://raptorzenith.github.io/Raptor-Status/) · [Français](README.fr.md)

The French dashboard shows availability, maintenance windows and incident history. GitHub Pages serves docs from main. The scheduled workflow checks RAPTOR_DEV_URL roughly every five minutes and writes public results to live. After fifteen minutes without a fresh check, status becomes unknown. Only public labels and announcements belong in config.json.

For optional local monitoring, place Raptor-Monitor next to this folder, start Monitor, then run `node server.mjs` with Node.js 22.13+ including node:sqlite. Open http://127.0.0.1:8788/ and stop with Ctrl+C. Keep Monitor private. Back up config.json before upgrading and preserve Monitor data.

## Raptor Hub

The provisional 1.0 web discovery entry uses the permanent ID `raptor-status`. No desktop installer is required. The Hub directory matches the display fields. Launching the site from the Hub UI is still unverified. Read the version from raptor.json or run `node server.mjs --version`. Run `node scripts/check-discovery.mjs` to validate metadata. [Integration guide](docs/RAPTOR_HUB.md) · [Releases](https://github.com/raptorzenith/Raptor-Status/releases)
