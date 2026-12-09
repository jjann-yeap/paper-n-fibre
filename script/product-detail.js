// clicking an element with [data-thumb] replaces the main product image by copying the thumbnail’s src.
document.querySelectorAll("[data-thumb]").forEach((b) =>
  b.addEventListener("click", () => {
    document.querySelector("[data-main-image]").src =
      b.querySelector("img").src;
  }),
);