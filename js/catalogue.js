import { formatMoney } from "./config.js";

const addedResetTimers = new WeakMap();

/**
 * Builds an inline SVG icon cleanly without relying on raw HTML strings.
 */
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
 * Updates the Add to Cart button visual confirmation state for ~1.6s (L4.T1).
 */
export function triggerAddButtonFeedback(button) {
  if (!button) return;
  const previousTimer = addedResetTimers.get(button);
  if (previousTimer) {
    window.clearTimeout(previousTimer);
  }

  button.classList.add("is-added");
  const labelSpan = button.querySelector(".product-card__add-label");
  if (labelSpan) {
    labelSpan.textContent = "Added";
  } else {
    button.textContent = "Added";
  }

  const plusIcon = button.querySelector("svg[data-icon='plus']");
  const checkIcon = button.querySelector("svg[data-icon='check']");
  if (plusIcon) plusIcon.hidden = true;
  if (checkIcon) checkIcon.hidden = false;

  const timer = window.setTimeout(() => {
    button.classList.remove("is-added");
    if (labelSpan) {
      labelSpan.textContent = "Add to cart";
    } else {
      button.textContent = "Add to cart";
    }
    if (plusIcon) plusIcon.hidden = false;
    if (checkIcon) checkIcon.hidden = true;
    addedResetTimers.delete(button);
  }, 1600);

  addedResetTimers.set(button, timer);
}

/**
 * Creates a single reusable product card DOM element (L3.T1-T4, L4.T1, L4.T4).
 */
export function createProductCard(product, options = {}) {
  const { isFeatured = false } = options;

  const card = document.createElement("article");
  card.className = isFeatured ? "product-card product-card--featured" : "product-card";
  card.dataset.productId = product.id;
  card.dataset.category = product.category;

  // 1. Consistent 4:5 Media Container
  const media = document.createElement("div");
  media.className = "product-card__media";

  const img = document.createElement("img");
  img.className = "product-card__img";
  img.src = `${product.image}-480w.webp`;
  img.srcset = `${product.image}-480w.webp 480w, ${product.image}-800w.webp 800w`;
  img.sizes = "(max-width: 640px) 92vw, (max-width: 1024px) 44vw, 29vw";
  img.width = 480;
  img.height = 600;
  img.loading = "lazy";
  img.alt = product.imageAlt;
  media.appendChild(img);

  if (product.badge) {
    const badge = document.createElement("span");
    badge.className = "product-card__badge";
    badge.textContent = product.badge;
    media.appendChild(badge);
  }
  card.appendChild(media);

  // 2. Category Label & Tabular Price Row (L3.T4)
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

  // 3. Product Name & Short Description Directly Below Name (L3.T3)
  const name = document.createElement("h3");
  name.className = "product-card__name";
  name.textContent = product.name;
  card.appendChild(name);

  const shortDesc = document.createElement("p");
  shortDesc.className = "product-card__short";
  shortDesc.textContent = product.short;
  card.appendChild(shortDesc);

  // 4. Card Actions: Add to Cart (L3.T2, L4.T1) + View Details Toggle (L4.T4)
  const actions = document.createElement("div");
  actions.className = "product-card__actions";

  const addBtn = document.createElement("button");
  addBtn.type = "button";
  addBtn.className = "product-card__add-btn";
  addBtn.dataset.action = "add-to-cart";
  addBtn.dataset.productId = product.id;

  const plusIcon = createActionIcon("plus");
  const checkIcon = createActionIcon("check");
  checkIcon.hidden = true;
  const addLabel = document.createElement("span");
  addLabel.className = "product-card__add-label";
  addLabel.textContent = "Add to cart";
  addBtn.append(plusIcon, checkIcon, addLabel);

  const detailsId = `details-${product.id}`;
  const detailsBtn = document.createElement("button");
  detailsBtn.type = "button";
  detailsBtn.className = "product-card__details-btn";
  detailsBtn.dataset.action = "toggle-details";
  detailsBtn.setAttribute("aria-expanded", "false");
  detailsBtn.setAttribute("aria-controls", detailsId);
  detailsBtn.textContent = "View details";

  actions.append(addBtn, detailsBtn);
  card.appendChild(actions);

  // 5. Expandable Additional Details Panel (L4.T4)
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
 * Toggles expandable product details with smooth height transition (L4.T4).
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
    // Allow layout frame so CSS grid-row transition animates smoothly from 0fr -> 1fr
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
 * Renders an array of products into the catalogue grid container.
 */
export function renderCatalogue(container, products) {
  if (!container) return;
  const fragment = document.createDocumentFragment();
  products.forEach((product, index) => {
    fragment.appendChild(createProductCard(product, { isFeatured: index === 0 }));
  });
  container.replaceChildren(fragment);
}
