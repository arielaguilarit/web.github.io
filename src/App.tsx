import { useEffect, useLayoutEffect, useRef } from "react";
import { Route, Routes, useLocation, useNavigationType } from "react-router-dom";
import { CinemaStyles } from "./app/cinemaStyles";
import { DecisionStyles } from "./app/decisionStyles";
import { useCardAppearance } from "./app/useCardAppearance";
import { useDecisionPointer } from "./app/useDecisionPointer";
import { ROUTES } from "./app/routes";
import { observeRouteMotion } from "./app/useRouteMotion";
import MenuButtonFloat from "./components/atoms/MenuButtonFloat";
import ContainerApp from "./components/templates";
import CareerPage from "./pages/CareerPage";
import CaseStudyPage from "./pages/CaseStudyPage";
import ProjectsPage from "./pages/ProjectsPage";
import { NotFoundPage, SectionPage } from "./pages/SectionPage";

const App = () => {
  const { pathname, hash } = useLocation();
  const previousPath = useRef(pathname);
  const navigationType = useNavigationType();

  useEffect(observeRouteMotion, []);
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
      <Routes>
        <Route path={ROUTES.home} element={<ContainerApp />} />
        <Route path={ROUTES.career} element={<CareerPage />} />
        <Route path={ROUTES.spaCase} element={<CaseStudyPage />} />
        <Route path={ROUTES.architecture} element={<SectionPage section="architecture" />} />
        <Route path={ROUTES.projects} element={<ProjectsPage />} />
        <Route path={ROUTES.lab} element={<SectionPage section="lab" />} />
        <Route path={ROUTES.ai} element={<SectionPage section="ai" />} />
        <Route path={ROUTES.articles} element={<SectionPage section="articles" />} />
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </>
  );
};

export default App;
