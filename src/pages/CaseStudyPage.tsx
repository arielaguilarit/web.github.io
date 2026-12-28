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
        description="Cambiar de módulo volvía a iniciar la aplicación. Como Technical Lead lideré el diseño de un contenedor común, la implementación junto al equipo y la salida a producción."
      />
      <DetailContent>
        <CaseFigure>
          <div className="decision-media-frame">
            <img
              src={`${import.meta.env.BASE_URL}images/case-study-multi-host-to-spa.jpg`}
              alt="Comparación entre múltiples hosts y una SPA con Shell persistente"
              width="1536"
              height="1024"
            />
          </div>
          <figcaption>
            Con hosts separados, cada módulo repite el arranque. Con el shell persistente, la
            interfaz común permanece y solo cambia el módulo activo.
            <p>
              <RouteMotionLink to={`${ROUTES.lab}?demo=microfrontends`}>
                Prueba qué se recarga al cambiar de módulo
              </RouteMotionLink>
              {" · Simulación, no datos de producción."}
            </p>
          </figcaption>
        </CaseFigure>
        <CaseReading ref={reading}>
          <section data-card-reveal="info">
            <h2>Qué ocurría al cambiar de módulo</h2>
            <p data-case-copy>
              Los módulos funcionaban en hosts separados. Al pasar a otro, se cargaba otra
              aplicación: la cabecera y el menú se volvían a montar, se cargaban otra vez los
              permisos y la configuración, y se repetían solicitudes a servicios.
            </p>
          </section>
          <section data-card-reveal="info">
            <h2>Cómo hice el diagnóstico</h2>
            <p data-case-copy>
              Usé Lighthouse como parte de la revisión de rendimiento, accesibilidad y buenas
              prácticas. El diagnóstico se centró en distinguir qué trabajo correspondía al módulo
              que se abría y qué parte del arranque ya se había hecho en el anterior.
            </p>
          </section>
          <section data-card-reveal="info">
            <h2>Qué mantuvo el contenedor común</h2>
            <p data-case-copy>
              Diseñé una aplicación de página única (SPA) y el equipo la implementó conmigo. El
              shell, la aplicación contenedora del sitio, conservaba la navegación, la sesión y la
              información transversal al cambiar de módulo. Cada módulo mantenía su propia lógica.
            </p>
          </section>
          <section data-card-reveal="info">
            <h2>Qué vimos en las pruebas</h2>
            <p data-case-copy>
              Más del 90 % de los clientes usaba la plataforma desde un computador de escritorio.
              Por eso, el cambio entre módulos era un recorrido importante.
            </p>
            <p data-case-copy>
              Al cambiar de módulo, el Speed Index de Lighthouse bajó de unos 12 s a 4 s. Este
              índice refleja qué tan rápido aparece el contenido en pantalla, no cuánto tarda en
              terminar toda la carga.
            </p>
            <p data-case-copy>
              Después del cambio, el primer contenido aparecía en menos de 3 s. Los clientes notaron
              la mejora.
            </p>
          </section>
          <section data-card-reveal="info">
            <h2>Qué significó para mi trayectoria</h2>
            <p data-case-copy>
              Como Technical Lead, coordiné la evolución desde el diagnóstico y las decisiones de
              arquitectura hasta la implementación y el despliegue. El aprendizaje fue conectar la
              evidencia técnica, el trabajo del equipo y una mejora que los clientes pudieran
              percibir.
            </p>
          </section>
          <section data-card-reveal="info">
            <h2>El costo de compartir una capa</h2>
            <p data-case-copy>
              Conservar la información en el shell evita volver a cargarla al cambiar de módulo,
              pero introduce una dependencia común. Un cambio en esa capa puede afectar a varios
              módulos: por eso conviene probar navegación, permisos y URL directa, además de medir
              la experiencia de forma comparable tras cada evolución.
            </p>
          </section>
          <section className="todo" data-card-reveal="info">
            <h2>Qué puedo afirmar de la medición</h2>
            <p data-case-copy>
              Los tiempos son aproximados y corresponden a las pruebas del proyecto. El informe
              original de Lighthouse no acompaña este caso, por lo que no detallo las condiciones de
              prueba.
            </p>
          </section>
        </CaseReading>
      </DetailContent>
    </DetailPage>
  );
};

export default CaseStudyPage;
