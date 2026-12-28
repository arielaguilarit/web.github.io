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
              Al cambiar de módulo en una plataforma distribuida, la aplicación volvía a cargar
              información común. El reto fue decidir qué debía conservar el contenedor y qué
              responsabilidad pertenecía a cada módulo.
            </p>
            <p>
              <RouteMotionLink to={ROUTES.spaCase}>
                Ver caso de evolución de plataforma
              </RouteMotionLink>
            </p>
            <p>
              <RouteMotionLink to={`${ROUTES.lab}?demo=microfrontends`}>
                Explorar la simulación de navegación
              </RouteMotionLink>
            </p>
          </section>
        ) : (
          <section>
            <h2>Cómo reviso los cambios</h2>
            <p data-component-rise="highlight">
              El flujo parte de un objetivo acotado y de instrucciones verificables. La IA puede
              explorar dependencias, preparar un cambio y sugerir pruebas; antes de integrarlo,
              reviso el diff, los resultados y el impacto sobre el sistema.
            </p>
            <p>
              Un resultado de CI no reemplaza el juicio del equipo. Cuando una prueba falla,
              verifico la causa, ajusto la propuesta y vuelvo a validar.
            </p>
            <p>
              <RouteMotionLink to={`${ROUTES.lab}?demo=agentes`}>
                Explorar la simulación del flujo de agentes
              </RouteMotionLink>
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
