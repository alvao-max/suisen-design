# suisen-design

Minimal webshop for SUISEN. Plain HTML, CSS and JavaScript — no build step.

- `index.html` — page structure and copy
- `styles.css` — design tokens (colours, fonts, easing) and all animations
- `script.js` — product data (`PRODUCT` at the top: name, price, colours, sizes, images), bag and scroll animations
- `assets/` — photographs (WebP) and self-hosted fonts

Preview locally: `python3 -m http.server` and open http://localhost:8000.

The bag is stored in the browser (`localStorage`). Checkout is not yet connected to a payment provider.
