# zeeshanahmad.art

Portfolio of Zeeshan Ahmad, concept artist and illustrator. A single page site hosted on GitHub Pages. No build step: edit the files and push.

## Structure

```
index.html                  The whole site: Home (thesis), Publishing, Personal, about, CV, contact
assets/css/style.css        All styles
assets/js/main.js           Section layout, piece pages (artwork, mockups, process), menu
assets/img/                 Artwork. Each piece has a full size file (name.jpg) and a grid size file (name-800.jpg)
assets/Zeeshan-Ahmad-CV.pdf CV for the Download CV buttons (no phone number or street address)
assets/og.jpg               Preview image for links shared on social media
publishing/ personal/       Short links that open the matching section (zeeshanahmad.art/publishing)
game/ product/              Old short links, now open Home
about.html contact.html portfolio.html sketchbook.html work/*.html   Old addresses, now redirect to the new page
404.html                    Shown for any address that does not exist
```

## Links to send

- Publishers: https://zeeshanahmad.art/publishing
- Everything: https://zeeshanahmad.art/#all-work

## Add a piece

1. Export the artwork as JPG twice: `my-piece.jpg` at about 1600px on the long side, and `my-piece-800.jpg` at about 900px. Put both in `assets/img/`.
2. In `index.html`, copy any `<article class="card" ...>` block inside `<div class="grid" id="grid">` and change:
   - `data-cat`: `publishing` or `personal`
   - `data-group`: pieces with the same group sit together, and each group starts a new row. Keep pieces of a similar shape in the same group (all portrait, all wide) so rows line up.
   - `data-title`, `data-year`, `data-scope`, the tag text and the `alt` text
   - the image paths, plus `width` and `height` on the `<img>`: the real pixel size of the `-800` file. The layout uses them to size each row, so they must be right.
3. Optional:
   - `data-feat="5"` shows it on Home. The number sets its place in the order. Home is the Whispers from the Void spreads, 3 per row.
   - `data-major="Book covers"` on the first card of a group puts a large heading above it; `data-label="Dagon"` puts a small one. They show on Publishing and All work, not on Home.
   - `data-extra="..."` adds images under the artwork on its page. Each image is `kind~grid image~full image~width~height~label`, separated by `|`. Kind `m` goes under "Mockups and more from this project" (mockups, spots, letters), kind `p` under "Process" (thumbnails, sketches, value and color studies). Width and height are the pixel size of the grid image. Example: `m~assets/img/process/my-piece-p1-s.jpg~assets/img/process/my-piece-p1.jpg~900~600~Mockup|p~assets/img/process/my-piece-p2-s.jpg~assets/img/process/my-piece-p2.jpg~900~640~Thumbnails`
     Process images live in `assets/img/process/`: `name.jpg` (about 1800px, shown when someone taps the image) and `name-s.jpg` (about 900px, shown in the rows).
   - `data-desc="..."` adds a short paragraph in the viewer.

Every section shows rows of 3 (2 on small phones). Pieces in a row share one height and are never cropped; a short last row stays the same size and is centred. The title shows on hover (under each piece on phones).

## After changing the CSS or JS

`index.html` loads `style.css?v=...` and `main.js?v=...`. Change that `v=` value (for example to today's date) whenever you edit the CSS or JS, so visitors' browsers fetch the new files instead of an old saved copy.

## Old files you can delete

The new site does not use these. Deleting them makes the repository much smaller:

- `styles.css`
- `script.js`
- `images/` (the whole folder)
- `work/images/` (the whole folder, many files are 10 to 40 MB)

Keep the `work/*.html` files: they redirect old links to the new site.
