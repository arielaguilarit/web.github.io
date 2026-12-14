import { Route, Routes } from "react-router-dom";
import { ROUTES } from "./app/routes";
import ContainerApp from "./components/templates";
import CareerPage from "./pages/CareerPage";
import CaseStudyPage from "./pages/CaseStudyPage";

const App = () => (
  <Routes>
    <Route path={ROUTES.home} element={<ContainerApp />} />
    <Route path={ROUTES.career} element={<CareerPage />} />
    <Route path={ROUTES.spaCase} element={<CaseStudyPage />} />
  </Routes>
);

export default App;
