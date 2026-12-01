import { STORE_CONFIG, formatMoney } from "./config.js";

const FOCUSABLE_SELECTOR =
  'a[href], button:not([disabled]), input:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';

/**
 * Returns visible focusable elements inside a container for keyboard trapping.
 */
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

/**
 * Sets up a clean focus trap, Escape close, scroll lock, and return focus handler.
 */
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
 * Initializes scroll-aware header, active section highlight, and mobile menu drawer.
 */
export function initNavigation() {
  const header = document.getElementById("site-header");
  const menuToggle = document.getElementById("menu-toggle");
  const mobileMenu = document.getElementById("mobile-menu");
  const menuClose = document.getElementById("menu-close");
  const navLinks = Array.from(document.querySelectorAll(".site-nav__link"));
  const sections = ["home", "about", "collections", "products", "contact"]
    .map((id) => document.getElementById(id))
    .filter(Boolean);

  function updateScrolled() {
    if (!header) return;
    header.classList.toggle("is-scrolled", window.scrollY > 36);
  }
  window.addEventListener("scroll", updateScrolled, { passive: true });
  window.requestAnimationFrame(updateScrolled);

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
 * Initializes Signature Moment pointer tilt on Hero + Featured card (desktop fine pointer only)
 * and restrained parallax on the dark Editorial Story section.
 */
export function initMotion() {
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;

  // Scroll-triggered quiet reveals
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
      { threshold: 0.12 }
    );
    revealEls.forEach((el) => revealObs.observe(el));
  } else {
    revealEls.forEach((el) => el.setAttribute("data-reveal", "visible"));
  }

  if (reducedMotion) return;

  // 1. Signature Moment: Hero stage restrained 3D pointer tilt (desktop fine pointers only)
  const heroStage = document.querySelector(".hero__stage");
  if (heroStage && finePointer) {
    heroStage.addEventListener("pointermove", (event) => {
      const rect = heroStage.getBoundingClientRect();
      const x = (event.clientX - rect.left) / rect.width - 0.5;
      const y = (event.clientY - rect.top) / rect.height - 0.5;
      heroStage.style.setProperty("--tilt-y", `${(x * 6).toFixed(2)}deg`);
      heroStage.style.setProperty("--tilt-x", `${(-y * 6).toFixed(2)}deg`);
      heroStage.style.setProperty("--plaque-x", `${(-x * 12).toFixed(1)}px`);
      heroStage.style.setProperty("--plaque-y", `${(-y * 10).toFixed(1)}px`);
    });

    heroStage.addEventListener("pointerleave", () => {
      heroStage.style.setProperty("--tilt-y", "0deg");
      heroStage.style.setProperty("--tilt-x", "0deg");
      heroStage.style.setProperty("--plaque-x", "0px");
      heroStage.style.setProperty("--plaque-y", "0px");
    });
  }

  // 2. Featured catalogue card pointer tilt only (delegated on catalogue grid)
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

  // 3. Restrained Editorial Story parallax (max +-40px travel)
  const storySection = document.getElementById("story");
  const storyImg = storySection?.querySelector(".story__img");
  if (storySection && storyImg) {
    let ticking = false;
    const updateParallax = () => {
      ticking = false;
      const rect = storySection.getBoundingClientRect();
      const vh = window.innerHeight || 900;
      if (rect.bottom < 0 || rect.top > vh) return;
      const progress = (vh - rect.top) / (vh + rect.height);
      const offset = (progress - 0.5) * 72; // within [-36px, +36px], safely under 40px limit
      storyImg.style.setProperty("--parallax-y", `${offset.toFixed(1)}px`);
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
 * Initializes Slide-Over Cart Drawer (focus trap, Esc, stepper, remove, empty state).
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
      img.width = 72;
      img.height = 90;
      img.alt = item.imageAlt;

      const info = document.createElement("div");

      const top = document.createElement("div");
      top.className = "cart-item__top";

      const title = document.createElement("h3");
      title.className = "cart-item__name";
      title.textContent = item.name;

      const lineTotal = document.createElement("span");
      lineTotal.className = "product-card__price tnum";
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
      decBtn.textContent = "−";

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
 * Initializes the clearly labeled Demo Dispatch Newsletter form.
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
