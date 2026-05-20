# Jay's Yard Hustle — Website Mockup

A single-page mockup site for **Jay's Yard Hustle**, a lawn care business in Katy, TX.
Built as a pitch piece to show what a clean, trustworthy, mobile-friendly site could look like.

## Stack
- Plain HTML, CSS, and JS — no build step, no dependencies.
- Inter font via Google Fonts.
- Mobile-first responsive design with a sticky **Call / Text / Quote** bar on phones.

## Files
- `index.html` — all page content
- `styles.css` — styling and responsive layout
- `script.js` — mobile nav + quote form handling
- `README.md` — this file

## Sections
1. Hero with phone CTAs and a social proof card
2. Services grid (mowing, hedges, cleanup, sod, move-in/out, custom)
3. About Jay
4. Gallery (placeholder gradients — replace with real photos)
5. Reviews
6. Free quote form
7. Footer with hours and service area
8. Sticky mobile CTA bar (Call / Text / Get Quote)

## Preview locally
Just open `index.html` in a browser. No build step needed.

```bash
# Optional: serve with Python so links resolve cleanly
python3 -m http.server 8000
# then visit http://localhost:8000
```

## Deploy (GitHub Pages, free)
1. Push this repo to GitHub.
2. In repo Settings → Pages, set Source to `main` branch / root.
3. Your site will be live at `https://<your-username>.github.io/<repo-name>/`.

## Things to replace before launch
- **Phone number** — currently `(832) 555-0123` placeholder. Update in `index.html` (search for `8325550123`).
- **Email** — `jay@jaysyardhustle.com` placeholder. Update in `index.html`.
- **Photos** — replace gallery gradient placeholders and the "Photo of Jay" frame with real images.
- **Reviews** — swap the example reviews for real ones (with permission).
- **Quote form** — currently shows a demo confirmation only. Wire up to a real form handler (e.g.,
  [Formspree](https://formspree.io/), [Netlify Forms](https://docs.netlify.com/forms/setup/), or your own backend) in `script.js`.
- **Service area / pricing** — adjust the cities and "From $X" prices in `index.html` to match Jay's actual rates.
