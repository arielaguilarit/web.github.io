import { Principles } from "./styles";

const focusAreas = [
  {
    title: "Leer el sistema y sus restricciones",
    description:
      "Reconstruyo el recorrido del usuario, sus necesidades y los contratos entre los componentes antes de elegir una tecnología.",
  },
  {
    title: "Evolucionar de forma incremental",
    description:
      "Acuerdo con el equipo un cambio que podamos probar, desplegar y revertir sin perder continuidad.",
  },
  {
    title: "Respaldar decisiones con evidencia",
    description:
      "Contrasto métricas y comportamiento, reviso las alternativas y comparto lo aprendido para orientar la siguiente entrega.",
  },
];

const Leadership = () => (
  <>
    <p className="section-eyebrow">Del diagnóstico a la entrega</p>
    <h2>Mi enfoque</h2>
    <p>
      Un cambio comienza por comprender el problema y termina cuando podemos demostrar su resultado.
      Estas son las tres etapas que guían mi trabajo.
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
