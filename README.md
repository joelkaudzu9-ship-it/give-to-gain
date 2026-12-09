# Give to Gain — KUHeS Church

A static landing page for the KUHeS Church "Give to Gain" fundraising campaign. No build step, no dependencies: open `index.html` in a browser.

## Adding testimonies, videos and photos

Everything lives in **one file: `js/content.js`**. Fill in the lists; anything left empty is hidden, and the "Stories" nav link only appears once there is content.

| Block | What to add |
| --- | --- |
| `impact` | Real highlights of what past giving financed (figure, title, one line of detail) |
| `testimonies` | Quote, name, year, event, optional `video` link. Only with the student's permission |
| `videos` | Paste a YouTube link. Add `&t=95` to start at 1:35 and `end: 240` to stop at 4:00, so one long recording becomes several clips. Or use your own file in `assets/videos/` |
| `photos` | JPGs in `assets/gallery/` (about 1600px wide), listed with a caption and event |

Tabs to filter by event (Premed Welcoming Function / Conversations That Count) appear automatically when more than one event is used.

**Preview with sample content:** open the site with `?demo=1` (for example `index.html?demo=1`). Sample items are labelled SAMPLE and disappear as soon as you add real ones.

**Slow networks:** YouTube videos load only when tapped (a thumbnail is shown first), and photos load lazily, so the page stays light on mobile data. Keep your own video clips small (about 20 MB or less, MP4/H.264).

## Before going live — checklist

- Once the Finale Dinner date is confirmed, add it to the hero text in `index.html` (it currently says "April 2027").
- Replace the four giving examples (K2,000 to K50,000) in `index.html` with real costs if you have them.
- Update the account names and numbers in the "Send Your Gift Here" section if they changed.
- If the site is not at `give-to-gain.netlify.app`, update the `og:image` and `twitter:image` URLs in `index.html`.

## Deploy

Push to GitHub and deploy with Netlify (drag the folder onto Netlify Drop), GitHub Pages, or Vercel.

## Project structure

```
index.html        page markup
css/style.css     all styles
js/main.js        menu, giving prompts, copy buttons, share
js/content.js     YOUR CONTENT: testimonies, impact, videos, photos
js/stories.js     renders the stories section and the video/photo viewer
sw.js             offline fallback service worker
assets/           logo, share image (og-gala.jpg), fonts; gallery/ and videos/ for your media
```

## Design system

Candlelit gala, built for the Finale Dinner.

- Colours: wine #4A0F1E and #2E0912, ivory #FBF8F3, candle gold #D9A93F, ink #2A1418
- Type: Bodoni Moda (headings) and Hanken Grotesk (body), self-hosted in `assets/fonts/` (SIL Open Font License), so the site loads no third-party fonts
- The hero clock animates once on load; the hands sweep to closing time. It is switched off for visitors who prefer reduced motion

## Philosophy

No hard fundraising target. Givers choose their own seed amount, then send it through the channels listed. Every Kwacha stewarded with integrity.

*Soli Deo gloria.*
