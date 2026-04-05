"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { withSession } from "../lib/session";

function Wave() {
  return (
    <svg
      viewBox="0 0 430 140"
      className="h-24 w-full"
      preserveAspectRatio="none"
      aria-hidden
    >
      <path
        d="M0 80 C 80 20, 140 20, 220 80 S 360 140, 430 80"
        fill="none"
        stroke="#5B6F45"
        strokeWidth="18"
        strokeLinecap="round"
      />
    </svg>
  );
}

export default function Page() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const sessionId = searchParams.get("session");

  return (
    <main className="flex h-full flex-col px-6 py-6">
      <div className="text-center text-lg font-semibold tracking-[0.3em] text-neutral-900">
        HAUPT
      </div>

      <div className="mt-8">
        <Wave />
      </div>

      <div className="mt-auto rounded-xl bg-white p-5 shadow-[0_4px_10px_rgba(0,0,0,0.06),0_-2px_6px_rgba(0,0,0,0.04)]">
        <h1 className="text-2xl font-semibold text-neutral-900">Bestellung</h1>
        <p className="mt-2 text-sm text-neutral-700">
          Durchstöbere unser Angebot und bestelle direkt vom Handy.
        </p>
        <div className="mt-6 space-y-3">
          <button
            type="button"
            onClick={() => router.push(withSession("/setup", sessionId))}
            className="w-full rounded-xl bg-[#5B6F45] px-4 py-3 text-sm font-semibold text-white"
          >
            Mit Account fortfahren
          </button>
          <button
            type="button"
            onClick={() => router.push(withSession("/setup", sessionId))}
            className="w-full rounded-xl border border-[#5B6F45] px-4 py-3 text-sm font-semibold text-[#5B6F45]"
          >
            Ohne Account fortfahren
          </button>
        </div>
      </div>
    </main>
  );
}
