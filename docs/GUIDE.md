# EPW session cards, guide

A one page tool for Energy Planning Week 2026. Pick the session you are attending, pick one of the three backgrounds, download the card.

Live: https://electrifysimon.github.io/epw-social-card/ with the passcode `epw`.

## 🚪 The passcode

The gate is client side: `epw` is checked in the browser and remembered for the visit in session storage. It keeps the builder out of casual reach. It is not access control, because the files behind it are public and the code sits in the JavaScript bundle. If the cards must be closed to the public, the check has to move to a server.

## 🎫 Choosing a session

The list holds 21 sessions across the four days, pulled from the participant portal. Search by title, speaker, co-host or day. Breaks and logistics are filtered out, so every entry is something worth announcing.

The card shows the session number, the day and date, the title and the co-hosting partner. The clock time is left off: a card that says 13:00 to 14:30 dates the moment it was made.

## 🖼️ Backgrounds

Three artworks, named 1 to 3, the EPW 2026 background set as supplied (SVG source, rasterised at 1762 square):

| Background | What it carries |
|---|---|
| 1 | Event lockup top left, white partner band in the lower third, initiatives strip below it |
| 2 | Event lockup top left, line-art corner at top right, contours across the lower half |
| 3 | Event lockup top left, open ground below |

The session text sits in the clear band the organisers left under the event lockup. That band is 305 pixels tall on background 1, 410 on background 2 and 380 on background 3, which is why the title starts between 54 and 78 pixels and steps down one pixel at a time until the block fits. A 121 character session title still fits five lines.

Artwork stays still: no drift, no animation.

## 🔳 The QR code

Always on, top right, pointing at the participant portal. It sits on a quiet zone painted in the artwork's own navy, so it scans without a white card pasted on the design. Drawn white on transparency, which every phone camera reads.

## 📤 Export

Download PNG writes 1080 by 1080 in about a second, roughly 1 MB.

Export renders from a second card that never carries the preview zoom, so the file is always 1080 square whatever the screen or the window size. Animation is off the table for now: the drifting artwork never looked settled enough.

Your name is optional. Fill it in and the card carries a badge in the lower right; leave it empty for a clean card.

The badge line above the name reads "I'm attending" by default and can be rewritten, so the same card works in another language or for a different label. Clearing the field brings the default back. Whatever you type is shown in capitals, which is how the badge is set.

## 🔄 Refreshing the programme

The programme is scraped at build time, never fetched by the attendee's browser.

```bash
python3 scripts/scrape_programme.py          # rewrite src/data/programme.json
python3 scripts/scrape_programme.py --check  # exit 1 when the live programme moved
```

Each of the four day tables is read as time, bold title, optional co-host line, speaker list. A fingerprint of the titles, times, co-hosts and speakers is stored with the JSON, so a changed programme shows a different hash and cannot ship silently.

## 🏗️ Build and deploy

```bash
npm install
npm run dev      # http://localhost:5173/epw-social-card/
npm run build    # dist/
```

Any push to `main` builds and publishes through the Pages workflow. The app lives under `/epw-social-card/`, which is set in `vite.config.ts`.

## ⚠️ Known limits

The venue line is not on the card, because the portal publishes one venue for the week and no per-session rooms.

Background 3 puts the partner banner on the bottom edge of the artwork, so the banner has no breathing room below it. That comes from the artwork, not the card.

White on dark QR codes are inverted against the spec. Phones read them. Old handheld scanners may not.

## 🧾 Credits

Artwork, event title and partner marks belong to the organisers and are used unchanged. Built from the social-cards tool: React 19, Vite, SnapDOM, gifenc, self hosted fonts.
