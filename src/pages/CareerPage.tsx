import { ROUTES } from "../app/routes";
import { RouteMotionLink } from "../components/shared/RouteMotionLink";
import PageHeader from "../components/shared/PageHeader";
import { DetailContent, DetailPage, StoryGrid } from "../components/shared/styles";
import { careerStages } from "../content/landing";

const CareerPage = () => (
  <DetailPage>
    <PageHeader
      eyebrow="Trayectoria"
      title="Mi evolución profesional"
      description="Más de una década de ingeniería, desde construir y poner en marcha aplicaciones hasta liderar la evolución de plataformas. Este recorrido cuenta cómo fueron cambiando mis responsabilidades, mis decisiones y mi forma de trabajar."
    />
    <DetailContent>
      <StoryGrid>
        {careerStages.map((stage) => (
          <li key={stage.stage} data-card-reveal="info">
            <p className="stage-label">{stage.stage}</p>
            <h2>{stage.title}</h2>
            <dl>
              <div>
                <dt>Contexto</dt>
                <dd>{stage.context}</dd>
              </div>
              <div>
                <dt>Desafío</dt>
                <dd>{stage.challenge}</dd>
              </div>
              <div>
                <dt>Aprendizaje y transición</dt>
                <dd>
                  {stage.learning} {stage.transition}
                </dd>
              </div>
            </dl>
          </li>
        ))}
      </StoryGrid>
      <p>
        <RouteMotionLink to={ROUTES.projects}>
          Explorar los proyectos de esta trayectoria
        </RouteMotionLink>
      </p>
    </DetailContent>
  </DetailPage>
);

export default CareerPage;
