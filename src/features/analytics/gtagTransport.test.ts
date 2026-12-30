import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { ANALYTICS_BASE, ANALYTICS_ORIGIN, COOKIE_LIFETIME } from "./config";
import { createGtagTransport } from "./gtagTransport";
import type { InterestEvent } from "./interest";

const id = "G-TEST000001";
const disableKey = `ga-disable-${id}`;
const page = {
  page_location: ANALYTICS_ORIGIN + ANALYTICS_BASE,
  page_title: "Home",
  route_id: "home",
  page_referrer: "https://www.linkedin.com/",
};
const globals = window as unknown as Record<string, unknown>;
const commands = () => (globals.dataLayer as IArguments[]).map((args) => Array.from(args));

describe("transport gtag sin red real", () => {
  beforeEach(() => {
    delete globals.dataLayer;
    delete globals.gtag;
    delete globals[disableKey];
  });
  afterEach(() => {
    vi.restoreAllMocks();
    document
      .querySelectorAll('script[src*="googletagmanager"]')
      .forEach((script) => script.remove());
    delete globals.dataLayer;
    delete globals.gtag;
    delete globals[disableKey];
  });

  it("sin permiso no crea script, dataLayer ni cookies", () => {
    const transport = createGtagTransport({ measurementId: id }, () => false);
    const error = vi.fn();
    transport.load(vi.fn(), error);
    expect(error).toHaveBeenCalledOnce();
    expect(document.querySelector('script[src*="googletagmanager"]')).toBeNull();
    expect(globals.dataLayer).toBeUndefined();
  });

  it("carga deshabilitada sin comandos, y solo configura y emite tras permiso/onload", () => {
    const transport = createGtagTransport({ measurementId: id }, () => true);
    const ready = vi.fn();
    transport.load(ready, vi.fn());
    const script = document.querySelector<HTMLScriptElement>('script[src*="googletagmanager"]');
    expect(script?.src).toBe("https://www.googletagmanager.com/gtag/js?id=" + id);
    expect(script?.referrerPolicy).toBe("no-referrer");
    expect(globals[disableKey]).toBe(true);
    expect(commands()).toEqual([]);
    expect(transport.pageView(page)).toBe(false);
    script?.dispatchEvent(new Event("load"));
    expect(ready).toHaveBeenCalledOnce();
    expect(transport.pageView(page)).toBe(true);
    expect(globals[disableKey]).toBe(false);
    const list = commands();
    expect(list[0]).toEqual([
      "set",
      expect.objectContaining({
        send_page_view: false,
        page_location: page.page_location,
        page_referrer: page.page_referrer,
        cookie_prefix: "portfolio_web",
        cookie_path: ANALYTICS_BASE,
        cookie_domain: "none",
        cookie_flags: "Secure;SameSite=Lax",
        cookie_expires: COOKIE_LIFETIME,
        cookie_update: false,
        allow_google_signals: false,
        allow_ad_personalization_signals: false,
        url_passthrough: false,
      }),
    ]);
    expect(list[1]).toEqual([
      "consent",
      "default",
      {
        analytics_storage: "denied",
        ad_storage: "denied",
        ad_user_data: "denied",
        ad_personalization: "denied",
      },
    ]);
    expect(list[2]).toEqual([
      "consent",
      "update",
      {
        analytics_storage: "granted",
        ad_storage: "denied",
        ad_user_data: "denied",
        ad_personalization: "denied",
      },
    ]);
    expect(list[4]).toEqual(["config", id, { send_page_view: false }]);
    expect(list[5]).toEqual([
      "event",
      "page_view",
      expect.objectContaining({ ...page, send_to: id }),
    ]);
    transport.pageView({ ...page, page_referrer: page.page_location });
    expect(commands().filter((command) => command[0] === "config")).toHaveLength(1);
    expect(commands().filter((command) => command[0] === "event")).toHaveLength(2);
  });

  it("revocación durante carga cancela nodo y callback, no puede reabrirse", () => {
    let allowed = true;
    const transport = createGtagTransport({ measurementId: id }, () => allowed);
    const ready = vi.fn();
    transport.load(ready, vi.fn());
    const script = document.querySelector<HTMLScriptElement>('script[src*="googletagmanager"]');
    allowed = false;
    vi.spyOn(document, "cookie", "get").mockReturnValue(
      "portfolio_web_ga=synthetic; portfolio_web_ga_TEST000001=synthetic; _ga=unrelated",
    );
    const write = vi.spyOn(document, "cookie", "set");
    transport.stop(true);
    expect(globals[disableKey]).toBe(true);
    expect(script?.isConnected).toBe(false);
    script?.dispatchEvent(new Event("load"));
    expect(ready).not.toHaveBeenCalled();
    expect(commands()).toEqual([]);
    expect(write.mock.calls.flat()).toEqual([
      "portfolio_web_ga=; Max-Age=0; Path=/web.github.io/; Secure; SameSite=Lax",
      "portfolio_web_ga_TEST000001=; Max-Age=0; Path=/web.github.io/; Secure; SameSite=Lax",
    ]);
    allowed = true;
    expect(transport.pageView(page)).toBe(false);
    expect(globals[disableKey]).toBe(true);
  });
});

describe("eventos de interés con transporte mock", () => {
  it("reconstruye enum y contexto, rechaza payload inválido, bloquea al revocar", () => {
    delete globals.dataLayer;
    delete globals.gtag;
    delete globals[disableKey];
    let allowed = true;
    const transport = createGtagTransport({ measurementId: id }, () => allowed);
    transport.load(vi.fn(), vi.fn());
    const script = document.querySelector<HTMLScriptElement>('script[src*="googletagmanager"]');
    const event = {
      name: "professional_link_click",
      params: { destination: "github", placement: "avatar" },
    } as const;
    expect(transport.event(event, page)).toBe(false);
    script?.dispatchEvent(new Event("load"));
    expect(transport.event(event, page)).toBe(false);
    transport.pageView(page);
    expect(
      transport.event(
        { ...event, params: { ...event.params, href: "private" } } as InterestEvent,
        page,
      ),
    ).toBe(false);
    expect(
      transport.event(
        {
          ...event,
          params: { ...event.params, destination: "private@example.test" },
        } as unknown as InterestEvent,
        page,
      ),
    ).toBe(false);
    expect(transport.event(event, { ...page, route_id: "proyectos" })).toBe(false);
    expect(
      transport.event(event, { ...page, page_referrer: "private", page_title: "private" }),
    ).toBe(true);
    expect(commands().at(-1)).toEqual([
      "event",
      "professional_link_click",
      {
        ...page,
        destination: "github",
        placement: "avatar",
        send_to: id,
      },
    ]);
    allowed = false;
    expect(transport.event(event, page)).toBe(false);
    transport.stop(true);
    delete globals.dataLayer;
    delete globals.gtag;
    delete globals[disableKey];
  });
});
