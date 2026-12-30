import { ROUTES } from "../../../app/routes";
import { useState } from "react";
import { getActiveTitleEntry } from "../../../app/editorialTitlePlans";
import Avatar from "../Avatar";
import EditorialChapter from "../../shared/EditorialChapter";
import EditorialHeading from "../../shared/EditorialHeading";
import Observatory from "./Observatory";
import { RouteMotionLink } from "../../shared/RouteMotionLink";
import { useSectionJump } from "../../../app/useSectionJump";
import { Hero, HeroActions, ProfileStrip } from "./styles";

const heroTitle = "Lidero la evolución de plataformas digitales";
const About = () => {
  const [homeEntry] = useState(() => getActiveTitleEntry(ROUTES.home));
  const jump = useSectionJump();
  return (
    <Hero className="cinema-home">
      <div className="decision-space" aria-hidden="true" />
      <div className="hero-shell">
        <div className="hero-grid">
          <div className="hero-copy">
            <EditorialChapter className="hero-kicker" label="Technical Lead · IA" />
            <h1 className="hero-identity">Ariel Aguilar</h1>
            <EditorialHeading
              as="h2"
              className="hero-heading"
              title={heroTitle}
              titleEntry={homeEntry}
              editorialPath={ROUTES.home}
            />
            <p
              className="hero-lead"
              data-cinema-lead
              data-editorial-lead
              data-editorial-return={homeEntry ? "" : undefined}
            >
              Diseño y llevo a producción cambios en plataformas que no pueden detenerse. Conecto
              arquitectura, ingeniería y negocio para que la evolución del sistema se traduzca en
              una mejor experiencia.
            </p>
            <HeroActions className="hero-actions-cinema">
              <RouteMotionLink
                magnetic
                className="hero-primary"
                to={ROUTES.spaCase}
                data-analytics-action="case-spa"
              >
                Ver caso real <span aria-hidden="true">→</span>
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
              <RouteMotionLink to={ROUTES.lab}>Engineering Lab</RouteMotionLink>
            </HeroActions>
          </div>
          <Observatory />
          <p className="hero-context">
            Mi recorrido va desde construir aplicaciones e integrar sistemas hasta liderar su
            evolución técnica. Este sitio conecta casos reales, decisiones de arquitectura y
            experimentos que me permiten seguir aprendiendo.
          </p>
        </div>
        <ProfileStrip>
          <Avatar />
          <figure className="decision-media-frame">
            <img
              src={`${import.meta.env.BASE_URL}images/career-evolution-hero.webp`}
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
