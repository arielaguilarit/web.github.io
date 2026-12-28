import { contributions } from "../../../content/landing";
import { SkillGroups } from "../Skills/styles";

const Contribution = () => (
  <>
    <p className="section-eyebrow">Trabajo con equipos</p>
    <h2>En qué puedo aportar</h2>
    <p>
      Estas son las capacidades que aplico según la necesidad: desde resolver una integración hasta
      acompañar una modernización y mejorar la forma en que el equipo entrega software.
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
