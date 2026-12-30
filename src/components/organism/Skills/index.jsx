import { skillGroups } from "../../../content/landing";
import { SkillGroups } from "./styles";

const Skills = () => (
  <>
    <p className="section-eyebrow">Herramientas y prácticas</p>
    <h2>Capacidades técnicas</h2>
    <p>
      Las herramientas permiten llevar esas decisiones a la práctica. En este mismo portafolio uso
      React, TypeScript, Playwright y GitHub Actions para implementar, probar y revisar los cambios,
      incluso cuando interviene IA.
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
