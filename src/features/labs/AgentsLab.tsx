import { useLayoutEffect, useReducer, useRef } from "react";
import { Diagram } from "./Diagram";
import { LabDisclosure } from "./LabDisclosure";
import { Lab } from "./styles";
import { roles, ticket, workflow } from "./workflow";

export function AgentsLab() {
  const [state, dispatch] = useReducer(workflow, ticket);
  const nextAction = useRef<HTMLButtonElement>(null);
  const restart = useRef<HTMLButtonElement>(null);
  const moveFocus = useRef(false);
  const finished = state.outcome !== "pendiente";

  useLayoutEffect(() => {
    if (!moveFocus.current) return;
    moveFocus.current = false;
    (finished ? restart : nextAction).current?.focus();
  }, [finished, state]);

  function act(action: Parameters<typeof dispatch>[0]) {
    if (action === "reset" && state === ticket) {
      nextAction.current?.focus();
      return;
    }
    moveFocus.current = true;
    dispatch(action);
  }

  const actions = {
    Análisis: "Analizar ticket",
    Desarrollo: state.defect ? "Corregir propuesta" : "Preparar cambio",
    Calidad: "Ejecutar prueba",
  };
  return (
    <Lab aria-labelledby="lab-title">
      <h2 id="lab-title">Del ticket a la revisión humana</h2>
      <p>
        Simula cómo colaboran tres agentes para corregir el filtro de proyectos. Introduce un fallo
        en desarrollo y observa quién lo detecta. Tú decides si se publica el cambio ficticio.
      </p>
      <div className="panel">
        <div className="caption">DEMO-01 · Restaurar el catálogo</div>
        <Diagram
          nodes={roles}
          active={state.role}
          metrics={{
            Acciones: state.log.length,
            Pruebas: state.checks,
            Devoluciones: state.returns,
          }}
        />
        <div role="status" aria-atomic="true">
          <strong>{finished ? "Fin de la simulación" : state.role}</strong>
          <p>
            {state.log.at(-1)?.message ?? "Al borrar el filtro, algunos proyectos siguen ocultos."}
          </p>
        </div>
        <div className="actions">
          {!finished &&
            (state.role === "Revisión humana" ? (
              <>
                <button type="button" ref={nextAction} onClick={() => act("approve")}>
                  Aprobar entrega
                </button>
                <button type="button" onClick={() => act("reject")}>
                  Rechazar entrega
                </button>
              </>
            ) : (
              <>
                <button type="button" ref={nextAction} onClick={() => act("advance")}>
                  {actions[state.role]}
                </button>
                {state.role === "Desarrollo" && !state.defect && (
                  <button type="button" onClick={() => act("inject")}>
                    Introducir fallo
                  </button>
                )}
              </>
            ))}
          <button type="button" ref={restart} onClick={() => act("reset")}>
            Reiniciar
          </button>
        </div>
      </div>
      <h3>Historial del ticket</h3>
      {state.log.length === 0 ? (
        <p>El ticket espera el análisis inicial.</p>
      ) : (
        <ol className="log">
          {state.log.map((entry, i) => (
            <li key={i}>
              <strong>{entry.role}</strong> · {entry.message}
            </li>
          ))}
        </ol>
      )}
      <LabDisclosure label="¿Qué se está simulando?">
        <p>
          Las respuestas siguen reglas locales. La prueba comprueba un único criterio. Antes de
          aprobar, una persona también revisaría el alcance, la accesibilidad y los posibles efectos
          sobre otras rutas. Esta demo no llama a modelos de IA ni modifica repositorios.
        </p>
      </LabDisclosure>
    </Lab>
  );
}
