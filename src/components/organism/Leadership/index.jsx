import { Principles } from "./styles";

const focusAreas = [
  {
    title: "Entender qué está fallando",
    description:
      "Sigo el recorrido del usuario para encontrar qué tarea se repite, qué dependencia limita el cambio o qué problema enfrenta el equipo.",
  },
  {
    title: "Elegir un cambio viable",
    description:
      "Comparamos alternativas y acordamos una mejora que podamos probar, desplegar y revertir.",
  },
  {
    title: "Comprobar el resultado",
    description:
      "Contrastamos las pruebas y señales de rendimiento para saber qué mejoró y qué falta resolver.",
  },
];

const Leadership = () => (
  <>
    <p className="section-eyebrow">Del diagnóstico a la entrega</p>
    <h2>Mi enfoque</h2>
    <p>
      La tecnología no es el punto de partida. Primero entiendo el problema; después decidimos con
      el equipo qué cambiar y cómo comprobar el resultado.
    </p>
    <Principles>
      {focusAreas.map((area) => (
        <article key={area.title} data-card-reveal="info">
          <h3>{area.title}</h3>
          <p>{area.description}</p>
        </article>
      ))}
    </Principles>
  </>
);

export default Leadership;
