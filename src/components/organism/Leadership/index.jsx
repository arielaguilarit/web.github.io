import { Principles } from "./styles";

const focusAreas = [
  {
    title: "Leer el sistema y sus restricciones",
    description: "Identifico qué módulos intervienen y qué servicios consulta cada uno.",
  },
  {
    title: "Evolucionar de forma incremental",
    description: "Elijo una ruta para probar el cambio antes de extenderlo al resto del sitio.",
  },
  {
    title: "Respaldar decisiones con evidencia",
    description: "Comparo las solicitudes de red con lo que el usuario ve durante la carga.",
  },
  {
    title: "Diseñar más allá de la entrega",
    description:
      "Acuerdo con el equipo qué señales vigilar tras el despliegue y cuándo revertirlo.",
  },
  {
    title: "Compartir la decisión",
    description:
      "Documento qué alternativas descartamos y qué tendría que cambiar para reconsiderarlas.",
  },
  {
    title: "Aplicar IA con responsabilidad",
    description:
      "Pido a la IA que identifique dependencias y contraste hipótesis. Verifico sus conclusiones en el código.",
  },
];

const Leadership = () => (
  <>
    <p className="section-eyebrow">Del diagnóstico a la entrega</p>
    <h2>Mi enfoque</h2>
    <p>
      Cuando una pantalla tarda en cargar, empiezo por reconstruir el recorrido del usuario. Ese
      recorrido guía la conversación con el equipo.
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
