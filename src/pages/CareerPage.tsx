import PageHeader from "../components/shared/PageHeader";
import { DetailContent, DetailPage, StoryGrid } from "../components/shared/styles";
import { careerStages } from "../content/landing";

const CareerPage = () => (
  <DetailPage>
    <PageHeader
      eyebrow="Trayectoria"
      title="Mi evolución profesional"
      description="Cada proyecto cambió mi forma de tomar decisiones. Primero tuve que definir el alcance de una aplicación. Después, coordinar cambios entre sistemas y equipos."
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
    </DetailContent>
  </DetailPage>
);

export default CareerPage;
