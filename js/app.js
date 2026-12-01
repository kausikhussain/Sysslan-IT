import { PRODUCTS } from "./data/products.js";
import { renderCatalogue } from "./catalogue.js";

/**
 * Level 3 Entry Point:
 * Populates the product catalogue grid from structured product data.
 */
document.addEventListener("DOMContentLoaded", () => {
  const grid = document.getElementById("catalogue-grid");
  renderCatalogue(grid, PRODUCTS);
});
