import { lazy, Suspense, useEffect, useLayoutEffect, useRef } from "react";
import { Route, Routes, useLocation, useNavigationType } from "react-router-dom";
import { CinemaStyles } from "./app/cinemaStyles";
import { DecisionStyles } from "./app/decisionStyles";
import { useCardAppearance } from "./app/useCardAppearance";
import { useDecisionPointer } from "./app/useDecisionPointer";
import { setPageLocationMetadata } from "./app/pageLocations";
import { articleRoutes, ROUTES } from "./app/routes";
import { observeRouteMotion } from "./app/useRouteMotion";
import MenuButtonFloat from "./components/atoms/MenuButtonFloat";
import ContainerApp from "./components/templates";
import AICasePage from "./pages/AICasePage";
import { ArticlePage, ArticlesPage } from "./pages/ArticlesPage";
import CareerPage from "./pages/CareerPage";
import CaseStudyPage from "./pages/CaseStudyPage";
import ProjectsPage from "./pages/ProjectsPage";
import PlaygroundPage from "./pages/PlaygroundPage";
import { analyticsConfigForLocation } from "./features/analytics/config";
import { PrivacyPreferences } from "./features/privacy/PrivacyPreferences";
import { NotFoundPage, SectionPage } from "./pages/SectionPage";

// Mount consent UI synchronously with the first page frame; the asynchronous
// collector must never insert a normal-flow region above painted content.
// Drop both branches (and their styles) from disabled builds.
const analyticsEnabled = import.meta.env.PROD && import.meta.env.VITE_ANALYTICS_ENABLED === "true";
const PrivacyPanel = analyticsEnabled ? PrivacyPreferences : null;
const AnalyticsBridge = analyticsEnabled
  ? lazy(() =>
      import("./features/analytics/AnalyticsBridge").then(({ AnalyticsBridge }) => ({
        default: AnalyticsBridge,
      })),
    )
  : null;

const App = () => {
  const { pathname, hash } = useLocation();
  const previousPath = useRef(pathname);
  const navigationType = useNavigationType();

  useEffect(observeRouteMotion, []);
  useEffect(() => setPageLocationMetadata(pathname, import.meta.env.BASE_URL), [pathname]);
  useDecisionPointer(pathname);
  useCardAppearance(pathname);

  useLayoutEffect(() => {
    if (previousPath.current === pathname) return;
    previousPath.current = pathname;
    if (hash) return;
    if (navigationType !== "POP") window.scrollTo({ top: 0, behavior: "instant" });
    const heading = document.querySelector("h1");
    if (heading) {
      heading.tabIndex = -1;
      heading.focus({ preventScroll: true });
    }
  }, [pathname, hash, navigationType]);

  return (
    <>
      <CinemaStyles />
      <DecisionStyles />
      <MenuButtonFloat />
      {PrivacyPanel && analyticsConfigForLocation() && <PrivacyPanel />}
      {AnalyticsBridge && (
        <Suspense fallback={null}>
          <AnalyticsBridge />
        </Suspense>
      )}
      <Routes>
        <Route caseSensitive path={ROUTES.home} element={<ContainerApp />} />
        <Route caseSensitive path={ROUTES.career} element={<CareerPage />} />
        <Route caseSensitive path={ROUTES.spaCase} element={<CaseStudyPage />} />
        <Route
          caseSensitive
          path={ROUTES.architecture}
          element={<SectionPage section="architecture" />}
        />
        <Route caseSensitive path={ROUTES.projects} element={<ProjectsPage />} />
        <Route caseSensitive path={ROUTES.lab} element={<SectionPage section="lab" />} />
        <Route caseSensitive path={ROUTES.playground} element={<PlaygroundPage />} />
        <Route caseSensitive path={ROUTES.ai} element={<SectionPage section="ai" />} />
        <Route caseSensitive path={ROUTES.aiCase} element={<AICasePage />} />
        <Route caseSensitive path={ROUTES.articles} element={<ArticlesPage />} />
        {articleRoutes.map(({ path, article }) => (
          <Route key={path} caseSensitive path={path} element={<ArticlePage article={article} />} />
        ))}
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </>
  );
};

export default App;
