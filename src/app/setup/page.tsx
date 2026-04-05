"use client";

import { useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { sessionStorageKey, withSession } from "../../lib/session";

export default function SetupPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const sessionId = searchParams.get("session");
  const [name, setName] = useState("");

  const trimmed = name.trim();
  const canContinue = trimmed.length > 0;

  function handleContinue() {
    if (!canContinue) return;
    window.sessionStorage.setItem(
      sessionStorageKey("guestName", sessionId),
      trimmed
    );
    router.push(withSession("/home", sessionId));
  }

  return (
    <main className="flex h-full items-center justify-center px-6 py-6">
      <div className="w-full max-w-[430px] rounded-xl bg-white p-6 shadow-[0_4px_10px_rgba(0,0,0,0.06),0_-2px_6px_rgba(0,0,0,0.04)]">
        <h1 className="text-2xl font-semibold text-neutral-900">Einrichten.</h1>
        <p className="mt-2 text-sm text-neutral-700">Wie heißt du?</p>
        <input
          value={name}
          onChange={(event) => setName(event.target.value)}
          placeholder="Dein Name"
          className="mt-4 w-full rounded-xl border border-neutral-200 px-4 py-3 text-base text-neutral-900 placeholder:text-neutral-500"
        />
        <button
          type="button"
          onClick={handleContinue}
          disabled={!canContinue}
          className={`mt-5 w-full rounded-xl px-4 py-3 text-sm font-semibold text-white ${
            canContinue ? "bg-[#5B6F45]" : "bg-neutral-300"
          }`}
        >
          Weiter
        </button>
      </div>
    </main>
  );
}
