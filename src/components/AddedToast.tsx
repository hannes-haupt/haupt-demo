"use client";

import { useEffect, useState } from "react";

type AddedToastPayload = {
  name?: string;
};

const STORAGE_KEY = "addedToast";

export default function AddedToast() {
  const [payload, setPayload] = useState<AddedToastPayload | null>(null);

  useEffect(() => {
    if (typeof window === "undefined") return undefined;
    try {
      const raw = window.sessionStorage.getItem(STORAGE_KEY);
      if (!raw) return undefined;
      const parsed = JSON.parse(raw) as AddedToastPayload;
      setPayload(parsed);
      const timer = window.setTimeout(() => {
        setPayload(null);
        window.sessionStorage.removeItem(STORAGE_KEY);
      }, 2000);
      return () => window.clearTimeout(timer);
    } catch {
      window.sessionStorage.removeItem(STORAGE_KEY);
      return undefined;
    }
  }, []);

  if (!payload) return null;

  const label = payload.name
    ? `Hinzugefügt ✓ · ${payload.name}`
    : "Hinzugefügt ✓";

  return (
    <div className="fixed bottom-[88px] left-1/2 z-50 w-[calc(100%-48px)] max-w-[382px] -translate-x-1/2 rounded-xl bg-white px-4 py-3 shadow-[0_4px_10px_rgba(0,0,0,0.06),0_-2px_6px_rgba(0,0,0,0.04)]">
      <p className="text-sm font-semibold text-[#5B6F45]">{label}</p>
    </div>
  );
}
