import { Link } from "react-router-dom";
import { careerStages } from "../../../content/landing";
import { PreviewGrid } from "./styles";

const CareerPreview = () => (
  <>
    <p className="section-eyebrow">Del desarrollo al liderazgo</p>
    <h2>Mi evolución profesional</h2>
    <p>
      Antes de liderar decisiones técnicas, aprendí a llevar una aplicación desde una necesidad
      hasta su uso, integrar sistemas y mantenerlos en operación. Estas etapas explican cómo fue
      creciendo mi responsabilidad.
    </p>
    <PreviewGrid>
      {careerStages.map((stage) => (
        <li key={stage.stage} data-card-reveal="info">
          <span>{stage.stage}</span>
          <strong>{stage.title}</strong>
        </li>
      ))}
    </PreviewGrid>
    <Link className="section-cta editorial-card-link" to="/evolucion-profesional">
      Conocer mi evolución profesional <span aria-hidden="true">→</span>
    </Link>
  </>
);

export default CareerPreview;
