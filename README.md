# Paper & Fibre

A responsive, multi-page storefront showcasing handmade craft products.

## Features

- Homepage, collection pages, product details, shipping information, and checkout.
- Responsive layouts built with Bootstrap and custom CSS.
- Shared header and footer rendered with JavaScript.
- Quantity selection, add/remove cart actions, and cart totals.
- Cart contents saved in the browser's local storage.
- Product image thumbnails and a checkout order summary.

## Technologies

- HTML, CSS, and vanilla JavaScript
- Bootstrap 5.3.3, loaded from jsDelivr
- Google Fonts

## Project structure

```text
.
├── index.html
├── category_amigurumi.html
├── category_crepe-flower.html
├── category_needle-felt.html
├── category_origami.html
├── category_papier-mache.html
├── category_pepakura.html
├── checkout.html
├── contact.html
├── shipping-return-policy.html
├── items/
│   └── amigurumi-koala.html
├── css/
│   └── styles.css
├── script/
│   └── header-footer.js
│   └── product-detail.js
│   └── order.js
├── img/
└── favicon/
```

## Run locally

No build step or package installation is required. From the project root, start a local web server:

```bash
python3 -m http.server 8000
```

Then open [http://localhost:8000](http://localhost:8000). Internet access is needed to load Bootstrap and Google Fonts.

## Checkout note

Checkout is a front-end demonstration. It displays the cart summary and a client-side confirmation, but does not process payments or submit orders to a server.
