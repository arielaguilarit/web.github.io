import { principles } from "../../../content/landing";
import { Principles as PrincipleGrid } from "../Leadership/styles";

const EngineeringPrinciples = () => (
  <>
    <p className="section-eyebrow">Criterios para decidir</p>
    <h2>Principios de ingeniería</h2>
    <p>
      Antes de cerrar una decisión, hago cuatro preguntas. Nos ayudan a discutir opciones, reconocer
      sus consecuencias y dejar claro por qué elegimos una de ellas.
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
