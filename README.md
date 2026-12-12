# zeeshanahmad.art

Portfolio of Zeeshan Ahmad, concept artist and illustrator. A single page site hosted on GitHub Pages. No build step: edit the files and push.

## Structure

```
index.html                  Homepage: thesis grid, section filters, about, CV, contact
sketchbook.html             Sketchbook page (uniform grid of sketchbook pages)
assets/css/style.css        All styles
assets/js/main.js           Filters, viewer, animations
assets/img/                 Artwork. Each piece has a full size file (name.jpg) and a grid size file (name-800.jpg)
assets/Zeeshan-Ahmad-CV.pdf CV for the Download CV buttons (no phone number or street address)
assets/og.jpg               Preview image for links shared on social media
game/ publishing/ product/ personal/   Short links that open the matching filter (zeeshanahmad.art/game)
about.html contact.html portfolio.html work/*.html   Old addresses, now redirect to the new page
404.html                    Shown for any address that does not exist
```

## Links to send

- Studios: https://zeeshanahmad.art/game
- Publishers: https://zeeshanahmad.art/publishing
- Everything: https://zeeshanahmad.art/#all-work

## Add a piece

1. Export the artwork as JPG twice: `my-piece.jpg` at about 1600px on the long side, and `my-piece-800.jpg` at about 900px. Put both in `assets/img/`.
2. In `index.html`, copy any `<article class="card" ...>` block inside `<div class="grid" id="grid">` and change:
   - `data-cat`: `game`, `publishing`, `product` or `personal`
   - `data-title`, `data-year`, `data-scope`, the tag text and the `alt` text
   - the three image paths
3. Optional:
   - `data-feat="5"` shows it on the homepage. The number sets its place in the order. The homepage is a uniform grid (3 across, 2 on small phones) that shows every image whole, uncropped and square-cornered, so only add pieces with the same A4 portrait proportions (2480 × 3508). If one piece is left alone on the last row it is centred automatically. The title shows on hover (under each piece on phones). Right now it holds the 13 Whispers from the Void spreads.
   - `data-gallery="assets/img/a.jpg|assets/img/b.jpg"` adds extra images (mockups, spots, letters) to the viewer.
   - `data-also="personal"` shows it in a second section too.
   - `data-desc="..."` adds a short paragraph in the viewer.
   - `style="object-position:50% 20%"` on the `<img>` moves the crop in the section grids (the homepage never crops).

In the section views (Game, Publishing and so on), cards pair up automatically, so the layout stays balanced whatever you add or remove.

## Sketchbook

Pages are listed inside `<div class="sk-grid">` in `sketchbook.html`. Add or remove one `<img>` per page. Scans should be on white paper, roughly 600 × 760.

## After changing the CSS or JS

`index.html` and `sketchbook.html` load `style.css?v=...` and `main.js?v=...`. Change that `v=` value (for example to today's date) whenever you edit the CSS or JS, so visitors' browsers fetch the new files instead of an old saved copy.

## Old files you can delete

The new site does not use these. Deleting them makes the repository much smaller:

- `styles.css`
- `script.js`
- `images/` (the whole folder)
- `work/images/` (the whole folder, many files are 10 to 40 MB)

Keep the `work/*.html` files: they redirect old links to the new site.
