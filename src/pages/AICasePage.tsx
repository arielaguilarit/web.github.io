import styled from "styled-components";
import { ROUTES } from "../app/routes";
import PageHeader from "../components/shared/PageHeader";
import { RouteMotionLink } from "../components/shared/RouteMotionLink";
import { CaseSections, DetailContent, DetailPage } from "../components/shared/styles";
import { aiCase, aiEvidence, deliveryStages } from "../content/aiEngineering";

const CaseReading = styled.div`
  display: grid;
  gap: 44px;
  > section > p { max-width: 78ch; }
  > section > p + p { margin-top: 12px; }
  .delivery-flow {
    display: grid;
    grid-template-columns: repeat(3, minmax(0,1fr));
    gap: 12px;
    padding: clamp(12px, 3vw, 24px);
    background: #0f172a;
    border-radius: 16px;
    list-style: none;
    counter-reset: delivery;
    margin: 24px 0 12px;
  }
  .delivery-flow li {
    counter-increment: delivery;
    min-width: 0;
    padding: 18px;
    border: 1px solid #2d6969;
    border-radius: 12px;
    background: #1e293b;
    color: #e2e8f0;
  }
  .delivery-flow li::before {
    content: counter(delivery, decimal-leading-zero);
    display: block;
    color: #99f6e4;
    font-weight: 850;
    font-size: .84rem;
  }
  .delivery-flow li[data-human="true"] { border-color: #5eead4; background: #134e4a; }
  .delivery-flow h3 { margin: 10px 0; color: #f8fafc; font-size: 1.1rem; }
  .delivery-flow p { color: #e2e8f0; font-size: .95rem; }
  .delivery-flow strong { display: block; margin-top: 12px; font-size: .84rem; color: #99f6e4; }
  figcaption { max-width: 78ch; color: #475569; font-size: .93rem; }
  .optional-evidence { margin-top: 18px; border: 1px solid #cbd5e1; border-radius: 14px; background: #f1f5f9; padding: clamp(14px, 3vw, 22px); }
  .optional-evidence summary { cursor: pointer; color: #0f766e; font-weight: 800; line-height: 1.5; }
  .optional-evidence summary:focus-visible { outline: 2px solid #0f766e; outline-offset: 4px; }
  .optional-evidence[open] > summary { margin-bottom: 20px; }
  .case-evidence h3 { margin-bottom: 10px; font-size: 1.15rem; }
  .case-evidence .case-number { color: #0f766e; font-size: clamp(1.2rem, 2.8vw, 1.7rem); font-weight: 850; margin-bottom: 10px; }
  .case-evidence a { display: inline-block; margin-top: 16px; }
  @media (max-width: 760px) { .delivery-flow { grid-template-columns: 1fr; } }
`;

export default function AICasePage() {
  return (
    <DetailPage>
      <PageHeader
        eyebrow="Caso de ingeniería asistida por IA"
        title={aiCase.title}
        description={aiCase.intro}
      />
      <DetailContent>
        <CaseReading>
          <section>
            <h2>El punto de partida</h2>
            <p>
              Quería que mi web personal fuera algo más que una presentación. La convertí en un
              espacio para experimentar con la evolución de software y entender qué podía delegar en
              la IA sin perder calidad ni control sobre lo que se publicaba.
            </p>
            <p>
              Una propuesta de código podía parecer correcta, pero necesitaba una forma repetible de
              validar que no rompía otras partes del sitio. El desafío era establecer un proceso de
              ingeniería, no simplemente utilizar un modelo más potente.
            </p>
          </section>
          <section>
            <h2>Del ticket a una entrega verificable</h2>
            <p>
              Organicé el trabajo en tareas con criterios claros, reglas en el repositorio y un
              flujo de integración que conserva la revisión humana. Cada paso deja una evidencia
              para decidir si el siguiente puede comenzar.
            </p>
            <figure>
              <ol className="delivery-flow" aria-label="Etapas del flujo de entrega">
                {deliveryStages.map((stage) => (
                  <li
                    key={stage.title}
                    data-human={stage.title === "Aprobación humana" ? "true" : undefined}
                  >
                    <h3>{stage.title}</h3>
                    <p>{stage.action}</p>
                    <strong>{stage.evidence}</strong>
                  </li>
                ))}
              </ol>
              <figcaption>
                Flujo de referencia del portafolio. Las etapas describen responsabilidades y
                controles; no representan una ejecución autónoma completa ni implican que cada rol
                sea un agente distinto en todos los cambios.
              </figcaption>
            </figure>
          </section>
          <section>
            <h2>Qué cambió en la forma de trabajar</h2>
            <p>
              Pasé de revisar propuestas caso a caso a contar con reglas compartidas, pruebas
              automáticas y una revisión previa al despliegue. Eso permite detectar problemas antes
              de publicar y mantener un registro de cada decisión.
            </p>
            <p>
              El proceso partió con un conjunto pequeño de pruebas y fue creciendo al evolucionar el
              sitio. La evidencia técnica está disponible para quien quiera profundizar.
            </p>
            <details className="optional-evidence">
              <summary>Evidencia técnica y referencias (lectura opcional)</summary>
              <CaseSections className="case-evidence">
                {aiEvidence.map((entry) => (
                  <section key={entry.title}>
                    <h3>{entry.title}</h3>
                    <p className="case-number">{entry.result}</p>
                    <p>{entry.detail}</p>
                    <a href={entry.href}>{entry.link}</a>
                  </section>
                ))}
              </CaseSections>
            </details>
          </section>
          <section>
            <h2>Lo que aprendí cuando algo falló</h2>
            <p>
              En una evolución editorial, una prueba móvil fallaba al volver a una sección: la
              inercia del desplazamiento dejaba el texto fuera de pantalla. La corrección no fue
              eliminar la prueba ni relajar sus controles, sino comprobar la posición real de la
              sección antes de evaluar el comportamiento.
            </p>
            <p>
              También encontré un entorno donde faltaba el navegador requerido para ejecutar
              Playwright. Hice explícito ese impedimento y conservé la validación canónica en GitHub
              Actions, sin declarar que las pruebas locales habían aprobado.
            </p>
            <details className="optional-evidence">
              <summary>Revisar los cambios y las pruebas (lectura opcional)</summary>
              <p>
                <a href="https://github.com/arielaguilarit/web.github.io/pull/74">
                  PR #74 · Corrección y evidencia de navegación
                </a>
              </p>
              <p>
                <a href="https://github.com/arielaguilarit/web.github.io/pull/73">
                  PR #73 · Prevalidación de navegador
                </a>
              </p>
            </details>
          </section>
          <section>
            <h2>La responsabilidad que no delego</h2>
            <p>
              La IA puede ayudar a construir una solución, pero la responsabilidad de mantenerla
              sigue siendo humana. Como responsable del proyecto, decido el alcance, reviso la
              propuesta y la evidencia, apruebo la integración y compruebo que la entrega cumple lo
              acordado.
            </p>
            <p>
              Estos resultados muestran que los controles funcionan en escenarios verificables. No
              miden por sí solos cuánto tiempo ahorro ni demuestran que un equipo de agentes pueda
              completar cualquier tarea sin supervisión. Quiero medir también la recuperación, el
              retrabajo y las intervenciones evitables.
            </p>
            <p>
              <RouteMotionLink to={ROUTES.ai}>
                Volver a los fundamentos de AI Engineering
              </RouteMotionLink>
            </p>
            <p>
              <RouteMotionLink
                to={`${ROUTES.lab}?demo=agentes`}
                data-analytics-action="demo-agentes"
              >
                Probar la simulación del flujo de agentes
              </RouteMotionLink>
            </p>
            <p>
              La simulación del laboratorio utiliza un ticket ficticio y no ejecuta agentes ni
              despliegues reales.
            </p>
          </section>
        </CaseReading>
      </DetailContent>
    </DetailPage>
  );
}
