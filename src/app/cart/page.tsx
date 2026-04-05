"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import { clearCart, getCart, removeItem, updateQty } from "../../lib/cart";
import type { CartItem } from "../../lib/cart";
import { withSession } from "../../lib/session";

function formatCurrency(value: number) {
  return new Intl.NumberFormat("de-DE", {
    style: "currency",
    currency: "EUR",
  }).format(value);
}

function describeOptions(options?: Record<string, unknown>) {
  if (!options) return "";
  const parts: string[] = [];
  if (typeof options.size === "string") {
    parts.push(`Größe: ${options.size}`);
  }
  if (typeof options.pieces === "string") {
    parts.push(`Stück: ${options.pieces}`);
  }
  if (Array.isArray(options.extras) && options.extras.length > 0) {
    parts.push(`Extras: ${options.extras.join(", ")}`);
  }
  if (typeof options.comment === "string" && options.comment.length > 0) {
    parts.push(`Kommentar: ${options.comment}`);
  }
  return parts.join(" · ");
}

export default function CartPage() {
  const searchParams = useSearchParams();
  const sessionId = searchParams.get("session");
  const [items, setItems] = useState<CartItem[]>([]);

  useEffect(() => {
    setItems(getCart(sessionId));
  }, [sessionId]);

  const total = useMemo(
    () => items.reduce((sum, item) => sum + item.price * item.quantity, 0),
    [items]
  );

  function refresh() {
    setItems(getCart(sessionId));
  }

  return (
    <main className="min-h-screen px-6 py-6 pb-24">
      <header className="flex items-center justify-between">
        <h1 className="text-2xl font-semibold text-neutral-900">Warenkorb</h1>
        {items.length > 0 ? (
          <button
            type="button"
            onClick={() => {
              clearCart(sessionId);
              refresh();
            }}
            className="text-xs font-semibold text-neutral-700"
          >
            Leeren
          </button>
        ) : null}
      </header>

      {items.length === 0 ? (
        <p className="mt-3 text-sm text-neutral-700">
          Dein Warenkorb ist leer. Füge etwas hinzu.
        </p>
      ) : (
        <div className="mt-4 space-y-3">
          {items.map((item) => {
            const optionsText = describeOptions(item.options);
            return (
              <div
                key={item.id}
                className="rounded-xl bg-white p-4 shadow-[0_4px_10px_rgba(0,0,0,0.06),0_-2px_6px_rgba(0,0,0,0.04)]"
              >
                <div className="flex items-start justify-between">
                  <div>
                    <p className="text-sm font-semibold text-neutral-900">
                      {item.name}
                    </p>
                    {optionsText ? (
                      <p className="mt-1 text-xs text-neutral-600">
                        {optionsText}
                      </p>
                    ) : null}
                  </div>
                  <p className="text-sm font-semibold text-[#5B6F45]">
                    {formatCurrency(item.price)}
                  </p>
                </div>

                <div className="mt-3 flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => {
                        updateQty(item.id, item.quantity - 1, sessionId);
                        refresh();
                      }}
                      className="h-8 w-8 rounded-full bg-neutral-100 text-base font-semibold"
                    >
                      −
                    </button>
                    <span className="text-sm font-semibold">
                      {item.quantity}
                    </span>
                    <button
                      type="button"
                      onClick={() => {
                        updateQty(item.id, item.quantity + 1, sessionId);
                        refresh();
                      }}
                      className="h-8 w-8 rounded-full bg-neutral-100 text-base font-semibold"
                    >
                      +
                    </button>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      removeItem(item.id, sessionId);
                      refresh();
                    }}
                    className="text-xs font-semibold text-neutral-700"
                  >
                    Entfernen
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}

      <div className="mt-6 rounded-xl bg-white p-4 shadow-[0_4px_10px_rgba(0,0,0,0.06),0_-2px_6px_rgba(0,0,0,0.04)]">
        <div className="flex items-center justify-between">
          <p className="text-sm font-semibold text-neutral-900">Gesamt</p>
          <p className="text-lg font-semibold text-[#5B6F45]">
            {formatCurrency(total)}
          </p>
        </div>
        <p className="mt-1 text-xs text-neutral-600">Inkl. MwSt.</p>
        {items.length > 0 ? (
          <Link
            href={withSession("/checkout", sessionId)}
            className="mt-4 block w-full rounded-xl bg-[#5B6F45] px-4 py-3 text-center text-sm font-semibold text-white"
          >
            Zur Kasse
          </Link>
        ) : (
          <button
            type="button"
            disabled
            className="mt-4 w-full rounded-xl bg-neutral-300 px-4 py-3 text-center text-sm font-semibold text-white"
          >
            Zur Kasse
          </button>
        )}
      </div>
    </main>
  );
}
