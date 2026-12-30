import { useRef } from "react";
import styled from "styled-components";
import { useCaseCopyReveal } from "./useCaseCopyReveal";
import { ROUTES } from "../app/routes";
import PageHeader from "../components/shared/PageHeader";
import { RouteMotionLink } from "../components/shared/RouteMotionLink";
import { CaseFigure, CaseSections, DetailContent, DetailPage } from "../components/shared/styles";

const CaseReading = styled(CaseSections)`
  && [data-card-reveal="info"][data-reveal-state] {
    /* A moving paragraph should not compound with a surface fade. */
    animation: none;
    opacity: 1;
  }

  @media print {
    && [data-card-reveal="info"]::after { content: none; }
  }

  @media screen and (prefers-reduced-motion: no-preference) {
    /* Leave the shared touch flash on ::after so its end cannot replay the edge. */
    && [data-case-copy][data-case-copy-state="pending"]:not(:focus-within) { opacity: 0; }
    && [data-case-copy][data-case-copy-state="entered"]:not(:focus-within) {
      animation: case-reading-copy-enter 590ms cubic-bezier(.28,.36,.35,1) both;
    }
    @keyframes case-reading-copy-enter {
      from { transform: translateY(28px); opacity: 0; }
      48% { opacity: 1; }
      to { transform: none; opacity: 1; }
    }

    && [data-card-reveal="info"]:not([data-decision-pressed])::after { content: none; }
    && [data-card-reveal="info"][data-reveal-state="entered"]::before {
      content: "";
      position: absolute;
      inset: 0;
      border-radius: inherit;
      pointer-events: none;
      box-shadow: inset 0 0 0 3px #89eed9, inset 0 0 6px #0f766e;
      mask-image: linear-gradient(90deg, #000 3px, transparent 34px);
      animation: decision-card-edge 620ms ease-out both;
    }
  }
`;

const CaseStudyPage = () => {
  const reading = useRef<HTMLDivElement>(null);
  useCaseCopyReveal(reading);

  return (
    <DetailPage>
      <PageHeader
        eyebrow="Caso de evolución de plataforma"
        title="De múltiples hosts a una experiencia integrada"
        description="Al cambiar de módulo, la plataforma repetía parte del arranque. Como Technical Lead lideré el diseño de una solución con una capa común y coordiné su implementación y despliegue junto al equipo."
      />
      <DetailContent>
        <CaseFigure>
          <div className="decision-media-frame">
            <img
              src={`${import.meta.env.BASE_URL}images/case-study-multi-host-to-spa.webp`}
              alt="Comparación entre múltiples hosts y una SPA con Shell persistente"
              width="1536"
              height="1024"
            />
          </div>
          <figcaption>
            Con hosts separados, cada módulo repite el arranque. Con el shell persistente, la
            interfaz común permanece y solo cambia el módulo activo.
            <p>
              <RouteMotionLink
                to={`${ROUTES.lab}?demo=microfrontends`}
                data-analytics-action="demo-microfrontends"
              >
                Prueba qué se recarga al cambiar de módulo
              </RouteMotionLink>
              {" · Simulación, no datos de producción."}
            </p>
          </figcaption>
        </CaseFigure>
        <CaseReading ref={reading}>
          <section data-card-reveal="info">
            <h2>El problema al cambiar de módulo</h2>
            <p data-case-copy>
              Los módulos funcionaban en hosts separados. Al pasar de uno a otro, el navegador
              iniciaba una nueva aplicación: reconstruía la cabecera y el menú, volvía a cargar los
              permisos y la configuración y repetía solicitudes a servicios. Cada cambio de módulo
              volvía a realizar trabajo que la plataforma ya había hecho.
            </p>
          </section>
          <section data-card-reveal="info">
            <h2>Diagnóstico: qué se repetía y por qué</h2>
            <p data-case-copy>
              Usé Lighthouse para orientar la revisión de rendimiento. Distinguí el trabajo
              necesario para abrir un módulo de las tareas de arranque que todos comparten. Esa
              distinción me permitió centrar el diagnóstico en lo que podía conservarse durante la
              navegación, en lugar de abordar cada recarga de forma aislada.
            </p>
          </section>
          <section data-card-reveal="info">
            <h2>La decisión: un shell persistente</h2>
            <p data-case-copy>
              Diseñé una aplicación de página única (SPA) con un shell, una aplicación contenedora
              que permanece activa al cambiar de módulo. Conserva la navegación, la sesión y la
              información transversal, mientras cada módulo mantiene su propia lógica. Con ese
              objetivo, el equipo la implementó y coordiné su despliegue a producción.
            </p>
          </section>
          <section data-card-reveal="info">
            <h2>Una mejora que los clientes percibieron</h2>
            <p data-case-copy>
              Más del 90 % de los clientes usaba la plataforma desde un computador de escritorio.
              Por eso era especialmente relevante mejorar la experiencia al cambiar de módulo.
            </p>
            <p data-case-copy>
              En las pruebas al cambiar de módulo, el Speed Index de Lighthouse bajó de unos 12 s a
              4 s. Este indicador refleja la velocidad con que aparece el contenido en pantalla, no
              el tiempo que tarda en completarse toda la carga.
            </p>
            <p data-case-copy>
              Después del cambio, el primer contenido aparecía en menos de 3 s. Los clientes notaron
              la mejora.
            </p>
          </section>
          <section data-card-reveal="info">
            <h2>Del diagnóstico a producción</h2>
            <p data-case-copy>
              Mi responsabilidad como Technical Lead fue conectar el problema, la decisión de
              arquitectura y el trabajo de implementación del equipo. Aprendí que una mejora no
              termina cuando funciona técnicamente: debe llegar a producción y generar un cambio
              concreto en la experiencia de los usuarios.
            </p>
          </section>
          <section data-card-reveal="info">
            <h2>El compromiso de una capa compartida</h2>
            <p data-case-copy>
              Mantener la información en el shell reduce el trabajo repetido, pero introduce una
              dependencia común. Un cambio en esa capa puede repercutir en varios módulos. Por eso
              es importante probar la navegación, los permisos y el acceso directo por URL, y seguir
              midiendo el rendimiento con criterios comparables.
            </p>
          </section>
          <section className="todo" data-card-reveal="info">
            <h2>Alcance de las mediciones</h2>
            <p data-case-copy>
              Los tiempos son aproximados y corresponden a las pruebas del proyecto. El informe
              original de Lighthouse no acompaña este caso, por lo que no puedo presentar aquí una
              comparación reproducible ni detallar las condiciones de medición.
            </p>
          </section>
        </CaseReading>
      </DetailContent>
    </DetailPage>
  );
};

export default CaseStudyPage;
