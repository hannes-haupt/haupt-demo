"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { sessionStorageKey, withSession } from "../../lib/session";
import { useSessionId } from "../../lib/useSessionId";

export default function ResetPage() {
  const router = useRouter();
  const sessionId = useSessionId();

  useEffect(() => {
    if (typeof window === "undefined") return;

    window.localStorage.removeItem(sessionStorageKey("haupt-cart", sessionId));
    window.localStorage.removeItem(
      sessionStorageKey("haupt-service-requests", sessionId)
    );
    window.sessionStorage.removeItem(sessionStorageKey("guestName", sessionId));
    window.sessionStorage.removeItem("addedToast");

    const timer = window.setTimeout(() => {
      router.replace(withSession("/", sessionId));
    }, 250);

    return () => window.clearTimeout(timer);
  }, [router, sessionId]);

  return (
    <main className="flex h-full items-center justify-center px-6 py-6">
      <div className="w-full rounded-2xl bg-white p-6 text-center shadow-[0_4px_14px_rgba(0,0,0,0.05),0_-1px_4px_rgba(0,0,0,0.03)]">
        <h1 className="text-xl font-semibold text-neutral-900">
          Sitzung wird zurückgesetzt
        </h1>
        <p className="mt-2 text-sm text-neutral-700">
          Alte Einträge werden gelöscht und die Session wird neu gestartet.
        </p>
      </div>
    </main>
  );
}
