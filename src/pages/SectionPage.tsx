import { Navigate, useLocation } from "react-router-dom";
import { findClassicGame } from "../features/games/gameCatalog";
import { ROUTES } from "../app/routes";
import { AIEngineeringFoundations } from "./AIEngineeringFoundations";
import { ArchitectureFoundations } from "./ArchitectureFoundations";
import { Catalog } from "../features/labs/Catalog";
import { notFoundPage } from "../app/pageLocations";
import PageHeader from "../components/shared/PageHeader";
import { DetailContent, DetailPage } from "../components/shared/styles";
import { sections } from "../content/sections";
import type { SectionKey } from "../content/sections";

export const SectionPage = ({
  section,
}: {
  section: Exclude<SectionKey, "articles" | "playground">;
}) => {
  const { search, hash } = useLocation();
  const params = new URLSearchParams(search);
  if (section === "lab" && findClassicGame(params.get("juego"))) {
    params.delete("demo");
    return (
      <Navigate replace to={{ pathname: ROUTES.playground, search: params.toString(), hash }} />
    );
  }
  const { title, description } = sections[section];

  return (
    <DetailPage>
      <PageHeader eyebrow="Portafolio" title={title} description={description} />
      <DetailContent data-cinema-shelf-container={section === "lab" ? "" : undefined}>
        {section === "lab" ? (
          <Catalog />
        ) : section === "architecture" ? (
          <ArchitectureFoundations />
        ) : (
          <AIEngineeringFoundations />
        )}
      </DetailContent>
    </DetailPage>
  );
};

export const NotFoundPage = () => (
  <DetailPage>
    <PageHeader eyebrow="404" title={notFoundPage.title} description={notFoundPage.description} />
    <DetailContent>
      <p>Usa la navegación para explorar el sitio o vuelve a la página principal.</p>
    </DetailContent>
  </DetailPage>
);
