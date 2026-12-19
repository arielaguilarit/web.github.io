import { Link } from "react-router-dom";
import { ROUTES } from "../../../app/routes";
import Avatar from "../Avatar";
import { DiagramPanel, Hero, HeroActions, ProfileStrip } from "./styles";

const labDemo = `${ROUTES.lab}?demo=agentes`;

function LabPreview() {
  return (
    <DiagramPanel aria-labelledby="lab-preview-title">
      <p className="hero-kicker">04 · AI Engineering</p>
      <h2 id="lab-preview-title">Del ticket a la revisión humana</h2>
      <div className="panel-caption">
        <span>DEMO-01</span>
        <span className="panel-status">Simulación</span>
      </div>
      <svg
        className="diagram"
        viewBox="0 0 380 183"
        role="img"
        aria-labelledby="web14-diagram-title"
      >
        <title id="web14-diagram-title">Análisis, Desarrollo, Calidad y Revisión humana</title>
        <path className="diagram-line" d="M114 43H264M318 68V113M264 140H114" />
        <path className="diagram-line" d="m256 38 7 5-7 5m57 57 5 7 5-7m-196 30-7 5 7 5" />
        <rect className="diagram-box" x="6" y="17" width="108" height="51" rx="8" />
        <rect className="diagram-box" x="264" y="17" width="108" height="51" rx="8" />
        <rect className="diagram-box" x="264" y="113" width="108" height="51" rx="8" />
        <rect className="diagram-box diagram-review" x="6" y="113" width="108" height="51" rx="8" />
        <text className="diagram-number" x="16" y="36">
          01
        </text>
        <text x="16" y="54">
          Análisis
        </text>
        <text className="diagram-number" x="275" y="36">
          02
        </text>
        <text x="275" y="54">
          Desarrollo
        </text>
        <text className="diagram-number" x="275" y="132">
          03
        </text>
        <text x="275" y="150">
          Calidad
        </text>
        <text className="diagram-number" x="16" y="132">
          04
        </text>
        <text x="16" y="150">
          Revisión humana
        </text>
        <circle className="diagram-signal" cx="114" cy="43" r="4" aria-hidden="true" />
      </svg>
      <ol className="diagram-mobile" aria-label="Etapas del flujo">
        <li>Análisis</li>
        <li>Desarrollo</li>
        <li>Calidad</li>
        <li>Revisión humana</li>
      </ol>
      <Link to={labDemo} className="diagram-link">
        Ver el flujo de agentes <span aria-hidden="true">→</span>
      </Link>
    </DiagramPanel>
  );
}

const About = () => (
  <Hero>
    <div className="hero-shell">
      <div className="hero-grid">
        <div>
          <p className="hero-kicker">Ingeniería de software</p>
          <h1 className="hero-identity">Ariel Aguilar</h1>
          <h2 className="hero-heading">Cómo modernizar una plataforma en uso</h2>
          <p className="hero-lead">
            Trabajo con equipos que necesitan cambiar un sistema mientras sigue en producción. Mi
            primera pregunta es qué parte del cambio podemos probar y revertir por separado.
          </p>
          <HeroActions>
            <Link className="hero-primary" to={ROUTES.lab}>
              Engineering Lab <span aria-hidden="true">→</span>
            </Link>
            <Link to={ROUTES.career}>Conocer mi evolución profesional</Link>
            <Link to={ROUTES.spaCase}>Ver caso de evolución de plataforma</Link>
          </HeroActions>
          <p className="hero-context">
            En este sitio aplico ese enfoque a mi propio trabajo. Empecé con una página personal en
            React y fui incorporando TypeScript, pruebas automáticas y un laboratorio de
            arquitectura. Hoy uso IA para preparar cambios que reviso antes de integrarlos.
          </p>
        </div>
        <LabPreview />
      </div>
      <ProfileStrip>
        <Avatar />
        <img
          src={`${import.meta.env.BASE_URL}images/career-evolution-hero.jpg`}
          alt="Evolución desde el desarrollo de software hasta el liderazgo técnico de plataformas y equipos"
          width="1672"
          height="941"
          loading="lazy"
        />
      </ProfileStrip>
    </div>
  </Hero>
);

export default About;
