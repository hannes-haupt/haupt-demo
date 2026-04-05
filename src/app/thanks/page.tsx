"use client";

import { useMemo } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { withSession } from "../../lib/session";

export default function ThanksPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const sessionId = searchParams.get("session");
  const orderNumber = useMemo(
    () => Math.floor(1000 + Math.random() * 9000),
    []
  );

  return (
    <main className="min-h-screen px-6 py-6">
      <div className="rounded-xl bg-white p-6 shadow-[0_4px_10px_rgba(0,0,0,0.06),0_-2px_6px_rgba(0,0,0,0.04)]">
        <h1 className="text-2xl font-semibold text-neutral-900">
          Danke für deine Bestellung!
        </h1>
        <p className="mt-3 text-sm text-neutral-600">
          Wir bereiten alles frisch zu. Abholung/Service dauert ca. 10-15
          Minuten. Danke für deinen Besuch!
        </p>
        <p className="mt-4 text-sm font-semibold text-[#5B6F45]">
          Bestellnummer: #{orderNumber}
        </p>
        <div className="mt-6 flex flex-col gap-3">
          <button
            type="button"
            onClick={() => router.push(withSession("/home", sessionId))}
            className="w-full rounded-xl bg-[#5B6F45] px-4 py-3 text-sm font-semibold text-white"
          >
            Nochmal bestellen
          </button>
          <button
            type="button"
            onClick={() => router.push(withSession("/", sessionId))}
            className="w-full rounded-xl border border-neutral-200 px-4 py-3 text-sm font-semibold text-neutral-700"
          >
            Abbrechen
          </button>
        </div>
      </div>
    </main>
  );
}
