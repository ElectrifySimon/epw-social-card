<p align="center">
  <img src="assets/logo.png" alt="" width="72" height="72">
</p>

<h1 align="center">EPW 2026 session card</h1>

<p align="center">Pick a session, pick a background, download the card.</p>

<p align="center">
  <a href="https://electrifysimon.github.io/epw-social-card/"><img alt="live" src="https://img.shields.io/badge/live-open-FFB020?style=flat-square&labelColor=3A434E"></a>
  <img alt="licence" src="https://img.shields.io/badge/licence-MIT-2A323C?style=flat-square&labelColor=3A434E">
  <img alt="stack" src="https://img.shields.io/badge/React%20%2B%20Vite-2A323C?style=flat-square&labelColor=3A434E">
  <img alt="last commit" src="https://img.shields.io/github/last-commit/ElectrifySimon/epw-social-card?style=flat-square&color=2A323C&labelColor=3A434E">
</p>

<p align="center">
  <img src="assets/screenshot.png" alt="EPW 2026 session card" width="900">
</p>

A card generator for the sessions of Energy Planning Week 2026 in Bonn, held from 1 to 4 December, where a speaker or an attendee picks a session, picks one of three backgrounds and leaves with a finished PNG. Twenty-one sessions come from the public programme at energyplanningweek.info and are grouped by day, searchable by title, speaker or day. A QR code to the participant portal is drawn in the artwork's own navy so it scans without a white patch, and an optional name line lets the card read as the holder's without a photograph.

| Field | Value |
|---|---|
| What it is | Session card generator for Energy Planning Week 2026 |
| Sessions | 21, from the public programme, grouped by day and searchable |
| Backgrounds | Three from the official set, one with the partner band |
| Output | PNG at 1080 by 1080 |
| Live page | https://electrifysimon.github.io/epw-social-card/ |
| Build | `npm install`, then `npm run build` |
| Refresh | `scripts/scrape_programme.py` re-reads the programme |

## Interface

One screen holds the whole tool, with the session list, the background choice, the optional name and the download action. Sessions filter as you type, so a speaker can find a slot by surname or by day. Code and artwork are drawn together in the canvas, which keeps the QR inside the design instead of on a white plate.

## Data sources

Sessions are scraped from the public programme by `scripts/scrape_programme.py` and committed with the build, so the page makes no request when it runs. Backgrounds ship with the repository, and the participant portal link sits in the same data file as the sessions.

## Local build

```bash
npm install
npm run dev      # local cards
npm run build    # static bundle
```

## Constraints

Sessions reflect the programme as scraped, so a late change to the schedule needs the script rerun and a new build. One format ships, at 1080 by 1080, and the three backgrounds are fixed. A name line is optional and carries no affiliation field.

## Licence

This is a personal project, published for anyone to use under the MIT licence in LICENSE. The software is provided as is, without warranty and without liability, as set out there.
