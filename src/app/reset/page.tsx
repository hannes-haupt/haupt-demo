"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { sessionStorageKey, withSession } from "../../lib/session";
import { useSessionId } from "../../lib/useSessionId";

export default function ResetPage() {
  const router = useRouter();
  const sessionId = useSessionId();
  const [isDone, setIsDone] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined") return;

    const localKeys = [
      sessionStorageKey("haupt-cart", sessionId),
      sessionStorageKey("haupt-service-requests", sessionId),
      "haupt-cart",
      "haupt-service-requests",
    ];

    const sessionKeys = [
      sessionStorageKey("guestName", sessionId),
      "guestName",
      "addedToast",
    ];

    localKeys.forEach((key) => window.localStorage.removeItem(key));
    sessionKeys.forEach((key) => window.sessionStorage.removeItem(key));

    setIsDone(true);
  }, [sessionId]);

  return (
    <main className="flex h-full items-center justify-center px-6 py-6">
      {isDone ? (
        <div className="fixed left-1/2 top-6 z-10 w-[calc(100%-48px)] max-w-[382px] -translate-x-1/2 rounded-xl bg-white px-4 py-3 text-center shadow-[0_4px_14px_rgba(0,0,0,0.05),0_-1px_4px_rgba(0,0,0,0.03)]">
          <p className="text-sm font-semibold text-[#5B6F45]">
            Session {sessionId} zurückgesetzt ✓
          </p>
        </div>
      ) : null}

      <div className="w-full rounded-2xl bg-white p-6 text-center shadow-[0_4px_14px_rgba(0,0,0,0.05),0_-1px_4px_rgba(0,0,0,0.03)]">
        <h1 className="text-xl font-semibold text-neutral-900">
          Session {sessionId} wurde zurückgesetzt
        </h1>
        <p className="mt-2 text-sm text-neutral-700">
          Name, Warenkorb und Hilfe-Anfragen dieser Session wurden gelöscht.
        </p>
        <button
          type="button"
          onClick={() => router.replace(withSession("/", sessionId))}
          className="mt-5 w-full rounded-xl bg-[#5B6F45] px-4 py-3 text-sm font-semibold text-white"
        >
          {isDone ? "Neu starten" : "Zur Startseite"}
        </button>
      </div>
    </main>
  );
}
