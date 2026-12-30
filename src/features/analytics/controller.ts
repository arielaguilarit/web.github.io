import { analyticsPage, sanitizeReferrer, type AnalyticsPage, type PageContext } from "./pages";
import { resolveInterestEvent, type InterestEvent } from "./interest";

export interface AnalyticsTransport {
  load(onReady: () => void, onError: () => void): void;
  pageView(page: PageContext): boolean;
  event(event: InterestEvent, page: PageContext): boolean;
  stop(clearCookies: boolean): void;
  clearCookies(): void;
}

type Dependencies = Readonly<{
  transport: AnalyticsTransport;
  allowed: () => boolean;
  durableDenial: () => boolean;
  initialReferrer: () => string;
  reload: () => void;
}>;

type State = "idle" | "loading" | "ready" | "blocked" | "failed";

/** One instance per document; no historical or retry queue. */
export class AnalyticsController {
  private state: State = "idle";
  private page: AnalyticsPage | null = null;
  private last: string | null = null;
  private lastContext: PageContext | null = null;
  private redirectPending = false;
  private generation = 0;
  private reloadRequested = false;

  constructor(private readonly deps: Dependencies) {}

  route(pathname: string, search: string): void {
    const page = analyticsPage(pathname, search);
    this.redirectPending = page === "redirect";
    if (page === "redirect") {
      if (!this.deps.allowed()) this.reconcile();
      return;
    }
    this.page = page;
    this.reconcile();
  }

  reconcile(): void {
    const granted = this.deps.allowed();
    if (!granted || !this.page) {
      if (this.state === "loading" || this.state === "ready") {
        const wasReady = this.state === "ready";
        this.generation++;
        this.state = "blocked";
        this.last = null;
        this.lastContext = null;
        this.deps.transport.stop(!granted);
        // Removing a script alone is not an unload. Start a clean document
        // after a durable revoke, but never reload a stale stored grant.
        if (!granted && wasReady && this.deps.durableDenial()) this.reload();
      } else if (!granted && this.state === "idle") {
        this.deps.transport.clearCookies();
      } else if (!granted && this.state === "blocked") {
        // A route gap may already have blocked the loaded library.
        this.deps.transport.stop(true);
      }
      return;
    }
    if (this.redirectPending) return;
    if (this.state === "blocked") {
      // An old SDK may still have listeners. Never reactivate it in this document.
      this.reload();
      return;
    }
    if (this.state === "failed" || this.state === "loading") return;
    if (this.state === "ready") {
      this.emit();
      return;
    }
    this.state = "loading";
    const generation = ++this.generation;
    try {
      this.deps.transport.load(
        () => {
          if (generation !== this.generation || this.state !== "loading") return;
          if (!this.deps.allowed() || !this.page) {
            this.reconcile();
            return;
          }
          this.state = "ready";
          this.emit();
        },
        () => {
          if (generation !== this.generation || this.state !== "loading") return;
          this.fail();
        },
      );
    } catch {
      this.fail();
    }
  }

  trackAction(action: unknown): void {
    if (!this.deps.allowed()) {
      this.reconcile();
      return;
    }
    if (
      this.state !== "ready" ||
      this.redirectPending ||
      !this.page ||
      !this.lastContext ||
      this.lastContext.page_location !== this.page.page_location
    )
      return;
    const event = resolveInterestEvent(action, this.lastContext.route_id);
    if (!event) return;
    try {
      if (!this.deps.transport.event(event, this.lastContext)) this.fail();
    } catch {
      this.fail();
    }
  }

  private emit(): void {
    if (!this.deps.allowed() || !this.page) {
      this.reconcile();
      return;
    }
    if (this.redirectPending || this.last === this.page.page_location) return;
    const context: PageContext = {
      ...this.page,
      page_referrer: this.last ?? sanitizeReferrer(this.deps.initialReferrer()),
    };
    try {
      if (this.deps.transport.pageView(context)) {
        this.last = context.page_location;
        this.lastContext = context;
      } else {
        this.fail();
      }
    } catch {
      this.fail();
    }
  }

  private fail(): void {
    this.state = "failed";
    this.lastContext = null;
    this.generation++;
    this.deps.transport.stop(true);
  }

  private reload(): void {
    if (this.reloadRequested) return;
    this.reloadRequested = true;
    this.deps.reload();
  }
}
