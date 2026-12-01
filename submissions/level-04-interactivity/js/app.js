import { PRODUCTS } from "./data/products.js";
import {
  renderCatalogue,
  toggleProductDetails,
  triggerAddButtonFeedback
} from "./catalogue.js";
import { addItem, subscribeCart } from "./cart.js";
import { initContactForm } from "./contact.js";

/**
 * Level 4 Entry Point:
 * Wires catalogue rendering, delegated Add-to-Cart / Details handlers,
 * live bag count updates, and client-side contact form validation.
 */
document.addEventListener("DOMContentLoaded", () => {
  const grid = document.getElementById("catalogue-grid");
  const cartCountEl = document.getElementById("cart-count");
  let previousCount = null;

  renderCatalogue(grid, PRODUCTS);

  subscribeCart(({ count }) => {
    if (!cartCountEl) return;
    cartCountEl.textContent = String(count);
    if (previousCount !== null && count !== previousCount) {
      cartCountEl.classList.remove("is-bumped");
      void cartCountEl.offsetWidth;
      cartCountEl.classList.add("is-bumped");
      window.setTimeout(() => cartCountEl.classList.remove("is-bumped"), 280);
    }
    previousCount = count;
  });

  if (grid) {
    grid.addEventListener("click", (event) => {
      const addBtn = event.target.closest("[data-action='add-to-cart']");
      if (addBtn) {
        const productId = addBtn.dataset.productId;
        if (productId) {
          addItem(productId);
          triggerAddButtonFeedback(addBtn);
        }
        return;
      }

      const detailsBtn = event.target.closest("[data-action='toggle-details']");
      if (detailsBtn) {
        toggleProductDetails(detailsBtn);
      }
    });
  }

  initContactForm();
});
