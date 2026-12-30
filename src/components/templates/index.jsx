import { ROUTES } from "../../app/routes";
import { RouteMotionLink } from "../shared/RouteMotionLink";
import { Container, Main } from "./styles";
import About from "../organism/About";
import CareerPreview from "../organism/CareerPreview";
import CasePreview from "../organism/CasePreview";
import Contribution from "../organism/Contribution";
import Leadership from "../organism/Leadership";
import EngineeringPrinciples from "../organism/Principles";
import Skills from "../organism/Skills";

const ContainerApp = () => (
  <Container>
    <Main
      id="main-content"
      tabIndex={-1}
      aria-label="Contenido principal"
      data-cinema-scroll="home"
    >
      <section id="about">
        <About />
      </section>
      <section id="leadership" data-section-rise>
        <Leadership />
      </section>
      <section id="contribution" data-section-rise>
        <Contribution />
      </section>
      <section id="principles" data-section-rise>
        <EngineeringPrinciples />
      </section>
      <section id="career" data-section-rise>
        <CareerPreview />
      </section>
      <section id="case-study">
        <CasePreview />
      </section>
      <section id="skills" data-section-rise>
        <Skills />
        <RouteMotionLink to={ROUTES.aiCase} className="section-cta" data-analytics-action="case-ai">
          Ver el caso real del portafolio
        </RouteMotionLink>
      </section>
      <section id="conversation" data-section-rise>
        <p className="section-eyebrow">El siguiente desafío</p>
        <h2>Conversemos sobre tu próximo desafío</h2>
        <p>
          Si buscas un Technical Lead para evolucionar una plataforma o fortalecer un equipo, me
          interesa conocer el desafío y cómo puedo contribuir.
        </p>
        <a
          className="section-cta"
          data-analytics-action="conversation-email"
          href="mailto:ariel.aguilarit@gmail.com"
        >
          Iniciar una conversación
        </a>
      </section>
      <section id="contact">
        <h2>Contacto</h2>
        <p>
          También puedes encontrarme en{" "}
          <a
            data-analytics-action="contact-linkedin"
            href="https://www.linkedin.com/in/arielaguilarti/"
            target="_blank"
            rel="noreferrer"
          >
            LinkedIn
          </a>{" "}
          y{" "}
          <a
            data-analytics-action="contact-github"
            href="https://github.com/arielaguilarit/"
            target="_blank"
            rel="noreferrer"
          >
            GitHub
          </a>
          , o escribir a{" "}
          <a data-analytics-action="contact-email" href="mailto:ariel.aguilarit@gmail.com">
            ariel.aguilarit@gmail.com
          </a>
          .
        </p>
        <p>
          <a href={`${import.meta.env.BASE_URL}third-party-notices.txt`}>
            Licencias y atribuciones de terceros
          </a>
        </p>
      </section>
    </Main>
  </Container>
);

export default ContainerApp;
