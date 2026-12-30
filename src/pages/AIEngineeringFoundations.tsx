import styled from "styled-components";
import { ROUTES } from "../app/routes";
import { RouteMotionLink } from "../components/shared/RouteMotionLink";
import { aiApproaches } from "../content/aiEngineering";

const Reading = styled.div`
  display: grid;
  gap: 28px;
  > section { max-width: 80ch; }
  .ai-approaches { display: grid; gap: 18px; max-width: none; }
  .ai-approach {
    min-width: 0;
    padding: clamp(20px, 4vw, 32px);
    border: 1px solid #e2e8f0;
    border-radius: 18px;
    background: #fff;
    box-shadow: 0 8px 24px rgba(15,23,42,.06);
  }
  .ai-approach h3 { font-size: clamp(1.4rem, 3vw, 1.8rem); margin: 8px 0; letter-spacing: -.03em; }
  .ai-question, .ai-stage { color: #0f766e; font-weight: 750; margin-bottom: 10px; }
  .ai-stage { font-size: .78rem; text-transform: uppercase; letter-spacing: .08em; }
  .ai-experience { margin-top: 18px; border-left: 3px solid #0f766e; padding-left: 16px; }
  .ai-experience h4 { margin-bottom: 6px; color: #0f766e; }
  p + p { margin-top: 12px; }
`;

export const AIEngineeringFoundations = () => (
  <Reading>
    <section>
      <h2>Más allá de generar código</h2>
      <p>
        Incorporar IA al desarrollo no consiste solamente en escribir instrucciones para un modelo.
        Lo importante es conectar las capacidades de la IA con las decisiones, los estándares y la
        forma en que un equipo entrega software.
      </p>
    </section>
    <section className="ai-approaches" aria-label="Enfoques de ingeniería asistida por IA">
      {aiApproaches.map((approach, index) => (
        <article className="ai-approach" key={approach.title}>
          <p className="ai-stage">Enfoque 0{index + 1}</p>
          <h3>{approach.title}</h3>
          <p className="ai-question">{approach.question}</p>
          <p>{approach.description}</p>
          <div className="ai-experience">
            <h4>Desde mi experiencia</h4>
            <p>{approach.experience}</p>
          </div>
        </article>
      ))}
    </section>
    <section>
      <h2>Cómo reviso los cambios</h2>
      <p data-component-rise="highlight">
        Defino qué se necesita demostrar antes de integrar. Cuando una prueba falla, no tomo su
        estado como una explicación: reviso la evidencia, identifico la causa y vuelvo a validar.
      </p>
      <p>En este portafolio puedes recorrer tanto el caso real como una simulación del flujo.</p>
      <p>
        <RouteMotionLink to={ROUTES.aiCase} data-analytics-action="case-ai">
          Ver el caso real del portafolio
        </RouteMotionLink>
      </p>
      <p>
        <RouteMotionLink to={`${ROUTES.lab}?demo=agentes`} data-analytics-action="demo-agentes">
          Explorar la simulación del flujo de agentes
        </RouteMotionLink>
      </p>
    </section>
  </Reading>
);
