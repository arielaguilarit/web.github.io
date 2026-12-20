import { useState } from "react";
import { scenarios, simulate, stations } from "./simulation";
import type { Scenario } from "./simulation";
import { LabDisclosure } from "../labs/LabDisclosure";
import { Lab } from "../labs/styles";
import { Diagram } from "../labs/Diagram";

const label = (name: string) =>
  name === "Cola de errores" ? "DLQ · Solo si se agotan los intentos" : name;
export function EventLab() {
  const [scenario, setScenario] = useState<Scenario>("Entrega normal");
  const [count, setCount] = useState(0);
  const steps = simulate(scenario);
  const history = steps.slice(0, count);
  const current = history.at(-1);
  const finished = count === steps.length;
  return (
    <Lab aria-labelledby="lab-title">
      <h2 id="lab-title">El recorrido de un evento</h2>
      <p>
        Elige un escenario y sigue un pedido ficticio paso a paso. Compara cuándo se reserva el
        inventario y cuándo el mensaje termina en la cola de errores. Las esperas son simuladas.
      </p>
      <fieldset>
        <legend>Escenario</legend>
        {scenarios.map((option) => (
          <label key={option}>
            <input
              type="radio"
              name="scenario"
              checked={scenario === option}
              onChange={() => {
                setScenario(option);
                setCount(0);
              }}
            />
            {option}
          </label>
        ))}
      </fieldset>
      <div className="panel">
        <div className="caption">PedidoCreado · P-042</div>
        <Diagram
          nodes={stations.map(label)}
          active={current && label(current.station)}
          metrics={{
            Intentos: history.filter((step) => step.station === "Consumidor").length,
            Pasos: count,
          }}
        />
        <div role="status" aria-atomic="true">
          <strong>
            {finished ? "Fin del recorrido" : (current?.station ?? "Listo para publicar")}
          </strong>
          <p>{current?.message ?? "Publica el evento para iniciar la simulación."}</p>
        </div>
        <div className="actions">
          <button type="button" onClick={() => setCount(finished ? 1 : count + 1)}>
            {finished ? "Volver a publicar" : count ? "Siguiente paso" : "Publicar evento"}
          </button>
          <button type="button" onClick={() => setCount(0)}>
            Reiniciar
          </button>
        </div>
      </div>
      <h3>Registro de eventos</h3>
      {count === 0 ? (
        <p>Sin actividad.</p>
      ) : (
        <ol className="log">
          {history.map(({ station, message }, index) => (
            <li key={index}>
              <strong>{station}</strong> · {message}
            </li>
          ))}
        </ol>
      )}
      <LabDisclosure label="¿Por qué limitar los reintentos?">
        <p>
          Una espera creciente permite que el servicio se recupere. Tras tres intentos, la cola de
          errores aísla el mensaje para que otros pedidos puedan avanzar. En un sistema real, el
          consumidor debería reconocer el identificador del evento para evitar reservas duplicadas
          si se pierde una confirmación.
        </p>
      </LabDisclosure>
    </Lab>
  );
}
