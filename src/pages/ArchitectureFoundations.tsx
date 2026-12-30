import styled from "styled-components";
import { ROUTES } from "../app/routes";
import { RouteMotionLink } from "../components/shared/RouteMotionLink";
import { architectureReferences, architectureTopics } from "../content/architecture";

const Foundations = styled.div`
  display: grid;
  gap: 36px;
  .foundations-intro, .foundations-outro, .foundations-references {
    max-width: 76ch;
  }
  .foundations-intro p + p, .foundations-outro p + p { margin-top: 14px; }
  .foundation-list { display: grid; gap: 24px; }
  .foundation-card {
    min-width: 0;
    padding: clamp(20px, 4vw, 36px);
    border: 1px solid #e2e8f0;
    border-radius: 18px;
    background: #fff;
    box-shadow: 0 8px 24px rgba(15,23,42,.06);
  }
  .foundation-number {
    color: #0f766e;
    font-size: .78rem;
    font-weight: 800;
    letter-spacing: .08em;
    text-transform: uppercase;
  }
  h3 { margin: 8px 0; font-size: clamp(1.5rem, 3vw, 2rem); letter-spacing: -.035em; }
  .foundation-question { color: #0f766e; font-weight: 700; margin-bottom: 14px; }
  .foundation-diagram {
    margin: 22px 0;
    padding: clamp(12px, 3vw, 24px);
    border-radius: 14px;
    background: #0f172a;
    color: #e2e8f0;
    display: grid;
    gap: 10px;
    text-align: center;
    min-width: 0;
  }
  .diagram-entry { color: #99f6e4; font-weight: 750; }
  .diagram-connector { color: #5eead4; line-height: 1; }
  .diagram-boundary {
    display: grid;
    gap: 12px;
    border: 1px solid #2dd4bf;
    border-radius: 10px;
    padding: 12px;
  }
  .diagram-boundary[data-independent="true"] { border-style: dashed; }
  .diagram-boundary-label { color: #99f6e4; font-size: .87rem; font-weight: 700; }
  .diagram-nodes {
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: 8px;
  }
  .diagram-node {
    min-width: 0;
    background: #134e4a;
    border: 1px solid #2dd4bf;
    border-radius: 8px;
    color: #f0fdfa;
    padding: 10px 8px;
    overflow-wrap: anywhere;
    font-size: .83rem;
    line-height: 1.4;
  }
  .diagram-boundary[data-independent="true"] .diagram-node { background: #1e293b; }
  figcaption { font-size: .85rem; line-height: 1.5; }
  .foundation-tradeoffs {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 18px;
    margin-bottom: 24px;
  }
  dt { color: #0f172a; font-weight: 800; margin-bottom: 6px; }
  dd { color: #475569; margin: 0; }
  .foundation-experience {
    padding-left: 16px;
    border-left: 3px solid #0f766e;
    display: grid;
    gap: 6px;
  }
  .foundation-experience h4 { color: #0f766e; font-size: 1rem; }
  .foundations-references ul { display: grid; gap: 8px; padding-left: 20px; }
  @media (max-width: 600px) {
    .foundation-tradeoffs, .diagram-nodes { grid-template-columns: 1fr; }
  }
`;

export const ArchitectureFoundations = () => (
  <Foundations>
    <section className="foundations-intro">
      <h2>Diseñar para evolucionar</h2>
      <p>
        La arquitectura de software empieza por decidir qué responsabilidades deben convivir, cuáles
        necesitan independencia y cómo se comunican. A lo largo de mi trayectoria, esas decisiones
        han sido tan importantes como las herramientas utilizadas.
      </p>
      <p>
        Este recorrido usa un ejemplo ficticio de pedidos, inventario y envíos para comparar cuatro
        enfoques. No son etapas obligatorias de madurez: un monolito modular puede ser la mejor
        decisión, los servicios y las interfaces pueden distribuirse por separado, y una SPA
        responde al modo en que el usuario navega.
      </p>
    </section>
    <div className="foundation-list">
      {architectureTopics.map((topic, index) => (
        <section
          key={topic.id}
          className="foundation-card"
          aria-labelledby={`foundation-${topic.id}`}
        >
          <p className="foundation-number">Enfoque 0{index + 1}</p>
          <h3 id={`foundation-${topic.id}`}>{topic.title}</h3>
          <p className="foundation-question">{topic.question}</p>
          <p>{topic.explanation}</p>
          <figure className="foundation-diagram">
            <div className="diagram-entry">{topic.diagram.entry}</div>
            <span className="diagram-connector" aria-hidden="true">
              ↓
            </span>
            <div className="diagram-boundary" data-independent={topic.diagram.independent}>
              <div className="diagram-boundary-label">{topic.diagram.boundary}</div>
              <div className="diagram-nodes">
                {topic.diagram.nodes.map((node) => (
                  <div key={node} className="diagram-node">
                    {node}
                  </div>
                ))}
              </div>
            </div>
            <figcaption>{topic.diagram.caption}</figcaption>
          </figure>
          <dl className="foundation-tradeoffs">
            <div>
              <dt>Qué aporta</dt>
              <dd>{topic.benefit}</dd>
            </div>
            <div>
              <dt>Qué exige</dt>
              <dd>{topic.cost}</dd>
            </div>
          </dl>
          <div className="foundation-experience">
            <h4>Desde mi experiencia</h4>
            <p>{topic.experience}</p>
          </div>
        </section>
      ))}
    </div>
    <section className="foundations-outro">
      <h2>De la decisión al resultado</h2>
      <p>
        En el caso de evolución de plataforma, el desafío no era reunir todo en una sola aplicación,
        sino mantener la independencia de los módulos sin volver a cargar lo que ya estaba
        disponible. El caso explica el diagnóstico, la decisión, su costo y el resultado observado.
      </p>
      <p>
        <RouteMotionLink to={ROUTES.spaCase} data-analytics-action="case-spa">
          Ver caso de evolución de plataforma
        </RouteMotionLink>
      </p>
      <p>
        <RouteMotionLink
          to={`${ROUTES.lab}?demo=microfrontends`}
          data-analytics-action="demo-microfrontends"
        >
          Explorar la simulación de navegación
        </RouteMotionLink>
      </p>
      <p>
        La simulación es un ejemplo local, no una reproducción de sistemas ni datos de producción.
      </p>
    </section>
    <section className="foundations-references">
      <h2>Lecturas para profundizar</h2>
      <ul>
        {architectureReferences.map((reference) => (
          <li key={reference.href}>
            <a href={reference.href}>{reference.title}</a>
          </li>
        ))}
      </ul>
    </section>
  </Foundations>
);
