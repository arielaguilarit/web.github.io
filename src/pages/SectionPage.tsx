import { Catalog } from "../features/labs/Catalog";
import { RouteMotionLink } from "../components/shared/RouteMotionLink";
import { notFoundPage } from "../app/pageLocations";
import { ROUTES } from "../app/routes";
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
          <section>
            <h2>Casos de arquitectura</h2>
            <p>
              En una plataforma con varios hosts, propuse mantener la navegación y la sesión en una
              capa común.
            </p>
            <p>
              <RouteMotionLink to={ROUTES.spaCase}>
                Ver caso de evolución de plataforma
              </RouteMotionLink>
            </p>
          </section>
        ) : (
          <section>
            <h2>Cómo reviso los cambios</h2>
            <p data-component-rise="highlight">
              Antes de integrar una propuesta, reviso el diff y los resultados de las pruebas
              unitarias y de navegación.
            </p>
          </section>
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
