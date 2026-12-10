# suisen-design

Minimal webshop for SUISEN. Plain HTML, CSS and JavaScript — no build step.

- `index.html` — page structure and copy
- `styles.css` — design tokens (colours, fonts, easing) and all animations
- `script.js` — shop data (`PRODUCTS` and `CATEGORIES` at the top), pages, bag and animations

To add a design, copy a `{ … }` block inside `PRODUCTS` in `script.js`, change its values and put the photos in `assets/img/`. The menu, New in, category pages, search, product page and bag pick it up automatically.
- `assets/` — photographs (WebP) and self-hosted fonts

Preview locally: `python3 -m http.server` and open http://localhost:8000.

The bag is stored in the browser (`localStorage`). Checkout is not yet connected to a payment provider.
