// cart items and count
const CART_ITEMS_KEY = "paper-cart-items";
const cartInItemsFolder = location.pathname.includes("/items/");

const getCart = () => {
  try {
    return JSON.parse(localStorage.getItem(CART_ITEMS_KEY) || "[]");
  } catch {
    return [];
  }
};

const getCartImageSrc = (image) => {
  if (!image) return "";
  if (/^(?:[a-z][a-z\d+.-]*:|\/\/)/i.test(image)) return image;

  const path = image
    .replace(/^(?:\.\.\/|\/)+/, "")
    .replace(/^img\/arumigami\//, "img/amigurumi/");
  return `${cartInItemsFolder ? "../" : ""}${path}`;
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
      ? cart
          .map((item, index) => {
            const variantText = [item.color, item.size].filter(Boolean).join(" / ");
            const subtitle = [item.category, variantText].filter(Boolean).join(" · ");

            return `
          <div class="d-grid align-items-center ${isMiniCart ? "mini-cart-item border-bottom column-gap-2 py-2" : "summary-item position-relative gap-2 my-3"}">
            <!-- Column 1: Thumbnail -->
            <img class="w-100 h-auto rounded object-fit-contain" src="${getCartImageSrc(item.image)}" alt="${item.name}">

            <!-- Column 2: 3-column sub-grid (Title/Category | Qty | Remove) -->
            <div class="cart-item-details d-grid align-items-center column-gap-2">
              <div class="d-flex flex-column min-w-0">
                <span class="cart-item-name d-block text-truncate">${item.name}</span>
                <span class="fs-7 text-capitalize">${subtitle}</span>
              </div>

              <small class="text-nowrap">Qty ${item.quantity}</small>
              <button type="button" class="remove-item fs-7 text-decoration-underline border-0 bg-transparent p-0" data-remove="${index}" aria-label="Remove ${item.name} from cart">Remove</button>
            </div>

            <!-- Column 3: Price -->
            <${isMiniCart ? "strong" : "b"} class="${isMiniCart ? "mini-cart-price" : "summary-price"} ms-auto align-self-center text-nowrap">${formatPrice(item.price * item.quantity)}</${isMiniCart ? "strong" : "b"}>
          </div>`;
          })
          .join("")
      : '<div class="mini-cart-empty py-3 text-center mb-0">Your cart is empty</div>';
  });

  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  document.querySelectorAll("[data-cart-total]").forEach((x) =>
    (x.textContent = formatPrice(total)),
  );
  document.querySelectorAll("[data-cart-subtotal]").forEach((x) =>
    (x.textContent = formatPrice(total)),
  );

  const selectedShipping = document.querySelector('input[name="ship"]:checked');
  const shipping = isEmpty ? 0 : Number(selectedShipping?.value || 0);
  document.querySelectorAll("[data-shipping-cost]").forEach((x) =>
    (x.textContent = formatPrice(shipping)),
  );
  document.querySelectorAll("[data-order-total]").forEach((x) =>
    (x.textContent = formatPrice(total + shipping)),
  );
  document.querySelectorAll("[data-checkout]").forEach((link) => {
    link.classList.toggle("disabled", isEmpty);
    link.setAttribute("aria-disabled", String(isEmpty));
  });
};

showCount();
renderCart();

document.querySelectorAll('input[name="ship"]').forEach((input) =>
  input.addEventListener("change", renderCart),
);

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

// Detects clicks on [data-add] buttons, reads the quantity, options, and price,
// updates the cart count in localStorage, and briefly changes the button to “Added.”
document.addEventListener("click", (e) => {
  const b = e.target.closest("[data-add]");
  if (!b) return;

  const quantity = Number(b.closest(".card-actions")?.querySelector("select")?.value || 1);
  const product = b.closest(".card, .product-detail");
  if (!product) {
    console.error("add-to-cart button is missing its product container.", b);
    return;
  }

  const title =
    product.querySelector(".product-name, .card-title h3, .card-title h5, .detail-head h1") ||
    product.querySelector(".card-title > div:first-child");
  const name =
    title?.textContent.trim() &&
    (title.matches(".card-title > div:first-child")
      ? title.childNodes[0]?.textContent.trim()
      : title.textContent.trim());
  const category =
    product
      .querySelector(".product-type, .card-title span, .detail-head small")
      ?.textContent.replace(/[\[\]]/g, "")
      .trim() || "";
  const priceText =
    product.querySelector(".price-value, .detail-price, .card-title > div:last-child, .card-title .price")
      ?.textContent || "";
  const priceMatch = priceText.match(/\$([\d,.]+)|([\d]+(?:\.[\d]+))/);
  const price = Number((priceMatch?.[1] || priceMatch?.[2] || "0").replace(",", ""));
  const image = product.querySelector("[data-main-image], img")?.getAttribute("src") || "";

  // Read selected color & size from active buttons
  const color = product.querySelector('[data-group="color"] .active')?.dataset.value || "";
  const size = product.querySelector('[data-group="size"] .active')?.dataset.value || "";

  if (!name) {
    console.error("Unable to determine product name for add-to-cart button.", b);
    return;
  }

  const cart = getCart();
  const id = `${name}-${category}-${color}-${size}`;
  const existing = cart.find((item) => item.id === id);
  if (existing) existing.quantity += quantity;
  else cart.push({ id, name, category, color, size, price, quantity, image });
  saveCart(cart);

  b.textContent = "Added";
  setTimeout(() => (b.textContent = "Add to Cart"), 900);
});

// Checking [data-same-billing] reduces the billing section’s opacity to indicate it is disabled or hidden.
document.querySelector("[data-same-billing]")?.addEventListener("change", (e) => {
  const billingSection = document.querySelector("[data-billing]");
  if (billingSection) {
    billingSection.style.opacity = e.target.checked ? ".45" : "1";
  }
});

// Color & Size variant price calculator
const optionPrices = {
  gray: 0,
  brown: 2,
  cream: 10,
  small: 0,
  medium: 5,
  large: 10,
};

document.querySelectorAll(".card, .product-detail").forEach((product) => {
  const priceEl = product.querySelector(".price-value") || product.querySelector(".detail-price");
  const basePrice = parseFloat(priceEl?.textContent.replace(/[^0-9.]/g, "")) || 0;

  const updateProductPrice = () => {
    if (!priceEl) return;

    let extra = 0;
    product.querySelectorAll("[data-group] .active").forEach((activeBtn) => {
      extra += optionPrices[activeBtn.dataset.value] ?? 0;
    });

    priceEl.textContent = formatPrice(basePrice + extra);
  };

  product.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-group] button");
    if (!btn) return;

    const group = btn.closest("[data-group]");
    group.querySelectorAll("button").forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");

    updateProductPrice();
  });

  // Sync initial price with default active options
  updateProductPrice();
});
