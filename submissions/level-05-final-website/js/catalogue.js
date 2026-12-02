import { formatMoney } from "./config.js";

const addedResetTimers = new WeakMap();
const clickCooldowns = new WeakMap();

function setHidden(el, isHidden) {
  if (!el) return;
  if (isHidden) {
    el.setAttribute("hidden", "");
  } else {
    el.removeAttribute("hidden");
  }
}

function createActionIcon(kind) {
  const svgNS = "http://www.w3.org/2000/svg";
  const svg = document.createElementNS(svgNS, "svg");
  svg.setAttribute("width", "14");
  svg.setAttribute("height", "14");
  svg.setAttribute("viewBox", "0 0 16 16");
  svg.setAttribute("fill", "none");
  svg.setAttribute("aria-hidden", "true");
  svg.dataset.icon = kind;

  const path = document.createElementNS(svgNS, "path");
  path.setAttribute(
    "d",
    kind === "check" ? "M3.2 8.4L6.4 11.6L12.8 4.8" : "M8 3.2V12.8M3.2 8H12.8"
  );
  path.setAttribute("stroke", "currentColor");
  path.setAttribute("stroke-width", "1.65");
  path.setAttribute("stroke-linecap", "round");
  path.setAttribute("stroke-linejoin", "round");
  svg.appendChild(path);
  return svg;
}

/**
 * Guards against unintended <150ms accidental double-tap jitter while allowing deliberate repeat adds.
 */
export function canTriggerAdd(button) {
  if (!button) return false;
  const now = performance.now();
  const prev = clickCooldowns.get(button) || 0;
  if (now - prev < 150) return false;
  clickCooldowns.set(button, now);
  return true;
}

/**
 * Filters and sorts product objects without mutating the source array.
 */
export function queryCatalogue(products, { category = "All", search = "", sort = "featured" } = {}) {
  const term = String(search || "").trim().toLowerCase();

  const filtered = products.filter((item) => {
    const matchesCategory = category === "All" || item.category === category;
    if (!matchesCategory) return false;
    if (!term) return true;

    const haystack = [
      item.name,
      item.category,
      item.short,
      item.materialTag || "",
      ...(item.details || [])
    ]
      .join(" ")
      .toLowerCase();
    return haystack.includes(term);
  });

  if (sort === "price-asc") {
    return [...filtered].sort((a, b) => a.price - b.price);
  }
  if (sort === "price-desc") {
    return [...filtered].sort((a, b) => b.price - a.price);
  }
  if (sort === "name-asc") {
    return [...filtered].sort((a, b) => a.name.localeCompare(b.name));
  }
  return filtered;
}

/**
 * Updates the Add to Cart button visual confirmation state for ~1.6s (L4.T1).
 */
export function triggerAddButtonFeedback(button) {
  if (!button) return;
  const previousTimer = addedResetTimers.get(button);
  if (previousTimer) {
    window.clearTimeout(previousTimer);
  }

  button.classList.add("is-added");
  const checkIcon = button.querySelector("svg[data-icon='check']");
  const plusIcon = button.querySelector("svg[data-icon='plus']");
  const labelSpan = button.querySelector(".product-card__add-label");
  if (labelSpan) {
    labelSpan.textContent = checkIcon ? "Added" : "Added \u2713";
  } else {
    button.textContent = "Added \u2713";
  }

  setHidden(plusIcon, true);
  setHidden(checkIcon, false);

  const timer = window.setTimeout(() => {
    button.classList.remove("is-added");
    if (labelSpan) {
      labelSpan.textContent = "Add to cart";
    } else {
      button.textContent = "Add to cart";
    }
    setHidden(button.querySelector("svg[data-icon='plus']"), false);
    setHidden(button.querySelector("svg[data-icon='check']"), true);
    addedResetTimers.delete(button);
  }, 1600);

  addedResetTimers.set(button, timer);
}

/**
 * Creates a single reusable product card DOM element (L3.T1-T4, L4.T1, L4.T4).
 */
export function createProductCard(product, options = {}) {
  const { isFeatured = false } = options;
  const classes = ["product-card"];
  if (isFeatured) classes.push("product-card--featured");
  if (product.badge === "Signature") classes.push("product-card--signature");

  const card = document.createElement("article");
  card.className = classes.join(" ");
  card.dataset.productId = product.id;
  card.dataset.category = product.category;

  const media = document.createElement("div");
  media.className = "product-card__media";

  const img = document.createElement("img");
  img.className = "product-card__img product-card__img--primary";
  img.src = `${product.image}-480w.webp`;
  img.srcset = `${product.image}-480w.webp 480w, ${product.image}-800w.webp 800w`;
  img.sizes = "(max-width: 720px) 92vw, (max-width: 1120px) 44vw, 29vw";
  img.width = 480;
  img.height = 600;
  img.loading = "lazy";
  img.alt = product.imageAlt;
  media.appendChild(img);

  if (product.altImage) {
    const altImg = document.createElement("img");
    altImg.className = "product-card__img product-card__img--alt";
    altImg.src = `${product.altImage}-480w.webp`;
    altImg.srcset = `${product.altImage}-480w.webp 480w, ${product.altImage}-800w.webp 800w`;
    altImg.sizes = "(max-width: 720px) 92vw, (max-width: 1120px) 44vw, 29vw";
    altImg.width = 480;
    altImg.height = 600;
    altImg.loading = "lazy";
    altImg.alt = "";
    altImg.setAttribute("aria-hidden", "true");
    media.appendChild(altImg);
  }

  if (product.badge) {
    const badge = document.createElement("span");
    badge.className = "product-card__badge";
    badge.textContent = product.badge;
    media.appendChild(badge);
  }

  if (product.indexNum) {
    const idx = document.createElement("span");
    idx.className = "product-card__num tnum";
    idx.textContent = product.indexNum;
    media.appendChild(idx);
  }

  if (product.materialTag) {
    const peek = document.createElement("span");
    peek.className = "product-card__spec-peek";
    peek.textContent = product.materialTag;
    media.appendChild(peek);
  }

  card.appendChild(media);

  const meta = document.createElement("div");
  meta.className = "product-card__meta";

  const category = document.createElement("span");
  category.className = "product-card__category";
  category.textContent = product.category;

  const price = document.createElement("span");
  price.className = "product-card__price tnum";
  price.textContent = formatMoney(product.price, product.currency);

  meta.append(category, price);
  card.appendChild(meta);

  const name = document.createElement("h3");
  name.className = "product-card__name";
  name.textContent = product.name;
  card.appendChild(name);

  const shortDesc = document.createElement("p");
  shortDesc.className = "product-card__short";
  shortDesc.textContent = product.short;
  card.appendChild(shortDesc);

  const actions = document.createElement("div");
  actions.className = "product-card__actions";

  const addBtn = document.createElement("button");
  addBtn.type = "button";
  addBtn.className = "product-card__add-btn";
  addBtn.dataset.action = "add-to-cart";
  addBtn.dataset.productId = product.id;

  const plusIcon = createActionIcon("plus");
  const checkIcon = createActionIcon("check");
  setHidden(checkIcon, true);
  const addLabel = document.createElement("span");
  addLabel.className = "product-card__add-label";
  addLabel.textContent = "Add to cart";
  addBtn.append(plusIcon, checkIcon, addLabel);

  const detailsId = `details-${product.id}`;
  const detailsBtn = document.createElement("button");
  detailsBtn.type = "button";
  detailsBtn.className = "product-card__details-btn";
  detailsBtn.dataset.action = "toggle-details";
  detailsBtn.dataset.productId = product.id;
  detailsBtn.setAttribute("aria-expanded", "false");
  detailsBtn.setAttribute("aria-controls", detailsId);
  detailsBtn.textContent = "View details";

  actions.append(addBtn, detailsBtn);
  card.appendChild(actions);

  const panel = document.createElement("div");
  panel.className = "product-card__details-panel";
  panel.id = detailsId;
  panel.hidden = true;

  const inner = document.createElement("div");
  inner.className = "product-card__details-inner";

  const list = document.createElement("ul");
  list.className = "product-card__details-list";
  product.details.forEach((line) => {
    const li = document.createElement("li");
    li.textContent = line;
    list.appendChild(li);
  });

  inner.appendChild(list);
  panel.appendChild(inner);
  card.appendChild(panel);

  return card;
}

/**
 * Toggles inline expandable product details (used by Level 4 snapshot and fallback).
 */
export function toggleProductDetails(button) {
  const targetId = button.getAttribute("aria-controls");
  if (!targetId) return;
  const panel = document.getElementById(targetId);
  if (!panel) return;

  const isExpanded = button.getAttribute("aria-expanded") === "true";
  const nextExpanded = !isExpanded;

  button.setAttribute("aria-expanded", String(nextExpanded));
  button.textContent = nextExpanded ? "Hide details" : "View details";

  if (nextExpanded) {
    panel.hidden = false;
    window.requestAnimationFrame(() => {
      panel.classList.add("is-open");
    });
  } else {
    panel.classList.remove("is-open");
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) {
      panel.hidden = true;
    } else {
      window.setTimeout(() => {
        if (!panel.classList.contains("is-open")) {
          panel.hidden = true;
        }
      }, 390);
    }
  }
}

/**
 * Creates tall 3:4 Dark Lookbook Poster Card for Section C New Arrivals Runway.
 */
export function createArrivalCard(product) {
  const card = document.createElement("article");
  card.className = "arrival-card";
  card.dataset.productId = product.id;

  const media = document.createElement("div");
  media.className = "arrival-card__media";

  const img = document.createElement("img");
  img.className = "arrival-card__img";
  img.src = `${product.image}-480w.webp`;
  img.srcset = `${product.image}-480w.webp 480w, ${product.image}-800w.webp 800w`;
  img.sizes = "(max-width: 720px) 80vw, 310px";
  img.width = 480;
  img.height = 600;
  img.loading = "lazy";
  img.alt = product.imageAlt;

  const badge = document.createElement("span");
  badge.className = "arrival-card__index tnum";
  badge.textContent = product.badge || `Drop ${product.indexNum || ""}`;
  media.append(img, badge);

  const body = document.createElement("div");
  body.className = "arrival-card__body";

  const meta = document.createElement("div");
  meta.className = "arrival-card__meta";

  const cat = document.createElement("span");
  cat.textContent = product.category;

  const price = document.createElement("span");
  price.className = "arrival-card__price tnum";
  price.textContent = formatMoney(product.price, product.currency);
  meta.append(cat, price);

  const name = document.createElement("h3");
  name.className = "arrival-card__name";
  name.textContent = product.name;

  const actions = document.createElement("div");
  actions.className = "arrival-card__actions";

  const addBtn = document.createElement("button");
  addBtn.type = "button";
  addBtn.className = "btn btn--copper btn--sm";
  addBtn.dataset.action = "add-to-cart";
  addBtn.dataset.productId = product.id;

  const addLabel = document.createElement("span");
  addLabel.className = "product-card__add-label";
  addLabel.textContent = "Add to cart";
  addBtn.appendChild(addLabel);

  const inspectBtn = document.createElement("button");
  inspectBtn.type = "button";
  inspectBtn.className = "btn btn--ghost-light btn--sm";
  inspectBtn.dataset.action = "inspect-product";
  inspectBtn.dataset.productId = product.id;
  inspectBtn.setAttribute("aria-expanded", "false");
  inspectBtn.setAttribute("aria-controls", "product-modal");
  inspectBtn.textContent = "Details";

  actions.append(addBtn, inspectBtn);
  body.append(meta, name, actions);
  card.append(media, body);
  return card;
}

/**
 * Renders standout New Arrival lookbook posters into Section C rail.
 */
export function renderArrivalsRail(container, products) {
  if (!container) return [];
  const arrivals = products.filter((item) => item.arrival);
  const fragment = document.createDocumentFragment();
  arrivals.forEach((item) => fragment.appendChild(createArrivalCard(item)));
  container.replaceChildren(fragment);
  return arrivals;
}

/**
 * Renders filtered & sorted products into the catalogue grid.
 */
export function renderCatalogue(container, products, categoryOrOptions = "All") {
  if (!container) return [];
  const opts =
    typeof categoryOrOptions === "string"
      ? { category: categoryOrOptions }
      : categoryOrOptions || {};

  const filtered = queryCatalogue(products, opts);
  const fragment = document.createDocumentFragment();
  filtered.forEach((product) => {
    fragment.appendChild(
      createProductCard(product, { isFeatured: product.badge === "Signature" && product.id === "el-01" })
    );
  });
  container.replaceChildren(fragment);
  return filtered;
}
