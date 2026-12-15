# Niva Store

A responsive front-end e-commerce demo built with plain HTML, CSS, and vanilla JavaScript. Features product browsing, search and filters, size selection, a cart saved in the browser, quantity controls, and a sample checkout confirmation.

The site theme uses the supplied palette: rose `#CB7087`, pink `#EDBECA`, blush `#FFD6DC`, and warm cream `#FFF1E4`.

Product detail supports optional MP4 and WebM videos. Put a clip in `assets/videos/`, then set that product's `video` property in `js/data/products.js`, for example: `video: "assets/videos/soft-knit.mp4"`. Leave it as `null` when the product has no clip; its product photo will be shown instead. Use a web-ready, compressed video file.

## Run locally

Open `index.html` directly in a browser, or run `python -m http.server 5500` from this folder and visit `http://localhost:5500`. There are no build steps, packages, or frameworks.

The cart is saved in this browser with `localStorage` when the browser allows it. Product photos and fonts load from external services. Checkout is a demo: it does not submit an order to a store or take a payment.

## Structure

```text
niva-store/
├── index.html
├── README.md
├── assets/videos/
│   └── README.md
├── css/
│   ├── base.css
│   ├── responsive.css
│   ├── components/ (navbar, product-card, cart)
│   └── pages/ (home, checkout)
└── js/
    ├── app.js
    ├── data/products.js
    ├── state/cart-store.js
    ├── services/currency.js
    ├── components/navbar.js
    ├── components/product-grid.js
    ├── components/cart-drawer.js
    ├── components/product-modal.js
    └── pages/checkout.js
```

Edit products in `js/data/products.js`; page and component styles each have their own CSS file.

### Video showcase
The homepage includes a responsive **Made to be seen** video section with four YouTube embeds. The first three display in widescreen 16:9 frames; the trucker-cap short displays in a portrait 9:16 frame. Edit the iframe embed URLs and captions in `index.html` to change the videos.
