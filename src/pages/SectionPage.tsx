import { EventLab } from "../features/events/EventLab";
import { Link } from "react-router-dom";
import { ROUTES } from "../app/routes";
import PageHeader from "../components/shared/PageHeader";
import { DetailContent, DetailPage } from "../components/shared/styles";
import { sections } from "../content/sections";
import type { SectionKey } from "../content/sections";

export const SectionPage = ({ section }: { section: SectionKey }) => {
  const { title, description } = sections[section];

  return (
    <DetailPage>
      <PageHeader eyebrow="Portafolio" title={title} description={description} />
      <DetailContent>
        {section === "lab" ? (
          <EventLab />
        ) : section === "architecture" ? (
          <section>
            <h2>Casos de arquitectura</h2>
            <p>Propuesta de evolución de una plataforma hacia una SPA con Shell persistente.</p>
            <p>
              <Link to={ROUTES.spaCase}>Ver caso de evolución de plataforma</Link>
            </p>
          </section>
        ) : (
          <section>
            <h2>En preparación</h2>
            <p>El contenido de esta sección se incorporará en próximas iteraciones.</p>
          </section>
        )}
      </DetailContent>
    </DetailPage>
  );
};

export const NotFoundPage = () => (
  <DetailPage>
    <PageHeader
      eyebrow="404"
      title="Página no encontrada"
      description="La dirección no corresponde a una página del portafolio."
    />
    <DetailContent>
      <p>Usa la navegación para explorar el sitio o vuelve a la página principal.</p>
    </DetailContent>
  </DetailPage>
);
