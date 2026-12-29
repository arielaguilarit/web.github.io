import { AIEngineeringFoundations } from "./AIEngineeringFoundations";
import { ArchitectureFoundations } from "./ArchitectureFoundations";
import { Catalog } from "../features/labs/Catalog";
import { notFoundPage } from "../app/pageLocations";
import PageHeader from "../components/shared/PageHeader";
import { DetailContent, DetailPage } from "../components/shared/styles";
import { sections } from "../content/sections";
import type { SectionKey } from "../content/sections";

export const SectionPage = ({ section }: { section: Exclude<SectionKey, "articles"> }) => {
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
