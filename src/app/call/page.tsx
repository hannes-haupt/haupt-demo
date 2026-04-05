"use client";

import { useEffect, useMemo, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import {
  normalizeSessionId,
  sessionStorageKey,
  sessionTableLabel,
  withSession,
} from "../../lib/session";

type ServiceRequest = {
  type: string;
  message: string;
  ts: number;
};

const STORAGE_KEY = "haupt-service-requests";

function readRequests(sessionId?: string | null): ServiceRequest[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = window.localStorage.getItem(
      sessionStorageKey(STORAGE_KEY, sessionId)
    );
    if (!raw) return [];
    const parsed = JSON.parse(raw) as ServiceRequest[];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function writeRequests(items: ServiceRequest[], sessionId?: string | null) {
  if (typeof window === "undefined") return;
  window.localStorage.setItem(
    sessionStorageKey(STORAGE_KEY, sessionId),
    JSON.stringify(items)
  );
}

function formatTime(ts: number) {
  return new Intl.DateTimeFormat("de-DE", {
    hour: "2-digit",
    minute: "2-digit",
  }).format(new Date(ts));
}

const helpOptions = [
  { label: "Bezahlen", icon: "💳" },
  { label: "Bestellung/Frage", icon: "📝" },
  { label: "Etwas fehlt", icon: "⚠️" },
  { label: "Reklamation", icon: "🧾" },
];

export default function CallPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const sessionId = searchParams.get("session");
  const [selected, setSelected] = useState<string | null>(null);
  const [message, setMessage] = useState("");
  const [requests, setRequests] = useState<ServiceRequest[]>([]);
  const [toast, setToast] = useState<string | null>(null);

  useEffect(() => {
    setRequests(readRequests(sessionId));
  }, [sessionId]);

  const recent = useMemo(
    () => requests.slice(-3).reverse(),
    [requests]
  );

  function showToast(text: string) {
    setToast(text);
    window.setTimeout(() => setToast(null), 2000);
  }

  function handleSend() {
    if (!selected) return;
    const entry: ServiceRequest = {
      type: selected,
      message: message.trim(),
      ts: Date.now(),
    };
    const next = [...requests, entry];
    setRequests(next);
    writeRequests(next, sessionId);
    setSelected(null);
    setMessage("");
    showToast("Gesendet ✓");
  }

  function handleCancel() {
    setSelected(null);
    setMessage("");
    router.push(withSession("/home", sessionId));
  }

  return (
    <main className="h-full px-5 pb-24 pt-4">
      <header>
        <h1 className="text-xl font-semibold text-neutral-900">
          Kellner rufen
        </h1>
        <p className="mt-0.5 text-xs text-neutral-700">
          {sessionTableLabel(normalizeSessionId(sessionId))} · 12:54
        </p>
      </header>

      <section className="mt-4">
        <h2 className="text-xs font-semibold text-neutral-900">
          Wobei brauchst du Hilfe?
        </h2>
        <div className="mt-2 grid grid-cols-2 gap-3">
          {helpOptions.map((option) => {
            const active = selected === option.label;
            return (
              <button
                key={option.label}
                type="button"
                onClick={() => setSelected(option.label)}
            className={`flex items-center gap-2 rounded-xl px-3 py-3 text-left text-sm font-semibold shadow-[0_4px_10px_rgba(0,0,0,0.06),0_-2px_6px_rgba(0,0,0,0.04)] transition ${
              active
                ? "bg-[#5B6F45] text-white"
                : "bg-white text-neutral-700"
            }`}
              >
                <span className="text-lg">{option.icon}</span>
                <span>{option.label}</span>
              </button>
            );
          })}
        </div>

        <button
          type="button"
          onClick={() => setSelected("Sonstiges")}
          className={`mt-3 w-full rounded-xl px-3 py-3 text-left text-sm font-semibold shadow-[0_4px_10px_rgba(0,0,0,0.06),0_-2px_6px_rgba(0,0,0,0.04)] transition ${
            selected === "Sonstiges"
              ? "bg-[#5B6F45] text-white"
              : "bg-white text-neutral-700"
          }`}
        >
          Sonstiges
        </button>
      </section>

      <section className="mt-4">
        <textarea
          value={message}
          onChange={(event) => setMessage(event.target.value)}
          className="h-20 w-full rounded-xl border border-neutral-200 bg-white p-3 text-base text-neutral-900 shadow-[0_4px_10px_rgba(0,0,0,0.06),0_-2px_6px_rgba(0,0,0,0.04)] placeholder:text-neutral-500"
          placeholder="Kurze Nachricht (optional)"
        />
      </section>

      <section className="mt-4 rounded-xl bg-white p-3 shadow-[0_4px_10px_rgba(0,0,0,0.06),0_-2px_6px_rgba(0,0,0,0.04)]">
        <h2 className="text-xs font-semibold text-neutral-900">
          Letzte Anfragen
        </h2>
        {recent.length > 0 ? (
          <div className="mt-2 space-y-2">
            {recent.map((entry) => (
              <div
                key={`${entry.type}-${entry.ts}`}
                className="flex items-center justify-between rounded-lg bg-neutral-50 px-3 py-2 text-xs"
              >
                <div>
                  <p className="font-medium text-neutral-800">{entry.type}</p>
                  {entry.message ? (
                    <p className="text-xs text-neutral-600">{entry.message}</p>
                  ) : null}
                </div>
                <span className="text-xs text-neutral-600">
                  {formatTime(entry.ts)}
                </span>
              </div>
            ))}
          </div>
        ) : (
          <p className="mt-2 text-xs text-neutral-600">
            Noch keine Anfragen gesendet.
          </p>
        )}
      </section>

      <div className="fixed bottom-2 left-1/2 z-40 w-full max-w-[430px] -translate-x-1/2 border-t border-neutral-200 bg-white px-6 py-4 shadow-[0_4px_10px_rgba(0,0,0,0.06),0_-2px_6px_rgba(0,0,0,0.04)]">
        <button
          type="button"
          onClick={handleSend}
          disabled={!selected}
          className={`w-full rounded-xl px-4 py-3 text-sm font-semibold text-white shadow-[0_4px_10px_rgba(0,0,0,0.06),0_-2px_6px_rgba(0,0,0,0.04)] ${
            selected ? "bg-[#5B6F45]" : "bg-neutral-300"
          }`}
        >
          Ruf senden
        </button>
        <button
          type="button"
          onClick={handleCancel}
          className="mt-3 w-full rounded-xl border border-neutral-200 px-4 py-3 text-sm font-semibold text-neutral-700"
        >
          Abbrechen
        </button>
      </div>

      {toast ? (
        <div className="fixed bottom-[112px] left-1/2 z-50 w-[calc(100%-48px)] max-w-[382px] -translate-x-1/2 rounded-xl bg-white px-4 py-3 shadow-[0_4px_10px_rgba(0,0,0,0.06),0_-2px_6px_rgba(0,0,0,0.04)]">
          <p className="text-sm font-semibold text-[#5B6F45]">{toast}</p>
        </div>
      ) : null}
    </main>
  );
}
