import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { CONSENT_KEY, getConsentChoice, hasAnalyticsConsent, saveConsent } from "./consent";
import { PrivacyPreferences } from "./PrivacyPreferences";

const renderPreferences = () => render(<PrivacyPreferences />);

describe("preferencias de privacidad", () => {
  beforeEach(() => {
    vi.restoreAllMocks();
    saveConsent("rejected");
    localStorage.removeItem(CONSENT_KEY);
  });
  afterEach(() => {
    cleanup();
    vi.restoreAllMocks();
    localStorage.removeItem(CONSENT_KEY);
  });

  it("ofrece aceptar o rechazar sin preseleccionar ni solicitar datos", () => {
    renderPreferences();
    expect(screen.getByRole("region", { name: "Privacidad y preferencias" })).not.toBeNull();
    expect(screen.getByRole("button", { name: "Aceptar analítica" })).not.toBeNull();
    expect(screen.getByRole("button", { name: "Rechazar analítica" })).not.toBeNull();
    expect(screen.getByText(/Con tu permiso utilizaremos Google Analytics/)).not.toBeNull();
    expect(localStorage.getItem(CONSENT_KEY)).toBeNull();
    expect(hasAnalyticsConsent()).toBe(false);
    expect(document.querySelector("script[src*='google']")).toBeNull();
  });

  it("permite rechazo, reapertura y aceptación, revocación y restauración tras remontar", () => {
    const first = renderPreferences();
    fireEvent.click(screen.getByRole("button", { name: "Rechazar analítica" }));
    expect(screen.getByText("Preferencia guardada: rechazada.")).not.toBeNull();
    expect(getConsentChoice()).toBe("rejected");
    first.unmount();
    renderPreferences();
    fireEvent.click(screen.getByRole("button", { name: "Cambiar preferencias" }));
    fireEvent.click(screen.getByRole("button", { name: "Aceptar analítica" }));
    expect(screen.getByText("Preferencia guardada: aceptada.")).not.toBeNull();
    expect(getConsentChoice()).toBe("accepted");
    fireEvent.click(screen.getByRole("button", { name: "Cambiar preferencias" }));
    fireEvent.click(screen.getByRole("button", { name: "Rechazar analítica" }));
    expect(getConsentChoice()).toBe("rejected");
    expect(hasAnalyticsConsent()).toBe(false);
  });

  it("informa cuando el navegador no permite persistir la elección", () => {
    vi.spyOn(Storage.prototype, "setItem").mockImplementation(() => {
      throw new Error("denied");
    });
    renderPreferences();
    fireEvent.click(screen.getByRole("button", { name: "Aceptar analítica" }));
    expect(screen.getByRole("alert").textContent).toContain("No pudimos guardar tu elección");
    expect(screen.getByRole("button", { name: "Rechazar analítica" })).not.toBeNull();
    expect(hasAnalyticsConsent()).toBe(false);
  });
});
