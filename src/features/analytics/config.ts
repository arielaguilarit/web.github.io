export const ANALYTICS_ORIGIN = "https://arielaguilarit.github.io";
export const ANALYTICS_BASE = "/web.github.io/";
export const COOKIE_PREFIX = "portfolio_web";
export const COOKIE_LIFETIME = 60 * 24 * 60 * 60;

export type AnalyticsConfig = Readonly<{ measurementId: string }>;
type Inputs = Readonly<{
  production: boolean;
  enabled: unknown;
  measurementId: unknown;
  origin: string;
  base: string;
  pathname: string;
}>;

export function resolveAnalyticsConfig(input: Inputs): AnalyticsConfig | null {
  if (
    !input.production ||
    input.enabled !== "true" ||
    typeof input.measurementId !== "string" ||
    !/^G-[A-Z0-9]{10}$/.test(input.measurementId) ||
    input.origin !== ANALYTICS_ORIGIN ||
    input.base !== ANALYTICS_BASE ||
    !input.pathname.startsWith(ANALYTICS_BASE)
  ) {
    return null;
  }
  return { measurementId: input.measurementId };
}
