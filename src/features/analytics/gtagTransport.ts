import { ANALYTICS_BASE, COOKIE_LIFETIME, COOKIE_PREFIX, type AnalyticsConfig } from "./config";
import type { AnalyticsTransport } from "./controller";
import { validatedInterestEvent, type InterestEvent } from "./interest";
import type { PageContext } from "./pages";

type TagParams = Readonly<Record<string, string | boolean | number>>;
type TagCommand =
  | ["set", TagParams]
  | ["consent", "default" | "update", TagParams]
  | ["js", Date]
  | ["config", string, TagParams]
  | ["event", "page_view" | InterestEvent["name"], TagParams];
type Tag = (...command: TagCommand) => void;

type TagWindow = Window & {
  dataLayer?: unknown[];
  gtag?: Tag;
  [key: `ga-disable-${string}`]: boolean | undefined;
};

const denied = {
  analytics_storage: "denied",
  ad_storage: "denied",
  ad_user_data: "denied",
  ad_personalization: "denied",
};
const defaults = {
  send_page_view: false,
  cookie_prefix: COOKIE_PREFIX,
  cookie_path: ANALYTICS_BASE,
  cookie_domain: "none",
  cookie_expires: COOKIE_LIFETIME,
  cookie_update: false,
  cookie_flags: "Secure;SameSite=Lax",
  allow_google_signals: false,
  allow_ad_personalization_signals: false,
  ads_data_redaction: true,
  url_passthrough: false,
  // Campaign inputs are not authorized; do not copy UTM or click parameters.
  campaign_id: "",
  campaign_source: "",
  campaign_medium: "",
  campaign_name: "",
  campaign_term: "",
  campaign_content: "",
};

export function scopedCookieNames(id: string): readonly string[] {
  return [`${COOKIE_PREFIX}_ga`, `${COOKIE_PREFIX}_ga_${id.slice(2)}`];
}

export function createGtagTransport(
  config: AnalyticsConfig,
  allowed: () => boolean,
  win: Window = window,
  doc: Document = document,
): AnalyticsTransport {
  const globals = win as TagWindow;
  const disableKey = `ga-disable-${config.measurementId}` as const;
  let script: HTMLScriptElement | undefined;
  let queue: unknown[] | undefined;
  let tag: Tag | undefined;
  let initialized = false;
  let loaded = false;
  let closed = false;
  let activeContext: PageContext | null = null;

  function clearCookies() {
    // Only the known host-only, project-path cookies created by this tag.
    try {
      const existing = new Set(doc.cookie.split(";").map((item) => item.split("=")[0]?.trim()));
      for (const name of scopedCookieNames(config.measurementId)) {
        if (existing.has(name)) {
          doc.cookie = `${name}=; Max-Age=0; Path=${ANALYTICS_BASE}; Secure; SameSite=Lax`;
        }
      }
    } catch {
      // Browser storage restrictions must not reopen the gate.
    }
  }

  function stop(removeCookies: boolean) {
    // Google checks this flag before sending data or setting cookies.
    globals[disableKey] = true;
    closed = true;
    activeContext = null;
    if (script) {
      script.onload = null;
      script.onerror = null;
      script.remove();
      script = undefined;
    }
    if (queue && globals.dataLayer === queue) queue.length = 0;
    if (removeCookies) clearCookies();
  }

  return {
    load(onReady, onError) {
      if (!allowed() || closed || script || globals.dataLayer || globals.gtag) {
        onError();
        return;
      }
      globals[disableKey] = true;
      queue = [];
      globals.dataLayer = queue;
      const ownedQueue = queue;
      tag = function (...command: TagCommand) {
        // gtag.js consumes the standard arguments objects in the data layer.
        if (!closed && allowed()) {
          void command;
          // eslint-disable-next-line prefer-rest-params -- the vendor gtag.js protocol uses Arguments objects.
          ownedQueue.push(arguments);
        }
      };
      globals.gtag = tag;
      script = doc.createElement("script");
      script.async = true;
      script.referrerPolicy = "no-referrer";
      script.src = `https://www.googletagmanager.com/gtag/js?id=${config.measurementId}`;
      script.onload = () => {
        if (!closed) {
          loaded = true;
          onReady();
        }
      };
      script.onerror = onError;
      doc.head.append(script);
    },
    pageView(page) {
      if (closed || !loaded || !allowed() || !script || !tag) return false;
      // The SDK fetch was allowed only after consent; no measurement commands
      // have been queued until onload, thus a cancelled load cannot replay views.
      const context = { ...page, ignore_referrer: !page.page_referrer };
      globals[disableKey] = false;
      tag("set", { ...defaults, ...context });
      if (!initialized) {
        tag("consent", "default", denied);
        tag("consent", "update", { ...denied, analytics_storage: "granted" });
        tag("js", new Date());
        // Destination config has precedence over global set. Keep route
        // context global so automatic lifecycle events use the latest page.
        tag("config", config.measurementId, { send_page_view: false });
        initialized = true;
      }
      tag("event", "page_view", { ...context, send_to: config.measurementId });
      if (closed || !allowed()) return false;
      activeContext = {
        page_location: page.page_location,
        page_title: page.page_title,
        page_referrer: page.page_referrer,
        route_id: page.route_id,
      };
      return true;
    },
    event(value, page) {
      if (
        closed ||
        !loaded ||
        !initialized ||
        !allowed() ||
        !tag ||
        !activeContext ||
        page.page_location !== activeContext.page_location ||
        page.route_id !== activeContext.route_id
      )
        return false;
      const event = validatedInterestEvent(value, activeContext.route_id);
      if (!event) return false;
      // Context is the most recently emitted canonical page. The event payload
      // comes from the finite catalog, never href, query or raw DOM content.
      tag("event", event.name, {
        ...activeContext,
        ...event.params,
        send_to: config.measurementId,
      });
      return !closed && allowed();
    },
    stop,
    clearCookies,
  };
}
