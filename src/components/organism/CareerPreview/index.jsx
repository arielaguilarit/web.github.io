import { Link } from "react-router-dom";
import { careerStages } from "../../../content/landing";
import { PreviewGrid } from "./styles";

const CareerPreview = () => (
  <>
    <p className="section-eyebrow">Del desarrollo al liderazgo</p>
    <h2>Mi evolución profesional</h2>
    <p>
      Mi primer proyecto fue un sistema de seguimiento por GPS. Años después, me tocó liderar un
      equipo que mantenía código en el que yo mismo había trabajado.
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
