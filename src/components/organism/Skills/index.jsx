import { skillGroups } from "../../../content/landing";
import { SkillGroups } from "./styles";

const Skills = () => (
  <>
    <p className="section-eyebrow">Herramientas y prácticas</p>
    <h2>Capacidades técnicas</h2>
    <p>
      En este portafolio combino React y TypeScript con pruebas de navegación en Playwright. GitHub
      Actions ejecuta los controles en cada propuesta de cambio.
    </p>
    <SkillGroups>
      {skillGroups.map(([title, skills]) => (
        <article key={title} data-card-reveal="info">
          <h3>{title}</h3>
          <ul>
            {skills.map((skill) => (
              <li key={skill}>{skill}</li>
            ))}
          </ul>
        </article>
      ))}
    </SkillGroups>
  </>
);

export default Skills;
