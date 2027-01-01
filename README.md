# A Magical Birthday Surprise for Saanvi 🌙

Created by **Aashima** for **Saanvi** — a pink, lavender, light-blue, and midnight-silver celestial scrapbook birthday website.

## Previewing the Website

Simply open [index.html](index.html) in any modern browser (Chrome, Safari, Firefox, Edge), or run a tiny local server:

```bash
python3 -m http.server 8000
```

Then visit `http://localhost:8000`.

## Personalizing Your Gift (Only 1 File to Edit!)

Open [config.js](config.js) to update all three personal pieces:

1. **Saanvi's Photograph**
   - Put her photo in the `assets/` folder (e.g. `assets/saanvi.jpg`).
   - Change `photo.src` in `config.js` to `"assets/saanvi.jpg"`.
   - Optionally customize `photo.caption` and `photo.dateTag`.

2. **Gift 01 – Birthday Video**
   - Put the video file (`.mp4` or `.webm`) in the `assets/` folder (e.g. `assets/saanvi-video.mp4`).
   - Change `video.src` in `config.js` to `"assets/saanvi-video.mp4"`.
   - Before adding the file, you can also click **Preview a video file** right on the Video page to test how any local clip looks.

3. **Gift 02 – Birthday Message**
   - Replace the strings inside `letter.paragraphs` in `config.js` with your real long birthday message.
   - Each string becomes a gracefully spaced paragraph in the scrapbook letter.
   - Update `letter.ps` (or set it to `""` to hide the P.S. note).

## Features Included

- **Consistent Celestial Scrapbook Aesthetic** across all four views (`#home`, `#gifts`, `#video`, `#message`) with baby pink, lavender, pastel purple, soft white, light blue, midnight blue ink, and subtle silver sparkles.
- **Interactive Bunny Cursor** on desktop pointers that smoothly hops after the cursor, faces movement direction, and never blocks clicks (automatically hidden on mobile/touch devices).
- **Playful `NO` Button** that dodges away when approached on desktop and displays `"Sorry, this answer is not acceptable."` if clicked or tapped.
- **`YES` Reveal Transition** bursting with pastel stars and showing `"YES!!!!"` followed by `"The gift is divided into two parts..."` before opening the Gift Selection screen.
- **Separate Video & Letter Pages** with smooth transitions, back navigation, and quick-switch links between gifts.
- **Mobile & Desktop Friendly** responsive layout honoring `prefers-reduced-motion`.
# Aimu-s-friend-birthday
