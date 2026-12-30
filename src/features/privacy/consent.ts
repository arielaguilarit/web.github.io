/** Version 2 is the approved policy; preview grants (v1) are invalid. */
export const CONSENT_VERSION = 2;
export const CONSENT_KEY = "portfolio.analytics-consent";
export type ConsentDecision = "accepted" | "rejected";
export type ConsentChoice = ConsentDecision | "undecided";

let persistenceFailed = false;
const listeners = new Set<() => void>();

export function parseConsent(raw: string | null): ConsentChoice {
  if (raw === null) return "undecided";
  try {
    const record: unknown = JSON.parse(raw);
    if (
      record !== null &&
      typeof record === "object" &&
      "version" in record &&
      record.version === CONSENT_VERSION &&
      Object.keys(record).length === 2 &&
      "decision" in record &&
      (record.decision === "accepted" || record.decision === "rejected")
    ) {
      return record.decision;
    }
  } catch {
    // Invalid or obsolete consent never authorizes measurement.
  }
  return "undecided";
}

export function getConsentChoice(): ConsentChoice {
  if (persistenceFailed || typeof window === "undefined") return "undecided";
  try {
    return parseConsent(window.localStorage.getItem(CONSENT_KEY));
  } catch {
    return "undecided";
  }
}

/** Acceptance is a necessary, not sufficient, condition for any future collector. */
export function hasAnalyticsConsent(): boolean {
  return getConsentChoice() === "accepted";
}

// A failed write may leave an earlier grant intact. A reload is safe only
// when the underlying browser store confirms there is no valid grant.
export function hasDurableAnalyticsDenial(): boolean {
  try {
    return parseConsent(window.localStorage.getItem(CONSENT_KEY)) !== "accepted";
  } catch {
    return false;
  }
}

export function saveConsent(decision: ConsentDecision): boolean {
  try {
    const storage = window.localStorage;
    storage.setItem(CONSENT_KEY, JSON.stringify({ version: CONSENT_VERSION, decision }));
    if (parseConsent(storage.getItem(CONSENT_KEY)) !== decision) {
      throw new Error("Consent could not be persisted");
    }
    persistenceFailed = false;
  } catch {
    // Deny in this document even if a stale grant could still be read.
    persistenceFailed = true;
    try {
      window.localStorage.removeItem(CONSENT_KEY);
    } catch {
      // Storage may be blocked. No inspection or clearing of other site data.
    }
  }
  for (const listener of listeners) listener();
  return !persistenceFailed;
}

export function subscribeConsent(listener: () => void): () => void {
  listeners.add(listener);
  const onStorage = (event: StorageEvent) => {
    if (event.key === CONSENT_KEY || event.key === null) listener();
  };
  window.addEventListener("storage", onStorage);
  return () => {
    listeners.delete(listener);
    window.removeEventListener("storage", onStorage);
  };
}
