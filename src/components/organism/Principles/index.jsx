import { principles } from "../../../content/landing";
import { Principles as PrincipleGrid } from "../Leadership/styles";

const EngineeringPrinciples = () => (
  <>
    <p className="section-eyebrow">Criterios para decidir</p>
    <h2>Principios de ingeniería</h2>
    <p>
      Antes de aprobar un cambio, reviso qué ganamos, qué riesgo asumimos y cómo sabremos si
      funcionó.
    </p>
    <PrincipleGrid>
      {principles.map(([title, description]) => (
        <article key={title} data-card-reveal="info">
          <h3>{title}</h3>
          <p>{description}</p>
        </article>
      ))}
    </PrincipleGrid>
  </>
);

export default EngineeringPrinciples;
