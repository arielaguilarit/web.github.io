import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import {
  CONSENT_KEY,
  CONSENT_VERSION,
  getConsentChoice,
  hasAnalyticsConsent,
  hasDurableAnalyticsDenial,
  parseConsent,
  saveConsent,
  subscribeConsent,
} from "./consent";

describe("consentimiento versionado", () => {
  beforeEach(() => {
    vi.restoreAllMocks();
    saveConsent("rejected");
    localStorage.removeItem(CONSENT_KEY);
  });
  afterEach(() => {
    vi.restoreAllMocks();
    localStorage.removeItem(CONSENT_KEY);
  });

  it.each([
    null,
    "",
    "{}",
    "[]",
    "null",
    "true",
    "{",
    '{"version":0,"decision":"accepted"}',
    '{"version":1,"decision":"accepted"}',
    '{"version":2,"decision":true}',
    '{"version":2,"decision":"accepted","id":"example"}',
  ])("no interpreta como autorización el valor %s", (value) => {
    expect(parseConsent(value)).toBe("undecided");
    expect(hasAnalyticsConsent()).toBe(false);
  });

  it("persiste únicamente la versión vigente y la elección", () => {
    expect(saveConsent("accepted")).toBe(true);
    expect(localStorage.getItem(CONSENT_KEY)).toBe(
      JSON.stringify({ version: CONSENT_VERSION, decision: "accepted" }),
    );
    expect(getConsentChoice()).toBe("accepted");
    expect(hasAnalyticsConsent()).toBe(true);
    expect(hasDurableAnalyticsDenial()).toBe(false);
    expect(saveConsent("rejected")).toBe(true);
    expect(getConsentChoice()).toBe("rejected");
    expect(hasAnalyticsConsent()).toBe(false);
    expect(saveConsent("accepted")).toBe(true);
    expect(getConsentChoice()).toBe("accepted");
    expect(hasAnalyticsConsent()).toBe(true);
  });

  it("notifica decisiones y cambios de almacenamiento de otras pestañas", () => {
    const listener = vi.fn();
    const unsubscribe = subscribeConsent(listener);
    saveConsent("accepted");
    expect(listener).toHaveBeenCalledTimes(1);
    localStorage.setItem(
      CONSENT_KEY,
      JSON.stringify({ version: CONSENT_VERSION, decision: "rejected" }),
    );
    window.dispatchEvent(new StorageEvent("storage", { key: CONSENT_KEY }));
    expect(listener).toHaveBeenCalledTimes(2);
    expect(getConsentChoice()).toBe("rejected");
    window.dispatchEvent(new StorageEvent("storage", { key: "other" }));
    expect(listener).toHaveBeenCalledTimes(2);
    localStorage.clear();
    window.dispatchEvent(new StorageEvent("storage", { key: null }));
    expect(listener).toHaveBeenCalledTimes(3);
    expect(getConsentChoice()).toBe("undecided");
    unsubscribe();
    saveConsent("accepted");
    expect(listener).toHaveBeenCalledTimes(3);
  });

  it("permanece sin decisión cuando la lectura está bloqueada", () => {
    vi.spyOn(Storage.prototype, "getItem").mockImplementation(() => {
      throw new Error("denied");
    });
    expect(getConsentChoice()).toBe("undecided");
    expect(hasAnalyticsConsent()).toBe(false);
  });

  it("falla cerrado si no logra guardar una revocación y elimina solo su propia clave si puede", () => {
    saveConsent("accepted");
    localStorage.setItem("unrelated", "preserve");
    vi.spyOn(Storage.prototype, "setItem").mockImplementation(() => {
      throw new Error("denied");
    });
    expect(saveConsent("rejected")).toBe(false);
    expect(getConsentChoice()).toBe("undecided");
    expect(hasAnalyticsConsent()).toBe(false);
    expect(localStorage.getItem(CONSENT_KEY)).toBeNull();
    expect(hasDurableAnalyticsDenial()).toBe(true);
    expect(localStorage.getItem("unrelated")).toBe("preserve");
    localStorage.removeItem("unrelated");
  });

  it("falla cerrado en el documento aun si la preferencia vieja no puede eliminarse", () => {
    saveConsent("accepted");
    vi.spyOn(Storage.prototype, "setItem").mockImplementation(() => {
      throw new Error("denied");
    });
    vi.spyOn(Storage.prototype, "removeItem").mockImplementation(() => {
      throw new Error("denied");
    });
    expect(saveConsent("rejected")).toBe(false);
    expect(getConsentChoice()).toBe("undecided");
    expect(hasAnalyticsConsent()).toBe(false);
    expect(hasDurableAnalyticsDenial()).toBe(false);
  });
});
