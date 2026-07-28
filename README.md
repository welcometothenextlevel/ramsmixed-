# Rams Food — sample website

Sample homepage for **Rams Food** (Rams Mixed Business Pty Ltd), a Sri Lankan and South
Indian takeaway and catering business at 17/C & D, 16–20 Henley Road, Homebush West NSW 2140,
trading since 1999.

Plain HTML, CSS and vanilla JavaScript. No frameworks, no build step. All asset paths are
relative, so it works served from a subdirectory (e.g. a GitHub Pages project site).

## Structure

```
index.html
assets/css/style.css
assets/js/main.js
assets/img/logo.svg        brand mark / favicon
assets/img/og-cover.png    1200×630 social share card
assets/img/grain.svg       paper texture overlay
```

## Running locally

```bash
python3 -m http.server 8788
```

Then open <http://localhost:8788/>.

## What is on the page

- Hero with phone, menu and catering calls to action, plus Uber Eats / DoorDash links
- Story section (trading since 1999, the "free range, no added colour" promise from the menu)
- Six signature dishes
- Full menu — 94 items typed from the shop's printed menu, with vegetarian / non-veg
  filtering and live search
- Catering enquiry form with client-side validation
- Trading hours (today's row highlighted), address, phone numbers and a Google map
- `Restaurant` JSON-LD structured data for Google

## Design notes

No stock food photography is used anywhere. The brand mark, crest, dish marks and paper
grain are hand-drawn SVG, so nothing on the page is licensed imagery that has to be
replaced later. Typography is Instrument Serif over Inter.

The layout is responsive from 320px up. Scroll animations are disabled for visitors who
have "reduce motion" turned on, and the page still renders fully with JavaScript disabled.

## Placeholders to confirm with the client

- **Trading hours** — currently Tuesday to Sunday 11:00 am – 8:00 pm, closed Monday, taken
  from public listings. Needs confirming.
- **Delivery links** — the Uber Eats and DoorDash buttons point at platform search results,
  not the store's own pages. Swap in the real store URLs.
- **Catering form** — validates in the browser but does not send anywhere yet. Needs a form
  endpoint or an email handler on go-live.
- **Domain** — canonical URL and social tags assume `ramsfood.com.au`.
- **Photography** — the design is built to work without photos. Real photos of the shop,
  the counter and a few dishes can be dropped into the story and signature sections later.
