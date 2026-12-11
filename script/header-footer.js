// path
const inItemsFolder = location.pathname.includes("/items/");
const cartIcon = inItemsFolder ? "../img/icons/cart.svg" : "img/icons/cart.svg";

// menu
const pages = inItemsFolder
  ? {
      Amigurumi:      "../category_amigurumi.html",
      Origami:        "../category_origami.html",
      "Needle Felt":  "../category_needle-felt.html",
      "Crepe Flower": "../category_crepe-flower.html",
      Pepakura:       "../category_pepakura.html",
      "Papier-Mâché": "../category_papier-mache.html",
    }
  : {
      Amigurumi:      "category_amigurumi.html",
      Origami:        "category_origami.html",
      "Needle Felt":  "category_needle-felt.html",
      "Crepe Flower": "category_crepe-flower.html",
      Pepakura:       "category_pepakura.html",
      "Papier-Mâché": "category_papier-mache.html",
    };

const header = 
  `<header class="site-header d-flex flex-wrap align-items-center gap-2 p-3 py-md-4 px-md-3 px-xxl-5">
    <div class="header-container align-items-center justify-content-between gap-2 w-100 w-xl-auto">
      <a class="logo d-flex flex-column justify-content-center flex-grow-0 flex-shrink-0 rounded-4 text-nowrap w-auto py-3 px-2 px-sm-3"
         href="${inItemsFolder ? "../index.html" : "index.html"}">
        <b class="text-uppercase fs-6 d-sm-none">Paper &amp; Fibre</b>
        <b class="text-uppercase fs-4 d-none d-sm-block">Paper &amp; Fibre</b>
        <small class="text-uppercase d-none d-sm-block ">Handmade Memorabilia for All Occasions</small>
      </a>
      <div class="header-cart d-flex position-relative d-flex align-items-center justify-content-end gap-2 small">
        <div class="cart-menu">
          <button class="cart-trigger d-flex flex-shrink-0 align-items-center justify-content-start gap-1 border-0 bg-transparent text-nowrap px-0" type="button" aria-haspopup="true" aria-expanded="false">
            <img class="w-auto h-auto" src="${cartIcon}" alt="Cart Icon">
            <span class="cart-label">Cart</span> (<span data-cart-count></span>)
          </button>
          <div class="cart-popover position-absolute top-100 end-0 rounded-3 w-100 p-3">
            <b class="cart-popover-title d-block pb-2">Cart summary</b>
            <div data-cart-items></div>
            <div class="d-flex align-items-center justify-content-between py-3">
              <span>Total</span>
              <strong data-cart-total>$0.00</strong>
            </div>
            <a class="button w-100 py-2 px-4" href="${inItemsFolder ? "../checkout.html" : "checkout.html"}" data-checkout>Checkout</a>
          </div>
        </div>
        <a class="button checkout-button py-2 px-1 px-sm-2 px-xxl-4" href="${inItemsFolder ? "../checkout.html" : "checkout.html"}" data-checkout>Checkout</a>
      </div>
    </div>
    
    <!-- menu -->
    <nav class="main-nav navbar-nav">
      ${Object.entries(pages)
        .map(([n, u]) => `<a class="nav-link py-2 px-0" href="${u}">${n}</a>`)
        .join("")}
    </nav>

    <div class="mobile-menu dropdown w-100">
      <span>Our Collection</span>
      <button class="nav-toggle custom-hamburger navbar-toggler ms-2 p-0 border-0 bg-transparent" type="button" data-bs-toggle="dropdown" aria-expanded="false" aria-label="Open collection menu" aria-controls="collection-menu">
        <span class="navbar-toggler-icon" aria-hidden="true"></span>
      </button>
      <ul class="dropdown-menu dropdown-menu-end py-2 mt-2" id="collection-menu">
        ${Object.entries(pages)
          .map(([n, u]) => `<li><a class="dropdown-item py-2 px-3" href="${u}">${n}</a></li>`)
          .join("")}
      </ul>
    </div>
  </header>`;

const footer = `<footer class="site-footer py-5 px-3 px-md-5">
    <div class="row g-4 mt-0">
      <div class="footer-brand col-12 col-md-4 pt-4">
        <b class="fs-4">PAPER &amp; FIBRE</b>
        <span class="small">HANDMADE MEMORABILIA FOR ALL OCCASIONS</span>
        <small class="mt-auto d-none d-md-block">&copy; 2026 All rights reserved.</small>
      </div>
      <div class="footer-col footer-category col-6 col-md col-lg-3 pt-4">
        <h3 class="fs-6 m-0 mb-2">CATEGORY</h3>
        ${Object.entries(pages)
          .map(([n, u]) => `<a href="${u}">${n}</a>`)
          .join("")}
      </div>
      <div class="footer-col col-6 col-md col-lg-2 pt-4">
        <h3 class="fs-6 m-0 mb-2">LINK</h3>
        <a href="${inItemsFolder ? "../order-status.html" : "order-status.html"}">Check Order Status</a>
        <a href="${inItemsFolder ? "../shipping-return-policy.html" : "shipping-return-policy.html"}">Shipping &amp; Returns</a>
        <a href="${inItemsFolder ? "../tracking.html" : "tracking.html"}">Track Your Package</a>
        <a href="${inItemsFolder ? "../testimonials.html" : "testimonials.html"}">Testimonials</a>
      </div>
      <div class="footer-col footer-other col-12 col-md col-lg-3 pt-4">
        <h3 class="fs-6 m-0 mb-2">OTHER</h3>
        <a href="#">Gift Cards</a>
        <a href="#">Custom Request</a>
        <a href="mailto:hello@paperandfibre.com">Contact Us</a>
        <a href="#">Terms and Conditions</a>
      </div>
      <small class="footer-copyright d-md-none col-12 pt-3">&copy; 2026 All rights reserved.</small>
    </div>
  </footer>`;

// insert header and footer to webpage
document.querySelector("#site-header")?.insertAdjacentHTML("beforeend", header);
document.querySelector("#site-footer")?.insertAdjacentHTML("beforeend", footer);

if (!window.bootstrap?.Dropdown) {
  document.querySelectorAll(".custom-hamburger").forEach((button) => {
    button.addEventListener("click", () => {
      const dropdown = button.closest(".dropdown");
      const menu = dropdown?.querySelector(".dropdown-menu");
      if (!menu) return;

      const isOpen = menu.classList.toggle("show");
      dropdown.classList.toggle("show", isOpen);
      button.setAttribute("aria-expanded", String(isOpen));
    });
  });
}
