import { PRODUCTS } from "./data/products.js";
import {
  canTriggerAdd,
  renderArrivalsRail,
  renderCatalogue,
  triggerAddButtonFeedback
} from "./catalogue.js";
import * as cart from "./cart.js";
import { initContactForm } from "./contact.js";
import { initAnimations, staggerCardsInView } from "./animations.js";
import {
  initArrivalsRail,
  initCampaignMaterials,
  initCartDrawer,
  initCartToast,
  initDemoNewsletter,
  initHeroSwitcher,
  initNavigation,
  initProductModal,
  initSignatureTabs,
  initStoreConfigBinding
} from "./ui.js";

/**
 * Level 5 Main Application Entry Point
 */
document.addEventListener("DOMContentLoaded", () => {
  const grid = document.getElementById("catalogue-grid");
  const emptyStateEl = document.getElementById("catalogue-empty");
  const emptyResetBtn = document.getElementById("catalogue-empty-reset");
  const inlineResetBtn = document.getElementById("catalogue-reset-inline");
  const resultCountEl = document.getElementById("catalogue-count");
  const filterBar = document.getElementById("catalogue-filters");
  const searchInput = document.getElementById("catalogue-search");
  const searchClearBtn = document.getElementById("catalogue-search-clear");
  const sortSelect = document.getElementById("catalogue-sort");
  const collectionsGrid = document.getElementById("collections-mosaic");
  const arrivalsRail = document.getElementById("arrivals-rail");
  const signatureAddBtn = document.getElementById("signature-add-btn");
  const cartCountEl = document.getElementById("cart-count");

  const state = {
    category: "All",
    search: "",
    sort: "featured"
  };

  let previousCartCount = null;
  let modalCtrl = null;
  let toastCtrl = null;

  const drawerCtrl = initCartDrawer({
    cart,
    onDrawerOpen: () => toastCtrl?.hide()
  });

  toastCtrl = initCartToast({
    onOpenBag: (trigger) => {
      if (modalCtrl?.isOpen()) modalCtrl.close();
      drawerCtrl.openDrawer(trigger);
    }
  });

  function handleAddToBag(productId, buttonEl) {
    if (!productId || !canTriggerAdd(buttonEl)) return;
    const product = PRODUCTS.find((p) => p.id === productId);
    if (!product) return;

    cart.addItem(productId);
    triggerAddButtonFeedback(buttonEl);
    toastCtrl.show({
      product,
      count: cart.getTotalCount(),
      subtotal: cart.getSubtotal()
    });
  }

  modalCtrl = initProductModal({
    products: PRODUCTS,
    onAddToCart: (productId, addBtn) => handleAddToBag(productId, addBtn)
  });

  function syncCatalogue({ scroll = false } = {}) {
    const shown = renderCatalogue(grid, PRODUCTS, state);
    staggerCardsInView(grid);
    const hasFilterOrSearch =
      state.category !== "All" || state.search.trim() !== "" || state.sort !== "featured";

    if (emptyStateEl) emptyStateEl.hidden = shown.length > 0;
    if (grid) grid.hidden = shown.length === 0;
    if (inlineResetBtn) inlineResetBtn.hidden = !hasFilterOrSearch;
    if (searchClearBtn) searchClearBtn.hidden = state.search.length === 0;

    if (resultCountEl) {
      const catLabel = state.category === "All" ? "across all disciplines" : `in ${state.category}`;
      const queryNote = state.search.trim() ? ` matching "${state.search.trim()}"` : "";
      resultCountEl.textContent = `Showing ${shown.length} object${shown.length === 1 ? "" : "s"} ${catLabel}${queryNote}`;
    }

    if (filterBar) {
      filterBar.querySelectorAll("[data-filter]").forEach((chip) => {
        chip.setAttribute("aria-pressed", String(chip.dataset.filter === state.category));
      });
    }

    if (scroll) {
      document.getElementById("products")?.scrollIntoView({ behavior: "smooth" });
    }
  }

  function resetAllFilters() {
    state.category = "All";
    state.search = "";
    state.sort = "featured";
    if (searchInput) searchInput.value = "";
    if (sortSelect) sortSelect.value = "featured";
    syncCatalogue();
  }

  function applyCategoryFilter(category, { scroll = false } = {}) {
    state.category = category || "All";
    syncCatalogue({ scroll });
  }

  // Initial Renders
  renderArrivalsRail(arrivalsRail, PRODUCTS);
  syncCatalogue();

  // Filter Chips, Search, Sort & Reset Actions
  filterBar?.addEventListener("click", (event) => {
    const chip = event.target.closest("[data-filter]");
    if (!chip) return;
    applyCategoryFilter(chip.dataset.filter || "All");
  });

  searchInput?.addEventListener("input", () => {
    state.search = searchInput.value;
    syncCatalogue();
  });

  searchClearBtn?.addEventListener("click", () => {
    state.search = "";
    if (searchInput) {
      searchInput.value = "";
      searchInput.focus();
    }
    syncCatalogue();
  });

  sortSelect?.addEventListener("change", () => {
    state.sort = sortSelect.value || "featured";
    syncCatalogue();
  });

  inlineResetBtn?.addEventListener("click", resetAllFilters);
  emptyResetBtn?.addEventListener("click", resetAllFilters);

  // Editorial Collection Campaign Triptych
  collectionsGrid?.addEventListener("click", (event) => {
    const tile = event.target.closest("[data-filter-category]");
    if (!tile) return;
    applyCategoryFilter(tile.dataset.filterCategory || "All", { scroll: true });
  });

  // New Arrivals Horizontal Runway Delegated Add & Quick-View Inspect
  arrivalsRail?.addEventListener("click", (event) => {
    const addBtn = event.target.closest("[data-action='add-to-cart']");
    if (addBtn) {
      handleAddToBag(addBtn.dataset.productId, addBtn);
      return;
    }
    const inspectBtn = event.target.closest("[data-action='inspect-product']");
    if (inspectBtn) {
      modalCtrl.openProduct(inspectBtn.dataset.productId, inspectBtn);
    }
  });

  // Footer Category Links Filter Catalogue
  document.getElementById("footer-categories")?.addEventListener("click", (event) => {
    const link = event.target.closest("[data-filter-category]");
    if (!link) return;
    event.preventDefault();
    applyCategoryFilter(link.dataset.filterCategory || "All", { scroll: true });
  });

  // Catalogue Delegated Actions (Add to Cart & Quick-View Modal Details)
  grid?.addEventListener("click", (event) => {
    const addBtn = event.target.closest("[data-action='add-to-cart']");
    if (addBtn) {
      handleAddToBag(addBtn.dataset.productId, addBtn);
      return;
    }

    const detailsBtn = event.target.closest("[data-action='toggle-details']");
    if (detailsBtn) {
      modalCtrl.openProduct(detailsBtn.dataset.productId, detailsBtn);
    }
  });

  // Signature Collector's Stage Quick Add-to-Cart
  signatureAddBtn?.addEventListener("click", () => {
    handleAddToBag(signatureAddBtn.dataset.productId, signatureAddBtn);
  });

  // Live Cart Count Sync with Bag Drawer
  cart.subscribeCart((stateSnapshot) => {
    if (cartCountEl) {
      cartCountEl.textContent = String(stateSnapshot.count);
      if (previousCartCount !== null && stateSnapshot.count !== previousCartCount) {
        cartCountEl.classList.remove("is-bumped");
        void cartCountEl.offsetWidth;
        cartCountEl.classList.add("is-bumped");
        window.setTimeout(() => cartCountEl.classList.remove("is-bumped"), 280);
      }
      previousCartCount = stateSnapshot.count;
    }
    drawerCtrl.renderDrawer(stateSnapshot);
  });

  // Interactive Stage & Motion Initializers
  initStoreConfigBinding();
  initNavigation();
  initHeroSwitcher();
  initArrivalsRail();
  initSignatureTabs({
    products: PRODUCTS,
    onFilterCategory: applyCategoryFilter,
    onInspectProduct: (productId, trigger) => modalCtrl.openProduct(productId, trigger)
  });
  initCampaignMaterials();
  initContactForm();
  initDemoNewsletter();
  initAnimations();
});
