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
commissions/                Short link to the Commissions prices (zeeshanahmad.art/commissions), with its own link preview
game/ product/              Old short links, now open Home
work/<slug>.html            One small page per piece (zeeshanahmad.art/work/dagon-i): gives a shared link that piece's
                            image and title as its preview, then opens the piece. A few old addresses (work/tyger.html,
                            work/hfw-ravager.html ...) point to the matching new piece the same way.
about.html contact.html portfolio.html sketchbook.html   Old addresses, now redirect to the new page
404.html                    Shown for any address that does not exist. Also opens /work/<slug> links that have no page yet
```

## Links to send

- Publishers: https://zeeshanahmad.art/publishing
- Everything: https://zeeshanahmad.art/#all-work
- Prices: https://zeeshanahmad.art/commissions
- One piece: open it and press Copy link, or copy the address bar. Every piece has its own address, e.g. https://zeeshanahmad.art/work/dagon-i

## Add a piece

1. Export the artwork as JPG twice: `my-piece.jpg` at about 1600px on the long side, and `my-piece-800.jpg` at about 900px. Put both in `assets/img/`.
2. In `index.html`, copy any `<article class="card" ...>` block inside `<div class="grid" id="grid">` and change:
   - `data-cat`: `publishing` or `personal`
   - `data-group`: pieces with the same group sit together, and each group starts a new row. Keep pieces of a similar shape in the same group (all portrait, all wide) so rows line up.
   - `data-title`, `data-year`, `data-scope`, the tag text and the `alt` text
   - `data-slug`: the piece's address, lower case words joined with `-` (`my-piece` gives zeeshanahmad.art/work/my-piece). Every piece needs a different one.
   - the image paths, plus `width` and `height` on the `<img>`: the real pixel size of the `-800` file. The layout uses them to size each row, so they must be right.
3. Optional:
   - `data-feat="5"` shows it on Home. The number sets its place in the order. Home is the Whispers from the Void spreads, 3 per row.
   - `data-major="Book covers"` on the first card of a group puts a large heading above it; `data-label="Dagon"` puts a small one. They show on Publishing and All work, not on Home.
   - `data-extra="..."` adds images under the artwork on its page. Each image is `kind~grid image~full image~width~height~label`, separated by `|`. Kind `m` goes under "Mockups and more from this project" (mockups, spots, letters), kind `p` under "Process" (thumbnails, sketches, value and color studies). Width and height are the pixel size of the grid image. Example: `m~assets/img/process/my-piece-p1-s.jpg~assets/img/process/my-piece-p1.jpg~900~600~Mockup|p~assets/img/process/my-piece-p2-s.jpg~assets/img/process/my-piece-p2.jpg~900~640~Thumbnails`
     Process images live in `assets/img/process/`: `name.jpg` (about 1800px, shown when someone taps the image) and `name-s.jpg` (about 900px, shown in the rows).
   - `data-desc="..."` adds a short paragraph in the viewer.
4. Copy any file in `work/` to `work/my-piece.html` (same name as `data-slug`) and change the title, description, image and the two `my-piece` addresses in it. This only sets the preview image when the link is shared; the link works without it.

Every section shows rows of 3 (2 on small phones). Pieces in a row share one height and are never cropped; a short last row stays the same size and is centred. The title shows on hover (under each piece on phones).

## Commissions

The prices live in `index.html` inside `<section ... id="commissions">`. Each package is one `<li class="pkg">`: change the name, text, prices and turnaround there. Each Enquire button is an email link with the package name in its subject, so rename it there too.

Premade covers for sale are the `<li>` items in `<ul class="pm-list">`, under the Premade cover package. When one sells, delete its `<li>`. To add one, copy an item and change the image, title, `data-open` (the piece's `data-slug`) and the title in its email link.

## After changing the CSS or JS

`index.html` loads `style.css?v=...` and `main.js?v=...`. Change that `v=` value (for example to today's date) whenever you edit the CSS or JS, so visitors' browsers fetch the new files instead of an old saved copy.

## Old files you can delete

The new site does not use these. Deleting them makes the repository much smaller:

- `styles.css`
- `script.js`
- `images/` (the whole folder)
- `work/images/` (the whole folder, many files are 10 to 40 MB)

Keep the `work/*.html` files: they are the piece links.
