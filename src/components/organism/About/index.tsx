import { ROUTES } from "../../../app/routes";
import Avatar from "../Avatar";
import Observatory from "./Observatory";
import { RouteMotionLink } from "../../shared/RouteMotionLink";
import { useSectionJump } from "../../../app/useSectionJump";
import { Hero, HeroActions, ProfileStrip } from "./styles";

const About = () => {
  const jump = useSectionJump();
  return (
    <Hero>
      <div className="hero-shell">
        <div className="hero-grid">
          <div className="hero-copy">
            <p className="hero-kicker">Ingeniería de software</p>
            <h1 className="hero-identity">Ariel Aguilar</h1>
            <h2 className="hero-heading">Cómo modernizar una plataforma en uso</h2>
            <p className="hero-lead">
              Trabajo con equipos que necesitan cambiar un sistema mientras sigue en producción. Mi
              primera pregunta es qué parte del cambio podemos probar y revertir por separado.
            </p>
            <HeroActions>
              <RouteMotionLink className="hero-primary" to={ROUTES.lab}>
                Engineering Lab <span aria-hidden="true">→</span>
              </RouteMotionLink>
              <a
                href="#lab-preview-title"
                className="observe-mobile"
                onClick={(event) => jump(event, "#lab-preview-title")}
              >
                Explorar diagrama <span aria-hidden="true">↓</span>
              </a>
              <RouteMotionLink to={ROUTES.career}>Conocer mi evolución profesional</RouteMotionLink>
              <RouteMotionLink to={ROUTES.spaCase}>
                Ver caso de evolución de plataforma
              </RouteMotionLink>
            </HeroActions>
          </div>
          <Observatory />
          <p className="hero-context">
            En este sitio aplico ese enfoque a mi propio trabajo. Empecé con una página personal en
            React y fui incorporando TypeScript, pruebas automáticas y un laboratorio de
            arquitectura. Hoy uso IA para preparar cambios que reviso antes de integrarlos.
          </p>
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
};

export default About;
