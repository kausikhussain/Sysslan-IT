import { PRODUCTS } from "./data/products.js";
import {
  renderCatalogue,
  toggleProductDetails,
  triggerAddButtonFeedback
} from "./catalogue.js";
import * as cart from "./cart.js";
import { initContactForm } from "./contact.js";
import {
  initCartDrawer,
  initDemoNewsletter,
  initMotion,
  initNavigation,
  initStoreConfigBinding
} from "./ui.js";

/**
 * Level 5 Main Application Entry Point
 */
document.addEventListener("DOMContentLoaded", () => {
  const grid = document.getElementById("catalogue-grid");
  const resultCountEl = document.getElementById("catalogue-count");
  const filterBar = document.getElementById("catalogue-filters");
  const collectionsGrid = document.getElementById("collections-mosaic");
  const signaturesContainer = document.getElementById("signatures-list");
  const cartCountEl = document.getElementById("cart-count");

  let activeCategory = "All";
  let previousCartCount = null;

  function applyCategoryFilter(category, { scroll = false } = {}) {
    activeCategory = category;
    const shown = renderCatalogue(grid, PRODUCTS, activeCategory);

    if (resultCountEl) {
      resultCountEl.textContent =
        activeCategory === "All"
          ? `Showing all ${shown.length} objects`
          : `Showing ${shown.length} objects in ${activeCategory}`;
    }

    if (filterBar) {
      filterBar.querySelectorAll("[data-filter]").forEach((chip) => {
        const isCurrent = chip.dataset.filter === activeCategory;
        chip.setAttribute("aria-pressed", String(isCurrent));
      });
    }

    if (scroll) {
      document.getElementById("products")?.scrollIntoView({ behavior: "smooth" });
    }
  }

  // Initial Catalogue Render
  applyCategoryFilter("All");

  // Category Filter Chips
  if (filterBar) {
    filterBar.addEventListener("click", (event) => {
      const chip = event.target.closest("[data-filter]");
      if (!chip) return;
      applyCategoryFilter(chip.dataset.filter || "All");
    });
  }

  // Editorial Collection Tiles Navigate & Filter Catalogue
  if (collectionsGrid) {
    collectionsGrid.addEventListener("click", (event) => {
      const tile = event.target.closest("[data-filter-category]");
      if (!tile) return;
      event.preventDefault();
      applyCategoryFilter(tile.dataset.filterCategory || "All", { scroll: true });
    });
  }

  // Footer Category Links Filter Catalogue
  document.getElementById("footer-categories")?.addEventListener("click", (event) => {
    const link = event.target.closest("[data-filter-category]");
    if (!link) return;
    event.preventDefault();
    applyCategoryFilter(link.dataset.filterCategory || "All", { scroll: true });
  });

  // Catalogue Delegated Actions (Add to Cart & View/Hide Details)
  if (grid) {
    grid.addEventListener("click", (event) => {
      const addBtn = event.target.closest("[data-action='add-to-cart']");
      if (addBtn) {
        const productId = addBtn.dataset.productId;
        if (productId) {
          cart.addItem(productId);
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

  // Signature Showcase Quick Add-to-Cart
  if (signaturesContainer) {
    signaturesContainer.addEventListener("click", (event) => {
      const addBtn = event.target.closest("[data-action='add-to-cart']");
      if (!addBtn) return;
      const productId = addBtn.dataset.productId;
      if (productId) {
        cart.addItem(productId);
        triggerAddButtonFeedback(addBtn);
      }
    });
  }

  // Cart Drawer + Live Header Badge
  const drawerCtrl = initCartDrawer({ cart });

  cart.subscribeCart((state) => {
    if (cartCountEl) {
      cartCountEl.textContent = String(state.count);
      if (previousCartCount !== null && state.count !== previousCartCount) {
        cartCountEl.classList.remove("is-bumped");
        void cartCountEl.offsetWidth;
        cartCountEl.classList.add("is-bumped");
        window.setTimeout(() => cartCountEl.classList.remove("is-bumped"), 280);
      }
      previousCartCount = state.count;
    }
    if (drawerCtrl) {
      drawerCtrl.renderDrawer(state);
    }
  });

  initStoreConfigBinding();
  initNavigation();
  initContactForm();
  initDemoNewsletter();
  initMotion();
});
