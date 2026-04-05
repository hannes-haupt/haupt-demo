import { sessionStorageKey } from "./session";

export type CartItem = {
  id: string;
  name: string;
  price: number;
  quantity: number;
  options?: Record<string, unknown>;
};

const STORAGE_KEY = "haupt-cart";

function readCart(sessionId?: string | null): CartItem[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = window.localStorage.getItem(
      sessionStorageKey(STORAGE_KEY, sessionId)
    );
    if (!raw) return [];
    const parsed = JSON.parse(raw) as CartItem[];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function writeCart(items: CartItem[], sessionId?: string | null) {
  if (typeof window === "undefined") return;
  window.localStorage.setItem(
    sessionStorageKey(STORAGE_KEY, sessionId),
    JSON.stringify(items)
  );
}

export function getCart(sessionId?: string | null): CartItem[] {
  return readCart(sessionId);
}

export function addToCart(item: CartItem, sessionId?: string | null) {
  const items = readCart(sessionId);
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
  writeCart(items, sessionId);
}

export function updateQty(id: string, qty: number, sessionId?: string | null) {
  const items = readCart(sessionId);
  const next = items
    .map((item) => (item.id === id ? { ...item, quantity: qty } : item))
    .filter((item) => item.quantity > 0);
  writeCart(next, sessionId);
}

export function removeItem(id: string, sessionId?: string | null) {
  const items = readCart(sessionId).filter((item) => item.id !== id);
  writeCart(items, sessionId);
}

export function clearCart(sessionId?: string | null) {
  writeCart([], sessionId);
}
