# BRAND BRIEF — LINTEL (Fictional Editorial Commerce Demo)

> **Demo Disclaimer:** LINTEL is an entirely fictional e-commerce brand created for the Sysslan IT Solutions Web Development Internship project. All brand copy, product data, pricing, and contact details are clearly marked demonstration content. No real business registrations, addresses, certifications, awards, or customer testimonials are claimed.

---

## 1. Brand Concepts Explored

1. **LINTEL — Architectural Everyday Objects**
   - **Positioning:** Precision-machined consumer electronics, structured natural-fiber clothing, and solid-hardware carry accessories designed around architectural proportion and tactile material honesty.
   - **Rationale:** An architectural lintel spans weight and negative space alike, uniting engineered hardware, tailored garments, and everyday carry under one cohesive editorial aesthetic.

2. **VELD & REED — Slow Coastal Living**
   - **Positioning:** Sun-washed linen apparel, tactile desk vessels, and warm ambient electronics tailored for quiet domestic rituals.
   - **Rationale:** Celebrates organic surfaces and natural light, though its soft coastal framing makes precision electronics feel secondary rather than equal partners.

3. **CARTOUCHE — Monochrome Transit & Carry**
   - **Positioning:** High-contrast technical outerwear, modular anodized accessories, and compact travel audio built for constant urban transit.
   - **Rationale:** Projects sharp technical discipline, yet a rigid monochrome tone risks drifting toward cold streetwear clichés.

### Selected Concept & Justification

**Chosen Brand:** **LINTEL**

LINTEL avoids all resemblance to established retail or technology marks while instantly signaling craft, structural clarity, and quiet authority. Its architectural framing allows three distinct internship categories—Electronics, Clothing, and Accessories—to read as chapters of a single design philosophy rather than unrelated stock listings. Most importantly, LINTEL pairs warm ivory gallery restraint with deep ink contrast, delivering an editorial atmosphere that rewards close inspection of typography, materials, and details.

---

## 2. Brand Identity Specification

- **Wordmark Treatment:** `LINTEL` set in our editorial display serif (`Cormorant Garamond` or fallback classic serif) in tracked uppercase (`letter-spacing: 0.24em`, medium weight `500`), anchored by a hairline architectural rule or baseline mark where appropriate—no decorative icons inside the wordmark itself.
- **Tagline:** *Objects of proportion for studio, wardrobe, and transit.*
- **Brand Story (~90 words, clearly sample copy):**
  > *(Sample brand narrative)* LINTEL brings together a curated study of daily objects defined by honest materials and quiet geometry. Across anodized acoustic instruments, heavyweight organic textiles, and vegetable-tanned carry goods, every fictional piece in this demonstration collection favors longevity over seasonal ornament. Warm ivory surfaces, unhurried proportions, and tactile finishes frame each object without noise—letting contour, weight, and surface grain speak first. Built as a digital storefront study, LINTEL treats everyday utility as an exercise in calm architectural discipline.

- **Tone of Voice:** Measured, architectural, specific, and calm. Prefers concrete material facts (*"340 gsm Japanese organic cotton cavalry twill"*, *"bead-blasted 6061 aluminum"*) over promotional hype (*"revolutionary"*, *"must-have"*, *"unbeatable"*). Never yells, never uses exclamation marks in product copy, and communicates demo constraints transparently.

- **Three Design Principles (every decision is checked against these):**
  1. **Architectural Drama Over Safe Plainness:** Bold multi-chapter tonal shifts—deep chiaroscuro Obsidian (`#0e0d0b`), Gallery Ivory (`#f3ede2`), Deep Forest Slate (`#111e19`), Honed Stone (`#e6ddd0`), and Deep Burgundy (`#2a1014`) sparked by burnished copper (`#df8d5b`)—create unmistakable visual hierarchy from hero to footer.
  2. **Material Honesty:** Every surface, color token, and interaction reflects physical weight: 6061 anodized alloy, 340 gsm unbleached cavalry twill, and vegetable-tanned bridle hide paired with crisp tabular numerals.
  3. **Restrained Precision:** Accessible interactions (`tablist`, `inert` focus-trapped drawers, keyboard search/sort, inline validation) and `>= 44px` mobile hit targets ensure dramatic aesthetics never impede usability.

---

## 3. The Signature Moment

The site includes **one** signature interactive moment; all remaining motion stays subtle and unobtrusive:

- **Hero Architectural Curtain Reveal & Pointer Perspective Stage:**
  - **On load (< 1.2 s):** The hero editorial display image sits beneath an ink-toned reveal slab that glides upward via GPU-composited `transform` and `opacity`, while the product photograph settles smoothly from `scale(1.06)` to `scale(1)` as the display headline and primary CTA enter sequentially.
  - **On pointer move (desktop fine pointers only):** Moving the pointer across the hero frame applies a restrained 3D tilt (`perspective(1200px) rotateX(...) rotateY(...)`, capped at `±3.5deg`) paired with a gentle counter-translating edition plaque, returning to rest cleanly on pointer exit.
  - **Accessibility & Touch:** Disabled automatically on touch devices (`(hover: none)` / coarse pointer) and replaced with an instant static state or subtle crossfade under `prefers-reduced-motion: reduce`.

---

## 4. Anti-Template List (10 Things We Refuse to Do)

1. Four identical rounded cards stacked symmetrically beneath a centered hero heading and generic subtitle.
2. Floating pastel/neon gradient blobs or blurred mesh orbs behind text blocks.
3. Heavy glassmorphism (`backdrop-filter: blur()`) applied indiscriminately to every card, badge, and panel.
4. Black-and-gold luxury clichés, faux metallic gradients, or artificial marble textures.
5. Placeholder "Lorem ipsum" text, cliché buzzwords (*"Elevate your lifestyle"*), or fabricated awards and star ratings.
6. Fake 5-star customer reviews, invented testimonials, or made-up physical street addresses and company registration numbers.
7. Identical section layouts repeated down the page (e.g., centered title + 3-column grid after centered title + 3-column grid).
8. Scroll-jacking, continuous bouncing/floating animations, confetti explosions, or particle backgrounds.
9. Reused or mismatched stock images across different products, or broken external image hotlinks.
10. Overdesigned custom checkboxes/scrollbars or inaccessible `<div>`-based click targets instead of native semantic `<button>` and `<a>` elements.
