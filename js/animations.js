/**
 * LINTEL Motion & Scroll Choreography Engine
 * Combines IntersectionObserver reveal states (once-only), line/clip/stagger
 * coordination, numeric counters, pointer depth, and rAF scroll parallax.
 */

function revealElement(el) {
  if (el.hasAttribute("data-reveal")) {
    el.setAttribute("data-reveal", "visible");
  }
  if (el.hasAttribute("data-anim")) {
    el.setAttribute("data-anim-visible", "true");
  }
}

function animateCounter(el) {
  const target = Number(el.dataset.countTo);
  if (!Number.isFinite(target) || target <= 0) return;

  const start = performance.now();
  const duration = 680;

  function step(now) {
    const progress = Math.min(1, (now - start) / duration);
    const eased = 1 - Math.pow(1 - progress, 3);
    const val = Math.round(eased * target);
    el.textContent = String(val);
    if (progress < 1) {
      window.requestAnimationFrame(step);
    } else {
      el.textContent = String(target);
    }
  }

  el.textContent = "0";
  window.requestAnimationFrame(step);
}

/**
 * Applies cascading reveal attributes to newly rendered catalogue cards.
 */
export function staggerCardsInView(gridContainer) {
  if (!gridContainer) return;
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const cards = Array.from(gridContainer.children);

  cards.forEach((card, index) => {
    card.setAttribute("data-anim", "stagger");
    card.style.setProperty("--stagger-idx", String(Math.min(index, 5)));
    if (reducedMotion) {
      card.setAttribute("data-anim-visible", "true");
    }
  });

  if (reducedMotion || !("IntersectionObserver" in window)) {
    cards.forEach((card) => card.setAttribute("data-anim-visible", "true"));
    return;
  }

  const cardObserver = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.setAttribute("data-anim-visible", "true");
        obs.unobserve(entry.target);
      });
    },
    { threshold: 0.01 }
  );

  cards.forEach((card) => {
    const rect = card.getBoundingClientRect();
    if (rect.top <= (window.innerHeight || 900) * 0.96) {
      card.setAttribute("data-anim-visible", "true");
    } else {
      cardObserver.observe(card);
    }
  });
}

/**
 * Initializes page entrance lifecycle, scroll choreography, pointer depth, and parallax.
 */
export function initAnimations() {
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
  const root = document.documentElement;

  if (root.classList.contains("is-entering") && !reducedMotion) {
    window.setTimeout(() => {
      root.classList.remove("is-entering");
      root.classList.add("is-entered");
    }, 1050);
  }

  const animatedEls = Array.from(document.querySelectorAll("[data-reveal], [data-anim]"));
  const counterEls = Array.from(document.querySelectorAll("[data-count-to]"));

  if (!reducedMotion && "IntersectionObserver" in window) {
    const revealIfInOrAboveView = () => {
      const vh = window.innerHeight || 900;
      document.querySelectorAll("[data-reveal]:not([data-reveal='visible']), [data-anim]:not([data-anim-visible='true'])").forEach((el) => {
        const rect = el.getBoundingClientRect();
        if (rect.top <= vh * 0.96) {
          revealElement(el);
        }
      });
    };

    const revealObs = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          revealElement(entry.target);
          obs.unobserve(entry.target);
        });
      },
      { threshold: 0.01, rootMargin: "0px 0px -24px 0px" }
    );
    animatedEls.forEach((el) => revealObs.observe(el));

    // Also reveal any element passed during fast jumps or anchor navigation
    window.addEventListener("scroll", revealIfInOrAboveView, { passive: true });
    window.requestAnimationFrame(revealIfInOrAboveView);

    if (counterEls.length) {
      const countObs = new IntersectionObserver(
        (entries, obs) => {
          entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            animateCounter(entry.target);
            obs.unobserve(entry.target);
          });
        },
        { threshold: 0.1 }
      );
      counterEls.forEach((el) => countObs.observe(el));
    }
  } else {
    animatedEls.forEach(revealElement);
  }

  if (reducedMotion) return;

  // Desktop fine-pointer 3D perspective stage on Hero & Featured Card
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

  const catalogueGrid = document.getElementById("catalogue-grid");
  if (catalogueGrid && finePointer) {
    catalogueGrid.addEventListener("pointermove", (event) => {
      const featured = event.target.closest(".product-card--featured");
      if (!featured) return;
      const rect = featured.getBoundingClientRect();
      const x = (event.clientX - rect.left) / rect.width - 0.5;
      const y = (event.clientY - rect.top) / rect.height - 0.5;
      featured.style.transform = `perspective(900px) rotateX(${(-y * 3.2).toFixed(2)}deg) rotateY(${(x * 3.2).toFixed(2)}deg)`;
    });

    catalogueGrid.addEventListener("pointerout", (event) => {
      const featured = event.target.closest(".product-card--featured");
      if (featured && !featured.contains(event.relatedTarget)) {
        featured.style.transform = "";
      }
    });
  }

  // Unified rAF passive scroll parallax (Hero Backdrop + Campaign Pavilion & Watermark)
  const heroBackdropImg = document.querySelector(".hero__backdrop-img");
  const campaignSection = document.getElementById("campaign");
  const campaignImg = campaignSection?.querySelector(".campaign__img");
  const campaignWatermark = campaignSection?.querySelector(".campaign__watermark");

  if (heroBackdropImg || (campaignSection && campaignImg)) {
    let ticking = false;
    const updateScrollEffects = () => {
      ticking = false;
      const vh = window.innerHeight || 900;

      if (heroBackdropImg) {
        const heroShift = Math.min(54, Math.max(0, window.scrollY * 0.09));
        heroBackdropImg.style.setProperty("--hero-parallax", `${heroShift.toFixed(1)}px`);
      }

      if (campaignSection && campaignImg) {
        const rect = campaignSection.getBoundingClientRect();
        if (rect.bottom >= 0 && rect.top <= vh) {
          const progress = (vh - rect.top) / (vh + rect.height);
          const offsetY = (progress - 0.5) * 76;
          campaignImg.style.setProperty("--parallax-y", `${offsetY.toFixed(1)}px`);
          if (campaignWatermark) {
            const offsetX = (0.5 - progress) * 90;
            campaignWatermark.style.setProperty("--watermark-x", `${offsetX.toFixed(1)}px`);
          }
        }
      }
    };

    window.addEventListener(
      "scroll",
      () => {
        if (!ticking) {
          ticking = true;
          window.requestAnimationFrame(updateScrollEffects);
        }
      },
      { passive: true }
    );
    window.requestAnimationFrame(updateScrollEffects);
  }
}
