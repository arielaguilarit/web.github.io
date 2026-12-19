import { contributions } from "../../../content/landing";
import { SkillGroups } from "../Skills/styles";

const Contribution = () => (
  <>
    <p className="section-eyebrow">Trabajo con equipos</p>
    <h2>En qué puedo aportar</h2>
    <p>
      El punto de partida puede ser una integración frágil, una entrega difícil de repetir o una
      decisión de arquitectura pendiente.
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
