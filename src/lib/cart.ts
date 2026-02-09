export type CartItem = {
  id: string;
  name: string;
  price: number;
  quantity: number;
  options?: Record<string, unknown>;
};

const STORAGE_KEY = "haupt-cart";

function readCart(): CartItem[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw) as CartItem[];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function writeCart(items: CartItem[]) {
  if (typeof window === "undefined") return;
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
}

export function getCart(): CartItem[] {
  return readCart();
}

export function addToCart(item: CartItem) {
  const items = readCart();
  const index = items.findIndex((existing) => existing.id === item.id);
  if (index >= 0) {
    const current = items[index];
    items[index] = {
      ...current,
      quantity: current.quantity + item.quantity,
    };
  } else {
    items.push(item);
  }
  writeCart(items);
}

export function updateQty(id: string, qty: number) {
  const items = readCart();
  const next = items
    .map((item) => (item.id === id ? { ...item, quantity: qty } : item))
    .filter((item) => item.quantity > 0);
  writeCart(next);
}

export function removeItem(id: string) {
  const items = readCart().filter((item) => item.id !== id);
  writeCart(items);
}

export function clearCart() {
  writeCart([]);
}
