import { contributions } from "../../../content/landing";
import { SkillGroups } from "../Skills/styles";

const Contribution = () => (
  <>
    <p className="section-eyebrow">Trabajo con equipos</p>
    <h2>En qué puedo aportar</h2>
    <p>
      Ese enfoque cobra sentido cuando una plataforma crece: necesita integrar lo que ya existe, dar
      independencia a sus módulos y ayudar al equipo a entregar con confianza.
    </p>
    <SkillGroups>
      {contributions.map(([title, description]) => (
        <article key={title} data-card-reveal="info">
          <h3>{title}</h3>
          <p>{description}</p>
        </article>
      ))}
    </SkillGroups>
  </>
);

export default Contribution;
