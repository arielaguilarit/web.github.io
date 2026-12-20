import { useState } from "react";
import { Diagram } from "./Diagram";
import { LabDisclosure } from "./LabDisclosure";
import { Lab } from "./styles";
import { modules, navigationCost } from "./navigation";
import type { ModuleName } from "./navigation";

export function NavigationLab() {
  const [route, setRoute] = useState<{ current: ModuleName; visits: number }>({
    current: "Inicio",
    visits: 1,
  });
  const { current, visits } = route;
  const separate = navigationCost(visits, false);
  const shared = navigationCost(visits, true);
  return (
    <Lab aria-labelledby="lab-title">
      <h2 id="lab-title">El coste de navegar</h2>
      <p>
        Imagina que revisas un pedido y consultas el inventario antes de enviarlo. Cambia de módulo
        para comparar dos formas de cargar la misma interfaz.
      </p>
      <div className="panel">
        <div className="caption">Destino · {current}</div>
        <div className="actions" style={{ marginBlock: 16 }}>
          {modules.map((name) => (
            <button
              key={name}
              type="button"
              aria-pressed={current === name}
              onClick={() => {
                if (name !== current) setRoute({ current: name, visits: visits + 1 });
              }}
            >
              {name}
            </button>
          ))}
          <button type="button" onClick={() => setRoute({ current: "Inicio", visits: 1 })}>
            Reiniciar
          </button>
        </div>
        <div role="status">
          Visita {visits} · {current}. Diferencia de solicitudes HTTP:{" "}
          {separate["Total HTTP"] - shared["Total HTTP"]}.
        </div>
        <h3>Hosts independientes</h3>
        <p>Cada cambio inicia otra aplicación y vuelve a consultar sesión y configuración.</p>
        <Diagram
          nodes={["Arranque", "Sesión", "Configuración", current]}
          active={current}
          metrics={separate}
        />
        <h3>SPA con shell persistente</h3>
        <p>
          El shell conserva la sesión y la configuración. Cada entrada solicita los datos del
          módulo.
        </p>
        <Diagram
          nodes={[
            "Shell",
            visits === 1 ? "Sesión" : "Sesión activa",
            visits === 1 ? "Configuración" : "Configuración local",
            current,
          ]}
          active={current}
          metrics={shared}
        />
      </div>
      <LabDisclosure label="¿Qué queda fuera del modelo?">
        <p>
          Contamos dos consultas comunes por arranque y una de datos por visita, incluida la
          inicial. En producción influyen la caché, la descarga de código y la latencia. Menos
          solicitudes por sí solas no demuestran una navegación más rápida.
        </p>
      </LabDisclosure>
    </Lab>
  );
}
