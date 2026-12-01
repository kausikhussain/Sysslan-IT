# Implementation Notes (Developer Study Log)

This document explains the architectural, design, and engineering choices made across all five progressive levels of the **LINTEL** internship storefront so every line of code can be walked through clearly in a technical review.

---

## Level 1 — Semantic HTML Structure

- **Why semantic landmarks first:** Rather than wrapping sections in generic `<div>` tags, Level 1 establishes a clean document outline using `<header>`, `<nav>`, `<main>`, `<section>` with `aria-labelledby`, `<article>`, and `<footer>`, plus a `<a href="#main-content">` skip link.
- **Explicit image geometry:** The Level 1 sample product (`Monolith Desk Speaker 01`) specifies `width="480"` and `height="600"` plus `srcset`/`sizes` from day one so the browser reserves exact 4:5 image space before CSS or JavaScript is introduced, eliminating Cumulative Layout Shift (CLS).
- **Minimal baseline:** Only a compact readable baseline `<style>` block sits in `<head>` at Level 1 so the document demonstrates pure HTML structure and anchor navigation (`#home`, `#products`, `#contact`) without visual frameworks.
