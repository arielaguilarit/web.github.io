import { ROUTES } from "../../../app/routes";
import type { CSSProperties } from "react";
import { editorialTiming, getActiveTitleEntry } from "../../../app/editorialTitlePlans";
import Avatar from "../Avatar";
import EditorialChapter from "../../shared/EditorialChapter";
import EditorialHeading from "../../shared/EditorialHeading";
import Observatory from "./Observatory";
import { RouteMotionLink } from "../../shared/RouteMotionLink";
import { useSectionJump } from "../../../app/useSectionJump";
import { Hero, HeroActions, ProfileStrip } from "./styles";

const heroTitle = "Cómo modernizar una plataforma en uso";
const heroLeadStyle = {
  "--editorial-lead-delay": `${editorialTiming(heroTitle, ROUTES.home).leadDelay}ms`,
} as CSSProperties;

const About = () => {
  const jump = useSectionJump();
  return (
    <Hero className="cinema-home">
      <div className="decision-space" aria-hidden="true" />
      <div className="hero-shell">
        <div className="hero-grid">
          <div className="hero-copy">
            <EditorialChapter className="hero-kicker" label="Ingeniería de software" />
            <h1 className="hero-identity">Ariel Aguilar</h1>
            <EditorialHeading
              as="h2"
              className="hero-heading"
              title={heroTitle}
              titleEntry={getActiveTitleEntry(ROUTES.home)}
              editorialPath={ROUTES.home}
            />
            <p className="hero-lead" data-cinema-lead data-editorial-lead style={heroLeadStyle}>
              Trabajo con equipos que necesitan cambiar un sistema mientras sigue en producción. Mi
              primera pregunta es qué parte del cambio podemos probar y revertir por separado.
            </p>
            <HeroActions className="hero-actions-cinema">
              <RouteMotionLink magnetic className="hero-primary" to={ROUTES.lab}>
                Engineering Lab <span aria-hidden="true">→</span>
              </RouteMotionLink>
              <a
                href="#lab-preview-title"
                className="observe-mobile"
                onClick={(event) => jump(event, "#lab-preview-title")}
              >
                Explorar diagrama <span aria-hidden="true">↓</span>
              </a>
              <RouteMotionLink magnetic to={ROUTES.career}>
                Conocer mi evolución profesional
              </RouteMotionLink>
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
          <figure className="decision-media-frame">
            <img
              src={`${import.meta.env.BASE_URL}images/career-evolution-hero.jpg`}
              alt="Evolución desde el desarrollo de software hasta el liderazgo técnico de plataformas y equipos"
              width="1672"
              height="941"
              loading="lazy"
            />
          </figure>
        </ProfileStrip>
      </div>
    </Hero>
  );
};

export default About;
