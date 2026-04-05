"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { clearCart, getCart } from "../../lib/cart";
import type { CartItem } from "../../lib/cart";
import { withSession } from "../../lib/session";

function formatCurrency(value: number) {
  return new Intl.NumberFormat("de-DE", {
    style: "currency",
    currency: "EUR",
  }).format(value);
}

export default function CheckoutPage() {
  const router = useRouter();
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

  return (
    <main className="min-h-screen px-6 py-6 pb-24">
      <header className="relative flex items-center justify-center">
        <Link
          href={withSession("/cart", sessionId)}
          className="absolute left-0 inline-flex items-center gap-2 rounded-full bg-white px-3 py-1.5 text-sm font-semibold text-[#5B6F45] shadow-[0_3px_8px_rgba(0,0,0,0.08),0_-1px_4px_rgba(0,0,0,0.03)]"
          aria-label="Zurück"
        >
          <span className="text-base">←</span> Zurück
        </Link>
        <h1 className="text-2xl font-semibold text-neutral-900">Checkout</h1>
      </header>

      <section className="mt-6 rounded-xl bg-white p-4 shadow-[0_4px_10px_rgba(0,0,0,0.06),0_-2px_6px_rgba(0,0,0,0.04)]">
        <h2 className="text-sm font-semibold text-neutral-900">Hinweise</h2>
        <p className="mt-2 text-sm text-neutral-700">
          Bezahlung folgt später. Bestellung wird im Demo nur bestätigt.
        </p>
      </section>

      <section className="mt-4 rounded-xl bg-white p-4 shadow-[0_4px_10px_rgba(0,0,0,0.06),0_-2px_6px_rgba(0,0,0,0.04)]">
        <h2 className="text-sm font-semibold text-neutral-900">
          Bestellübersicht
        </h2>
        <div className="mt-3 flex items-center justify-between">
          <p className="text-sm text-neutral-700">Totalpreis</p>
          <p className="text-lg font-semibold text-[#5B6F45]">
            {formatCurrency(total)}
          </p>
        </div>
        <button
          type="button"
          onClick={() => {
            clearCart(sessionId);
            router.push(withSession("/thanks", sessionId));
          }}
          className="mt-4 w-full rounded-xl bg-[#5B6F45] px-4 py-3 text-sm font-semibold text-white"
        >
          Bestellung abschicken
        </button>
      </section>
    </main>
  );
}
