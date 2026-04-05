export function normalizeSessionId(value?: string | null) {
  return value?.trim() || "1";
}

export function withSession(path: string, sessionId?: string | null) {
  const normalized = normalizeSessionId(sessionId);
  const joiner = path.includes("?") ? "&" : "?";
  return `${path}${joiner}session=${encodeURIComponent(normalized)}`;
}

export function sessionStorageKey(base: string, sessionId?: string | null) {
  return `${base}:${normalizeSessionId(sessionId)}`;
}

export function sessionTableLabel(sessionId?: string | null) {
  return `Tisch ${normalizeSessionId(sessionId)}`;
}
