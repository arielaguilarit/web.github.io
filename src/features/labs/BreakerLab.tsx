import { useReducer } from "react";
import { initial, breaker, states } from "./breaker";
import { Diagram } from "./Diagram";
import { LabDisclosure } from "./LabDisclosure";
import { Lab } from "./styles";

export function BreakerLab() {
  const [state, dispatch] = useReducer(breaker, initial);
  return (
    <Lab aria-labelledby="lab-title">
      <h2 id="lab-title">Cuando un servicio deja de responder</h2>
      <p>
        Simula una caída, envía tres solicitudes y compara cuántas llegan al servicio. Después,
        restablécelo y prueba la recuperación.
      </p>
      <div className="panel">
        <div className="caption">
          Servicio {state.available ? "disponible" : "caído"} · Reloj simulado +{state.time} s
        </div>
        <Diagram
          nodes={states}
          active={state.mode}
          metrics={{
            "Sin protección": state.requests,
            "Con protección": state.requests - state.blocked,
            Bloqueadas: state.blocked,
          }}
        />
        <div role="status" aria-atomic="true">
          <strong>Circuito · {state.mode}</strong>
          <p>{state.result}</p>
        </div>
        <div className="actions">
          <button type="button" onClick={() => dispatch("toggle")}>
            {state.available ? "Simular caída" : "Restablecer servicio"}
          </button>
          <button type="button" onClick={() => dispatch("request")}>
            Enviar solicitud
          </button>
          <button
            type="button"
            disabled={state.mode !== "Abierto"}
            onClick={() => dispatch("wait")}
          >
            Avanzar 5 s
          </button>
          <button type="button" onClick={() => dispatch("reset")}>
            Reiniciar
          </button>
        </div>
      </div>
      <LabDisclosure label="¿Qué sucede si la prueba también falla?">
        <p>
          Tras la espera, el estado semiabierto permite una sola prueba. Si falla, el circuito
          vuelve a abrirse. Si responde, se cierra y permite el tráfico. El ejemplo procesa
          solicitudes en serie y compara llamadas al servicio, sin medir latencia.
        </p>
      </LabDisclosure>
    </Lab>
  );
}
