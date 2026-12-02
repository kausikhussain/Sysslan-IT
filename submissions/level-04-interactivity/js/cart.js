import { PRODUCTS } from "./data/products.js";

const STORAGE_KEY = "lintel_demo_cart_v1";
const listeners = new Set();

function loadInitialCart() {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    const validIds = new Set(PRODUCTS.map((p) => p.id));
    return parsed.filter(
      (entry) =>
        entry &&
        typeof entry.id === "string" &&
        validIds.has(entry.id) &&
        Number.isInteger(entry.qty) &&
        entry.qty > 0
    );
  } catch {
    return [];
  }
}

let cartItems = loadInitialCart();

function persistCart() {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(cartItems));
  } catch {
    // Storage disabled or full: keep in-memory state safely.
  }
}

function notify() {
  const snapshot = getDetailedItems();
  const count = getTotalCount();
  const subtotal = getSubtotal();
  listeners.forEach((fn) => fn({ items: snapshot, count, subtotal }));
}

export function getItems() {
  return cartItems.map((item) => ({ ...item }));
}

export function getDetailedItems() {
  return cartItems
    .map((entry) => {
      const product = PRODUCTS.find((p) => p.id === entry.id);
      if (!product) return null;
      return {
        ...product,
        qty: entry.qty,
        lineTotal: product.price * entry.qty
      };
    })
    .filter(Boolean);
}

export function getTotalCount() {
  return cartItems.reduce((sum, item) => sum + item.qty, 0);
}

export function getSubtotal() {
  return getDetailedItems().reduce((sum, item) => sum + item.lineTotal, 0);
}

export function addItem(productId) {
  const exists = PRODUCTS.some((p) => p.id === productId);
  if (!exists) return;
  const existing = cartItems.find((item) => item.id === productId);
  if (existing) {
    existing.qty += 1;
  } else {
    cartItems.push({ id: productId, qty: 1 });
  }
  persistCart();
  notify();
}

export function updateQty(productId, delta) {
  const target = cartItems.find((item) => item.id === productId);
  if (!target) return;
  target.qty += delta;
  if (target.qty <= 0) {
    cartItems = cartItems.filter((item) => item.id !== productId);
  }
  persistCart();
  notify();
}

export function removeItem(productId) {
  cartItems = cartItems.filter((item) => item.id !== productId);
  persistCart();
  notify();
}

export function clearCart() {
  if (!cartItems.length) return;
  cartItems = [];
  persistCart();
  notify();
}

export function subscribeCart(listener) {
  listeners.add(listener);
  listener({
    items: getDetailedItems(),
    count: getTotalCount(),
    subtotal: getSubtotal()
  });
  return () => listeners.delete(listener);
}
