"use client";

import { useEffect, useState } from "react";
import { normalizeSessionId } from "./session";

export function useSessionId() {
  const [sessionId, setSessionId] = useState(() => {
    if (typeof window === "undefined") return "1";
    const params = new URLSearchParams(window.location.search);
    return normalizeSessionId(params.get("session"));
  });

  useEffect(() => {
    if (typeof window === "undefined") return;
    const params = new URLSearchParams(window.location.search);
    setSessionId(normalizeSessionId(params.get("session")));
  }, []);

  return sessionId;
}

export function getClientSearchParam(name: string) {
  if (typeof window === "undefined") return null;
  return new URLSearchParams(window.location.search).get(name);
}
