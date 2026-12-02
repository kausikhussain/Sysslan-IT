import { STORE_CONFIG, formatMoney } from "./config.js";

const FOCUSABLE_SELECTOR =
  'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';

const HERO_PLATES = [
  {
    src: "assets/images/col-electronics-dark-480w.webp",
    srcset: "assets/images/col-electronics-dark-480w.webp 480w, assets/images/col-electronics-dark-800w.webp 800w",
    alt: "Monolith Desk Speaker 01 milled dark aluminum prism with knurled solid brass top dial on black soapstone",
    kicker: "Plate 01 · Electronics",
    title: "Monolith Brass & Basalt Study"
  },
  {
    src: "assets/images/col-clothing-dark-480w.webp",
    srcset: "assets/images/col-clothing-dark-480w.webp 480w, assets/images/col-clothing-dark-800w.webp 800w",
    alt: "Dry-waxed olive trench coat layered over unbleached Japanese cavalry twill overshirt against dark textured plaster",
    kicker: "Plate 02 · Clothing",
    title: "Cavalry Twill & Dry Wax"
  },
  {
    src: "assets/images/hero-lintel-640w.webp",
    srcset: "assets/images/hero-lintel-640w.webp 640w, assets/images/hero-lintel-760w.webp 760w, assets/images/hero-lintel-1080w.webp 1080w",
    alt: "Aluminum desk speaker, folded unbleached cotton overshirt, and chestnut bridle folio on travertine plinths",
    kicker: "Plate 03 · Material Trio",
    title: "Travertine Editions Ensemble"
  }
];

const MATERIAL_STUDIES = {
  alloy: {
    title: "Bead-Blasted 6061 Aluminum",
    desc: "CNC-milled monocoque housings damp resonance without hollow plastic enclosures, paired with unlacquered knurled solid brass dials.",
    metrics: ["Finish: Ceramic Matte", "Gauge: 3.5 mm Wall"]
  },
  twill: {
    title: "340 gsm Japanese Cavalry Twill",
    desc: "Steep-twill unbleached organic cotton engineered for structural drape, triple-stitched seams, and zero synthetic filler.",
    metrics: ["Weight: 340 gsm", "Wash: Unbleached Raw"]
  },
  bridle: {
    title: "Vegetable-Tanned Bridle & 18 oz Duck",
    desc: "Pit-tanned full-grain hides hand-burnished with beeswax and joined by solid brass hardware across 38 L travel volumes.",
    metrics: ["Hardware: Unlacquered Brass", "Loom: 18 oz Cotton Duck"]
  }
};

const SIGNATURE_SPECS = {
  "el-01": [
    { label: "Enclosure", value: "6061 Anodized Alloy" },
    { label: "Output", value: "30W Class-D Driver" },
    { label: "Control", value: "Weighted Brass Dial" },
    { label: "Footprint", value: "184 x 112 x 98 mm" }
  ],
  "cl-01": [
    { label: "Textile", value: "340 gsm Cavalry Twill" },
    { label: "Closure", value: "Matte Corozo Nut" },
    { label: "Storage", value: "3 Utility + Field Pocket" },
    { label: "Construction", value: "Felled Interior Seams" }
  ],
  "ac-04": [
    { label: "Body Cloth", value: "18 oz Cotton Duck" },
    { label: "Straps", value: "Full-Grain Bridle Hide" },
    { label: "Capacity", value: "38 L Cabin Compliant" },
    { label: "Hardware", value: "Solid Sand-Cast Brass" }
  ]
};

function getFocusableElements(container) {
  return Array.from(container.querySelectorAll(FOCUSABLE_SELECTOR)).filter(
    (el) => !el.closest("[hidden], [inert]") && el.getClientRects().length > 0
  );
}

function setPageInert(isInert) {
  ["site-header", "main-content"].forEach((id) => {
    const el = document.getElementById(id);
    if (el) el.inert = isInert;
  });
  const footer = document.querySelector("footer.site-footer");
  if (footer) footer.inert = isInert;
}

function createModalController({ panel, backdrop, onOpen, onClose }) {
  let returnFocusEl = null;

  function handleKeyDown(event) {
    if (event.key === "Escape") {
      event.preventDefault();
      close();
      return;
    }
    if (event.key !== "Tab") return;

    const focusables = getFocusableElements(panel);
    if (!focusables.length) return;
    const first = focusables[0];
    const last = focusables[focusables.length - 1];

    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && (document.activeElement === last || !panel.contains(document.activeElement))) {
      event.preventDefault();
      first.focus();
    }
  }

  function open(triggerEl) {
    returnFocusEl = triggerEl || document.activeElement;
    panel.inert = false;
    panel.classList.add("is-open");
    panel.setAttribute("aria-hidden", "false");
    setPageInert(true);
    if (backdrop) {
      backdrop.classList.add("is-open");
      backdrop.setAttribute("aria-hidden", "false");
    }
    document.body.classList.add("is-locked");
    document.addEventListener("keydown", handleKeyDown);
    if (onOpen) onOpen();
    window.requestAnimationFrame(() => {
      const focusables = getFocusableElements(panel);
      if (focusables.length) focusables[0].focus();
    });
  }

  function close() {
    panel.classList.remove("is-open");
    panel.setAttribute("aria-hidden", "true");
    panel.inert = true;
    setPageInert(false);
    if (backdrop) {
      backdrop.classList.remove("is-open");
      backdrop.setAttribute("aria-hidden", "true");
    }
    document.body.classList.remove("is-locked");
    document.removeEventListener("keydown", handleKeyDown);
    if (onClose) onClose();
    if (returnFocusEl && typeof returnFocusEl.focus === "function") {
      returnFocusEl.focus();
    }
  }

  return { open, close };
}

/**
 * Populates store info and conditional social links from STORE_CONFIG.
 */
export function initStoreConfigBinding() {
  const emailEl = document.getElementById("footer-email");
  const locationEl = document.getElementById("footer-location");
  const contactEmailEl = document.getElementById("contact-display-email");
  const contactLocEl = document.getElementById("contact-display-location");
  const contactHoursEl = document.getElementById("contact-display-hours");
  const socialContainer = document.getElementById("footer-socials");

  if (emailEl) emailEl.textContent = STORE_CONFIG.contact.email;
  if (locationEl) locationEl.textContent = STORE_CONFIG.contact.location;
  if (contactEmailEl) contactEmailEl.textContent = STORE_CONFIG.contact.email;
  if (contactLocEl) contactLocEl.textContent = STORE_CONFIG.contact.location;
  if (contactHoursEl) contactHoursEl.textContent = STORE_CONFIG.contact.hours;

  if (socialContainer) {
    const validSocials = (STORE_CONFIG.socials || []).filter(
      (item) => item && typeof item.url === "string" && item.url.startsWith("https://")
    );
    if (!validSocials.length) {
      socialContainer.hidden = true;
    } else {
      const list = document.createElement("ul");
      list.className = "footer__list";
      validSocials.forEach((social) => {
        const li = document.createElement("li");
        const link = document.createElement("a");
        link.className = "footer__link";
        link.href = social.url;
        link.target = "_blank";
        link.rel = "noopener noreferrer";
        link.textContent = social.label;
        li.appendChild(link);
        list.appendChild(li);
      });
      socialContainer.replaceChildren(list);
      socialContainer.hidden = false;
    }
  }
}

/**
 * Initializes scroll-aware header, top scroll progress hairline, active chapter tracking, and mobile drawer.
 */
export function initNavigation() {
  const header = document.getElementById("site-header");
  const progressBar = document.getElementById("scroll-progress");
  const menuToggle = document.getElementById("menu-toggle");
  const mobileMenu = document.getElementById("mobile-menu");
  const menuClose = document.getElementById("menu-close");
  const navLinks = Array.from(document.querySelectorAll(".site-nav__link"));
  const sections = ["home", "about", "collections", "new-arrivals", "products", "contact"]
    .map((id) => document.getElementById(id))
    .filter(Boolean);

  function updateScrollState() {
    if (header) {
      header.classList.toggle("is-scrolled", window.scrollY > 40);
    }
    if (progressBar) {
      const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      const ratio = Math.min(1, Math.max(0, window.scrollY / maxScroll));
      progressBar.style.setProperty("--scroll-progress", ratio.toFixed(4));
    }
  }

  window.addEventListener("scroll", updateScrollState, { passive: true });
  window.requestAnimationFrame(updateScrollState);

  if ("IntersectionObserver" in window && sections.length && navLinks.length) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const activeId = entry.target.id;
          navLinks.forEach((link) => {
            const matches = link.getAttribute("href") === `#${activeId}`;
            link.classList.toggle("is-active", matches);
            if (matches) {
              link.setAttribute("aria-current", "location");
            } else {
              link.removeAttribute("aria-current");
            }
          });
        });
      },
      { rootMargin: "-35% 0px -55% 0px", threshold: 0.01 }
    );
    sections.forEach((sec) => observer.observe(sec));
  }

  if (menuToggle && mobileMenu) {
    const mobileCtrl = createModalController({
      panel: mobileMenu,
      onOpen: () => menuToggle.setAttribute("aria-expanded", "true"),
      onClose: () => menuToggle.setAttribute("aria-expanded", "false")
    });

    menuToggle.addEventListener("click", () => mobileCtrl.open(menuToggle));
    if (menuClose) menuClose.addEventListener("click", () => mobileCtrl.close());
    mobileMenu.addEventListener("click", (event) => {
      if (event.target.closest("a")) {
        mobileCtrl.close();
      }
    });
  }
}

/**
 * Interactive 3-Plate Campaign Switcher inside Hero Stage.
 */
export function initHeroSwitcher() {
  const switcher = document.getElementById("hero-plate-switcher");
  const img = document.getElementById("hero-plate-img");
  const kicker = document.getElementById("hero-plate-kicker");
  const title = document.getElementById("hero-plate-title");
  if (!switcher || !img || !kicker || !title) return;

  const buttons = Array.from(switcher.querySelectorAll("[data-plate]"));

  switcher.addEventListener("click", (event) => {
    const btn = event.target.closest("[data-plate]");
    if (!btn) return;
    const idx = Number(btn.dataset.plate);
    const plate = HERO_PLATES[idx];
    if (!plate) return;

    buttons.forEach((b) => b.setAttribute("aria-pressed", String(b === btn)));
    img.classList.add("is-switching");
    window.setTimeout(() => {
      img.src = plate.src;
      img.srcset = plate.srcset;
      img.alt = plate.alt;
      kicker.textContent = plate.kicker;
      title.textContent = plate.title;
      img.classList.remove("is-switching");
    }, 150);
  });
}

/**
 * Interactive New Arrivals Rail Prev / Next Stepper Buttons.
 */
export function initArrivalsRail() {
  const rail = document.getElementById("arrivals-rail");
  const prevBtn = document.getElementById("arrivals-prev");
  const nextBtn = document.getElementById("arrivals-next");
  if (!rail) return;

  const stepAmount = () => Math.max(280, Math.round(rail.clientWidth * 0.65));

  if (prevBtn) {
    prevBtn.addEventListener("click", () => {
      rail.scrollBy({ left: -stepAmount(), behavior: "smooth" });
    });
  }
  if (nextBtn) {
    nextBtn.addEventListener("click", () => {
      rail.scrollBy({ left: stepAmount(), behavior: "smooth" });
    });
  }
}

/**
 * Accessible Interactive Burgundy Signature Collector's Stage (Section D).
 */
export function initSignatureTabs({ products, onFilterCategory }) {
  const tablist = document.getElementById("signature-tabs");
  const panel = document.getElementById("signature-panel");
  const imgEl = document.getElementById("signature-img");
  const numEl = document.getElementById("signature-num");
  const kickerEl = document.getElementById("signature-kicker");
  const titleEl = document.getElementById("signature-title");
  const descEl = document.getElementById("signature-desc");
  const specsEl = document.getElementById("signature-specs");
  const priceEl = document.getElementById("signature-price");
  const addBtn = document.getElementById("signature-add-btn");
  const filterBtn = document.getElementById("signature-filter-btn");

  if (!tablist || !panel || !imgEl || !titleEl) return;

  const signatureIds = ["el-01", "cl-01", "ac-04"];
  const signatureProducts = signatureIds
    .map((id) => products.find((p) => p.id === id))
    .filter(Boolean);
  const tabs = Array.from(tablist.querySelectorAll("[role='tab']"));

  function activateIndex(index, { focusTab = false } = {}) {
    const product = signatureProducts[index];
    const activeTab = tabs[index];
    if (!product || !activeTab) return;

    tabs.forEach((tab, idx) => {
      const isSelected = idx === index;
      tab.setAttribute("aria-selected", String(isSelected));
      tab.setAttribute("tabindex", isSelected ? "0" : "-1");
    });

    panel.setAttribute("aria-labelledby", activeTab.id);
    if (focusTab) activeTab.focus();

    imgEl.src = `${product.image}-800w.webp`;
    imgEl.alt = product.imageAlt;
    if (numEl) numEl.textContent = `0${index + 1}`;
    if (kickerEl) kickerEl.textContent = `${product.category} \u00B7 ${product.badge || "Signature"}`;
    titleEl.textContent = product.name;
    if (descEl) descEl.textContent = product.short;
    if (priceEl) priceEl.textContent = formatMoney(product.price, product.currency);
    if (addBtn) addBtn.dataset.productId = product.id;
    if (filterBtn) filterBtn.dataset.filterCategory = product.category;

    if (specsEl && SIGNATURE_SPECS[product.id]) {
      const fragment = document.createDocumentFragment();
      SIGNATURE_SPECS[product.id].forEach((entry) => {
        const wrapper = document.createElement("div");
        const dt = document.createElement("dt");
        dt.textContent = entry.label;
        const dd = document.createElement("dd");
        dd.textContent = entry.value;
        wrapper.append(dt, dd);
        fragment.appendChild(wrapper);
      });
      specsEl.replaceChildren(fragment);
    }
  }

  tablist.addEventListener("click", (event) => {
    const tab = event.target.closest("[role='tab']");
    if (!tab) return;
    const index = Number(tab.dataset.signatureIndex);
    if (!Number.isNaN(index)) activateIndex(index);
  });

  tablist.addEventListener("keydown", (event) => {
    const currentIdx = tabs.findIndex((t) => t === document.activeElement);
    if (currentIdx === -1) return;
    if (event.key === "ArrowDown" || event.key === "ArrowRight") {
      event.preventDefault();
      activateIndex((currentIdx + 1) % tabs.length, { focusTab: true });
    } else if (event.key === "ArrowUp" || event.key === "ArrowLeft") {
      event.preventDefault();
      activateIndex((currentIdx - 1 + tabs.length) % tabs.length, { focusTab: true });
    }
  });

  if (filterBtn && onFilterCategory) {
    filterBtn.addEventListener("click", () => {
      onFilterCategory(filterBtn.dataset.filterCategory || "All", { scroll: true });
    });
  }
}

/**
 * Interactive Material Dossier Switcher inside Section E Brand Campaign.
 */
export function initCampaignMaterials() {
  const tabsWrap = document.getElementById("material-tabs");
  const titleEl = document.getElementById("material-title");
  const descEl = document.getElementById("material-desc");
  const metricsEl = document.getElementById("material-metrics");
  if (!tabsWrap || !titleEl || !descEl || !metricsEl) return;

  const buttons = Array.from(tabsWrap.querySelectorAll("[data-material]"));

  tabsWrap.addEventListener("click", (event) => {
    const btn = event.target.closest("[data-material]");
    if (!btn) return;
    const spec = MATERIAL_STUDIES[btn.dataset.material];
    if (!spec) return;

    buttons.forEach((b) => b.setAttribute("aria-pressed", String(b === btn)));
    titleEl.textContent = spec.title;
    descEl.textContent = spec.desc;

    const fragment = document.createDocumentFragment();
    spec.metrics.forEach((text) => {
      const span = document.createElement("span");
      span.textContent = text;
      fragment.appendChild(span);
    });
    metricsEl.replaceChildren(fragment);
  });
}

/**
 * Scroll reveals, 3D Hero Stage pointer tilt, Featured Card tilt, and Campaign Pavilion parallax.
 */
export function initMotion() {
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;

  const revealEls = Array.from(document.querySelectorAll("[data-reveal]"));
  if (!reducedMotion && "IntersectionObserver" in window && revealEls.length) {
    const revealObs = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.setAttribute("data-reveal", "visible");
          obs.unobserve(entry.target);
        });
      },
      { threshold: 0.1 }
    );
    revealEls.forEach((el) => revealObs.observe(el));
  } else {
    revealEls.forEach((el) => el.setAttribute("data-reveal", "visible"));
  }

  if (reducedMotion) return;

  // Hero stage 3D tilt (desktop fine pointer only)
  const heroStage = document.querySelector(".hero__stage");
  if (heroStage && finePointer) {
    heroStage.addEventListener("pointermove", (event) => {
      const rect = heroStage.getBoundingClientRect();
      const x = (event.clientX - rect.left) / rect.width - 0.5;
      const y = (event.clientY - rect.top) / rect.height - 0.5;
      heroStage.style.setProperty("--tilt-y", `${(x * 7).toFixed(2)}deg`);
      heroStage.style.setProperty("--tilt-x", `${(-y * 7).toFixed(2)}deg`);
      heroStage.style.setProperty("--plaque-x", `${(-x * 14).toFixed(1)}px`);
      heroStage.style.setProperty("--plaque-y", `${(-y * 12).toFixed(1)}px`);
    });

    heroStage.addEventListener("pointerleave", () => {
      heroStage.style.setProperty("--tilt-y", "0deg");
      heroStage.style.setProperty("--tilt-x", "0deg");
      heroStage.style.setProperty("--plaque-x", "0px");
      heroStage.style.setProperty("--plaque-y", "0px");
    });
  }

  // Featured catalogue card restrained pointer tilt
  const catalogueGrid = document.getElementById("catalogue-grid");
  if (catalogueGrid && finePointer) {
    catalogueGrid.addEventListener("pointermove", (event) => {
      const featured = event.target.closest(".product-card--featured");
      if (!featured) return;
      const rect = featured.getBoundingClientRect();
      const x = (event.clientX - rect.left) / rect.width - 0.5;
      const y = (event.clientY - rect.top) / rect.height - 0.5;
      featured.style.transform = `perspective(900px) rotateX(${(-y * 3.5).toFixed(2)}deg) rotateY(${(x * 3.5).toFixed(2)}deg)`;
    });

    catalogueGrid.addEventListener("pointerout", (event) => {
      const featured = event.target.closest(".product-card--featured");
      if (featured && !featured.contains(event.relatedTarget)) {
        featured.style.transform = "";
      }
    });
  }

  // Brand Campaign Pavilion parallax
  const campaignSection = document.getElementById("campaign");
  const campaignImg = campaignSection?.querySelector(".campaign__img");
  if (campaignSection && campaignImg) {
    let ticking = false;
    const updateParallax = () => {
      ticking = false;
      const rect = campaignSection.getBoundingClientRect();
      const vh = window.innerHeight || 900;
      if (rect.bottom < 0 || rect.top > vh) return;
      const progress = (vh - rect.top) / (vh + rect.height);
      const offset = (progress - 0.5) * 76;
      campaignImg.style.setProperty("--parallax-y", `${offset.toFixed(1)}px`);
    };

    window.addEventListener(
      "scroll",
      () => {
        if (!ticking) {
          ticking = true;
          window.requestAnimationFrame(updateParallax);
        }
      },
      { passive: true }
    );
    window.requestAnimationFrame(updateParallax);
  }
}

/**
 * Initializes Slide-Over Cart Drawer (focus trap, Esc, stepper, remove, clear, demo review).
 */
export function initCartDrawer({ cart }) {
  const drawer = document.getElementById("cart-drawer");
  const backdrop = document.getElementById("drawer-backdrop");
  const bagTrigger = document.getElementById("bag-trigger");
  const closeBtn = document.getElementById("cart-close");
  const listEl = document.getElementById("cart-list");
  const emptyEl = document.getElementById("cart-empty");
  const footEl = document.getElementById("cart-foot");
  const subtotalEl = document.getElementById("cart-subtotal");
  const reviewBtn = document.getElementById("cart-review-btn");
  const clearBtn = document.getElementById("cart-clear-btn");
  const reviewMsgEl = document.getElementById("cart-review-msg");
  const browseBtn = document.getElementById("cart-browse-btn");

  if (!drawer || !bagTrigger || !listEl || !emptyEl || !footEl) return;

  const ctrl = createModalController({
    panel: drawer,
    backdrop,
    onOpen: () => bagTrigger.setAttribute("aria-expanded", "true"),
    onClose: () => {
      bagTrigger.setAttribute("aria-expanded", "false");
      if (reviewMsgEl) reviewMsgEl.hidden = true;
    }
  });

  bagTrigger.addEventListener("click", () => ctrl.open(bagTrigger));
  if (closeBtn) closeBtn.addEventListener("click", () => ctrl.close());
  if (backdrop) backdrop.addEventListener("click", () => ctrl.close());
  if (browseBtn) {
    browseBtn.addEventListener("click", () => {
      ctrl.close();
      document.getElementById("products")?.scrollIntoView({ behavior: "smooth" });
    });
  }

  if (clearBtn) {
    clearBtn.addEventListener("click", () => cart.clearCart());
  }

  if (reviewBtn && reviewMsgEl) {
    reviewBtn.addEventListener("click", () => {
      const count = cart.getTotalCount();
      const total = formatMoney(cart.getSubtotal());
      reviewMsgEl.textContent = `Demo bag summary: ${count} item${count === 1 ? "" : "s"} totaling ${total}. No payment or checkout is processed on this frontend showcase.`;
      reviewMsgEl.hidden = false;
    });
  }

  listEl.addEventListener("click", (event) => {
    const btn = event.target.closest("[data-cart-action]");
    if (!btn) return;
    const action = btn.dataset.cartAction;
    const id = btn.dataset.productId;
    if (!id) return;

    if (action === "inc") cart.updateQty(id, 1);
    if (action === "dec") cart.updateQty(id, -1);
    if (action === "remove") cart.removeItem(id);
  });

  function renderDrawer({ items, count, subtotal }) {
    if (reviewMsgEl) reviewMsgEl.hidden = true;

    if (!items.length || count === 0) {
      listEl.replaceChildren();
      emptyEl.hidden = false;
      footEl.hidden = true;
      return;
    }

    emptyEl.hidden = true;
    footEl.hidden = false;
    if (subtotalEl) subtotalEl.textContent = formatMoney(subtotal);

    const fragment = document.createDocumentFragment();
    items.forEach((item) => {
      const li = document.createElement("li");
      li.className = "cart-item";

      const img = document.createElement("img");
      img.className = "cart-item__img";
      img.src = `${item.image}-480w.webp`;
      img.width = 76;
      img.height = 95;
      img.alt = item.imageAlt;

      const info = document.createElement("div");

      const top = document.createElement("div");
      top.className = "cart-item__top";

      const title = document.createElement("h3");
      title.className = "cart-item__name";
      title.textContent = item.name;

      const lineTotal = document.createElement("span");
      lineTotal.className = "product-card__price tnum";
      lineTotal.style.color = "var(--color-ivory)";
      lineTotal.textContent = formatMoney(item.lineTotal, item.currency);

      top.append(title, lineTotal);

      const unit = document.createElement("p");
      unit.className = "cart-item__unit tnum";
      unit.textContent = `${formatMoney(item.price, item.currency)} each`;

      const controls = document.createElement("div");
      controls.className = "cart-item__controls";

      const stepper = document.createElement("div");
      stepper.className = "qty-stepper";

      const decBtn = document.createElement("button");
      decBtn.type = "button";
      decBtn.className = "qty-stepper__btn";
      decBtn.dataset.cartAction = "dec";
      decBtn.dataset.productId = item.id;
      decBtn.setAttribute("aria-label", `Decrease quantity of ${item.name}`);
      decBtn.textContent = "\u2212";

      const qtyVal = document.createElement("span");
      qtyVal.className = "qty-stepper__val tnum";
      qtyVal.textContent = String(item.qty);

      const incBtn = document.createElement("button");
      incBtn.type = "button";
      incBtn.className = "qty-stepper__btn";
      incBtn.dataset.cartAction = "inc";
      incBtn.dataset.productId = item.id;
      incBtn.setAttribute("aria-label", `Increase quantity of ${item.name}`);
      incBtn.textContent = "+";

      stepper.append(decBtn, qtyVal, incBtn);

      const removeBtn = document.createElement("button");
      removeBtn.type = "button";
      removeBtn.className = "cart-item__remove";
      removeBtn.dataset.cartAction = "remove";
      removeBtn.dataset.productId = item.id;
      removeBtn.textContent = "Remove";

      controls.append(stepper, removeBtn);
      info.append(top, unit, controls);
      li.append(img, info);
      fragment.appendChild(li);
    });

    listEl.replaceChildren(fragment);
  }

  return { renderDrawer };
}

/**
 * Initializes Demo Dispatch Newsletter Validation (clearly non-submitting).
 */
export function initDemoNewsletter() {
  const form = document.getElementById("newsletter-form");
  const input = document.getElementById("newsletter-email");
  const errorEl = document.getElementById("newsletter-error");
  const statusEl = document.getElementById("newsletter-status");

  if (!form || !input || !errorEl || !statusEl) return;

  const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const val = input.value.trim();
    if (!val || !emailRe.test(val)) {
      errorEl.textContent = "Please enter a valid email address for this preview.";
      statusEl.textContent = "";
      input.setAttribute("aria-invalid", "true");
      input.focus();
      return;
    }
    errorEl.textContent = "";
    input.removeAttribute("aria-invalid");
    statusEl.textContent = `Demo preview verified (${val}). No subscription is stored or sent.`;
    form.reset();
  });
}
