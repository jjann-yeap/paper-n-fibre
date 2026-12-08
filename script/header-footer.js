// path
const inItemsFolder = location.pathname.includes("/items/");
const cartIcon = inItemsFolder ? "../img/icons/cart.svg" : "img/icons/cart.svg";

// menu
const pages = inItemsFolder
  ? {
      Amigurumi:      "../category_amigurumi.html",
      Origami:        "../category_origami.html",
      "Needle-felt":  "../category_needle-felt.html",
      "Crepe flower": "../category_crepe-flower.html",
      Pepakura:       "../category_pepakura.html",
      "Papier-mâché": "../category_papier-mache.html",
    }
  : {
      Amigurumi:      "category_amigurumi.html",
      Origami:        "category_origami.html",
      "Needle-felt":  "category_needle-felt.html",
      "Crepe flower": "category_crepe-flower.html",
      Pepakura:       "category_pepakura.html",
      "Papier-mâché": "category_papier-mache.html",
    };

const header = 
  `<header class="site-header navbar d-flex flex-wrap align-items-center p-3 py-md-4 px-md-3 px-xxl-5">
    <div class="brand-cart-group w-100 w-xl-auto">
      <a class="logo w-auto py-3 px-2 px-sm-3" href="${inItemsFolder ? "../index.html" : "index.html"}">
        <b class="text-uppercase fs-6 d-sm-none">Paper &amp; Fibre</b>
        <b class="text-uppercase fs-4 d-none d-sm-block">Paper &amp; Fibre</b>
        <small class="text-uppercase d-none d-sm-block ">Handmade Memorabilia for All Occasions</small>
      </a>
      <div class="header-cart d-flex align-items-center small">
        <div class="cart-menu">
          <button class="cart-trigger px-0" type="button" aria-haspopup="true" aria-expanded="false">
            <img class="w-auto h-auto" src="${cartIcon}" alt="Cart Icon">
            <span class="cart-label">Cart</span> (<span data-cart-count></span>)
          </button>
          <div class="cart-popover w-100 p-3">
            <b class="cart-popover-title">Cart summary</b>
            <div data-cart-items></div>
            <div class="mini-cart-total py-3">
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
        <a href="#">Check Order Status</a>
        <a href="${inItemsFolder ? "../shipping-return-policy.html" : "shipping-return-policy.html"}">Shipping &amp; Returns</a>
        <a href="#">Track Your Package</a>
        <a href="#">Testimonial</a>
      </div>
      <div class="footer-col footer-other col-12 col-md col-lg-3 pt-4">
        <h3 class="fs-6 m-0 mb-2">OTHER</h3>
        <a href="#">Gift Cards</a>
        <a href="#">Custom Request</a>
        <a href="mailto:hello@paperandfibre.example">Contact Us</a>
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

// cart items and count
const CART_ITEMS_KEY = "paper-cart-items";
const getCart = () => {
  try {
    return JSON.parse(localStorage.getItem(CART_ITEMS_KEY) || "[]");
  } catch {
    return [];
  }
};
const getCount = () => Number(localStorage.getItem("paper-cart") || 0);
const resetCart = () => {
  localStorage.setItem("paper-cart", "0");
  localStorage.removeItem(CART_ITEMS_KEY);
  showCount();
  renderCart();
};

const formatPrice = (value) =>
  new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" }).format(value);

const showCount = () => {
  document.querySelectorAll("[data-cart-count]").forEach((x) =>
    (x.textContent = String(getCount())),
  );
};

const saveCart = (cart) => {
  localStorage.setItem(CART_ITEMS_KEY, JSON.stringify(cart));
  const count = cart.reduce((sum, item) => sum + item.quantity, 0);
  localStorage.setItem("paper-cart", String(count));
  showCount();
  renderCart();
};

const renderCart = () => {
  const cart = getCart();
  const isEmpty = cart.length === 0;

  document.querySelectorAll("[data-cart-items]").forEach((container) => {
    const isMiniCart = Boolean(container.closest(".cart-popover"));
    container.innerHTML = cart.length
      ? cart.map((item, index) => `
          <div class="${isMiniCart ? "mini-cart-item py-2" : "summary-item my-3"}">
            <img src="${item.image}" alt="${item.name}">
            <div class="cart-item-details">
              <span class="cart-item-name">${item.name}</span>
              <small>Qty ${item.quantity}</small>
              <button type="button" class="remove-item btn btn-link p-0" data-remove="${index}" aria-label="Remove ${item.name} from cart">Remove</button>
            </div>
            <${isMiniCart ? "strong" : "b"} class="${isMiniCart ? "mini-cart-price" : "summary-price"}">${formatPrice(item.price * item.quantity)}</${isMiniCart ? "strong" : "b"}>
          </div>`).join("")
      : '<div class="mini-cart-empty">Your cart is empty</div>';
  });

  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  document.querySelectorAll("[data-cart-total]").forEach((x) =>
    (x.textContent = formatPrice(total)),
  );
  document.querySelectorAll("[data-cart-subtotal]").forEach((x) =>
    (x.textContent = formatPrice(total)),
  );
  document.querySelectorAll("[data-checkout]").forEach((link) => {
    link.classList.toggle("disabled", isEmpty);
    link.setAttribute("aria-disabled", String(isEmpty));
  });
};
showCount();
renderCart();

// Reset the cart once so previously stored items do not appear.
if (!localStorage.getItem("paper-cart-reset-v1")) {
  resetCart();
  localStorage.setItem("paper-cart-reset-v1", "true");
}

document.querySelectorAll(".cart-trigger, .cart-menu > .cart").forEach((trigger) => {
  trigger.addEventListener("click", () => {
    const popover = trigger.parentElement.querySelector(".cart-popover");
    if (popover) popover.classList.toggle("open");
  });
});

document.addEventListener("click", (e) => {
  const checkoutLink = e.target.closest("[data-checkout]");
  if (checkoutLink && getCart().length === 0) {
    e.preventDefault();
  }
});

// Remove a product line from the cart.
document.addEventListener("click", (e) => {
  const removeButton = e.target.closest("[data-remove]");
  if (!removeButton) return;

  const cart = getCart();
  const index = Number(removeButton.dataset.remove);
  cart.splice(index, 1);
  saveCart(cart);
});

// detects clicks on [data-add] buttons, 
// reads the quantity and price
// updates the cart count in localStorage, 
// and briefly changes the button to “Added.”
document.addEventListener("click", (e) => {
  const b = e.target.closest("[data-add]");
  if (!b) return;
  const quantity = Number(b.closest(".card-actions")?.querySelector("select")?.value || 1);
  const product = b.closest(".card, .product-overview");
  if (!product) {
    console.error("Add-to-cart button is missing its product container.", b);
    return;
  }

  const title = product.querySelector(".product-name, .card-title h3, .card-title h5, .detail-head h1")
    || product.querySelector(".card-title > div:first-child");
  const name = title?.textContent.trim()
    && (title.matches(".card-title > div:first-child")
      ? title.childNodes[0]?.textContent.trim()
      : title.textContent.trim());
  const category = product.querySelector(".product-type, .card-title span, .detail-head small")
    ?.textContent.replace(/[\[\]]/g, "").trim() || "";
  const priceText = product.querySelector(".detail-price, .card-title > div:last-child, .card-title .price")
    ?.textContent || "";
  const priceMatch = priceText.match(/\$([\d,.]+)|([\d]+(?:\.[\d]+))/);
  const price = Number((priceMatch?.[1] || priceMatch?.[2] || "0").replace(",", ""));
  const image = product.querySelector("[data-main-image], img")?.getAttribute("src") || "";

  if (!name) {
    console.error("Unable to determine product name for add-to-cart button.", b);
    return;
  }

  const cart = getCart();
  const id = `${name}-${category}`;
  const existing = cart.find((item) => item.id === id);
  if (existing) existing.quantity += quantity;
  else cart.push({ id, name, category, price, quantity, image });
  saveCart(cart);

  b.textContent = "Added";
  setTimeout(() => (b.textContent = "Add to Cart"), 900);
});

// clicking an element with [data-thumb] replaces the main product image by copying the thumbnail’s src.
document.querySelectorAll("[data-thumb]").forEach((b) =>
  b.addEventListener("click", () => {
    document.querySelector("[data-main-image]").src =
      b.querySelector("img").src;
  }),
);

// checking [data-same-billing] reduces the billing section’s opacity to indicate it is disabled or hidden.
document.querySelector("[data-same-billing]")?.addEventListener("change", (e) => {
    document.querySelector("[data-billing]").style.opacity = e.target.checked
      ? ".45"
      : "1";
  });

// go to checkout
document.querySelector("form")?.addEventListener("submit", (e) => {
  e.preventDefault();
  if (getCart().length === 0) {
    alert("Your cart is empty. Add an item before checking out.");
    return;
  }
  alert("Thank you. Your order is ready for review.");
});
