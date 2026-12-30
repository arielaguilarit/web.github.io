import { useState } from "react";
import { Link } from "react-router-dom";
import { projectCategories, projects } from "../../content/projects";
import { Catalog, ProjectGrid } from "./styles";

export const ProjectCatalog = () => {
  const [category, setCategory] = useState("all");
  const visibleProjects = projects.filter(
    (project) => category === "all" || project.category === category,
  );

  return (
    <Catalog aria-labelledby="project-catalog-title" data-section-rise>
      <h2 id="project-catalog-title">Catálogo de proyectos</h2>
      <div className="catalog-filter">
        <label htmlFor="project-category">Filtrar por categoría</label>
        <select
          id="project-category"
          value={category}
          onChange={(event) => setCategory(event.target.value)}
        >
          <option value="all">Todos los proyectos</option>
          {projectCategories.map((item) => (
            <option key={item} value={item}>
              {item}
            </option>
          ))}
        </select>
      </div>
      <p role="status" className="catalog-count">
        {visibleProjects.length} de {projects.length} proyectos
      </p>
      <ProjectGrid aria-label="Proyectos del catálogo">
        {visibleProjects.map((project) => (
          <li key={project.id}>
            <article
              aria-labelledby={`project-${project.id}`}
              data-card-reveal={project.route ? "action" : "info"}
            >
              <p className="project-category">{project.category}</p>
              <h3 id={`project-${project.id}`}>{project.title}</h3>
              <p className="project-status">{project.status}</p>
              <p>{project.description}</p>
              <dl>
                <div>
                  <dt>Tecnologías</dt>
                  <dd>{project.technologies}</dd>
                </div>
                <div>
                  <dt>Aporte y decisiones</dt>
                  <dd>{project.contribution}</dd>
                </div>
                <div>
                  <dt>Evidencia y resultados</dt>
                  <dd>{project.evidence}</dd>
                </div>
              </dl>
              {project.route && (
                <Link
                  className="editorial-card-link"
                  data-decision-pointer="card"
                  to={project.route}
                  data-analytics-action={`project-${project.id}`}
                >
                  <span className="decision-hit-art">{project.linkLabel}</span>
                </Link>
              )}
            </article>
          </li>
        ))}
      </ProjectGrid>
    </Catalog>
  );
};
