import { formatMoney } from "./config.js";

/**
 * Creates a single reusable product card DOM element (L3.T1-T4).
 * Uses safe DOM methods so text fields never execute untrusted HTML.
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

  // 4. Card Actions: UI-only Add to Cart Button (L3.T2)
  const actions = document.createElement("div");
  actions.className = "product-card__actions";

  const addBtn = document.createElement("button");
  addBtn.type = "button";
  addBtn.className = "product-card__add-btn";
  addBtn.dataset.action = "add-to-cart";
  addBtn.dataset.productId = product.id;
  addBtn.textContent = "Add to cart";

  actions.appendChild(addBtn);
  card.appendChild(actions);

  return card;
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
