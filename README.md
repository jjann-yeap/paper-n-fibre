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
├── category_amigurumi2.html
├── category_crepe-flower.html
├── category_needle-felt.html
├── category_origami.html
├── category_papier-mache.html
├── category_pepakura.html
├── checkout.html
├── index.html
├── shipping-return-policy.html
├── order-status.html
├── team.html
├── testimonials.html
├── tracking.html
├── items/
│   └── amigurumi-bear.html
│   └── amigurumi-cow.html
│   └── amigurumi-koala.html
│   └── amigurumi-rabbit.html
│   └── needle-felt-fox.html
│   └── papier-mache-corgi.html
│   └── pepakura-moose.html
├── css/
│   └── styles.css
├── script/
│   └── header-footer.js
│   └── product-detail.js
│   └── order.js
│   └── status.js
│   └── testimonials.js
│   └── tracking.js
├── img/
│   └── hero.avif
│   └── hero.jpg
│   └── hero.webp
│   └── amigurumi/
│   |   └── bear 
│   |   └── cow  
│   |   └── elephant
│   |   └── fox
│   |   └── giraffe
│   |   └── koala
│   |   └── lion
│   |   └── panda
│   |   └── penguin
│   |   └── rabbit
│   |   └── raccoon
│   |   └── turtle
│   └── crepe-flower/
│   |   └── dahlia
│   |   └── peony
│   |   └── ranunculus
│   └── needle-felt/
│   |   └── bunny
│   |   └── cat
│   |   └── fox
│   |   └── hedgehog
│   |   └── mouse
│   |   └── owl
│   |   └── penguin
│   |   └── pig
│   |   └── retriever
│   |   └── sheep
│   └── origami/
│   |   └── cat
│   |   └── dove
│   |   └── dragon
│   |   └── dragonfly
│   |   └── falcon
│   |   └── koifish
│   |   └── puppy
│   |   └── swallow
│   |   └── unicorn
│   └── papier-mache/
│   |   └── cat
│   |   └── corgi
│   |   └── fox
│   |   └── rabbit
│   |   └── robin
│   |   └── squirrel
│   └── pepakura/
│   └── icons/
│   |   └── cart.svg
│   └── payment/
│   |   └── amex.svg
│   |   └── mastercard.svg
│   |   └── paypal.svg
│   |   └── visa.svg
│   └── team/
│       └── team.jpg
│       └── member1.jpg
│       └── member2.jpg
│       └── member3.jpg
│       └── member4.jpg
└── favicon/
└── wireframe/
└── QA/
```

## Run locally

No build step or package installation is required. From the project root, start a local web server:

```bash
python3 -m http.server 8000
```

Then open [http://localhost:8000](http://localhost:8000). Internet access is needed to load Bootstrap and Google Fonts.

## Checkout note

Checkout is a front-end demonstration. It displays the cart summary and a client-side confirmation, but does not process payments or submit orders to a server.
