import { ROUTES } from "../app/routes";
import PageHeader from "../components/shared/PageHeader";
import { RouteMotionLink } from "../components/shared/RouteMotionLink";
import { CaseFigure, CaseSections, DetailContent, DetailPage } from "../components/shared/styles";

const CaseStudyPage = () => (
  <DetailPage>
    <PageHeader
      eyebrow="Caso de evolución de plataforma"
      title="De múltiples hosts a una experiencia integrada"
      description="Cambiar de módulo volvía a iniciar la aplicación. Propuse un contenedor común y el equipo lo implementó."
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
          Con hosts separados, cada módulo repite el arranque. Con el shell persistente, la interfaz
          común permanece y solo cambia el módulo activo.
          <p>
            <RouteMotionLink to={`${ROUTES.lab}?demo=microfrontends`}>
              Prueba qué se recarga al cambiar de módulo
            </RouteMotionLink>
            {" · Simulación, no datos de producción."}
          </p>
        </figcaption>
      </CaseFigure>
      <CaseSections>
        <section>
          <h2>Qué ocurría al cambiar de módulo</h2>
          <p>
            Los módulos funcionaban en hosts separados. Al pasar a otro, se cargaba otra aplicación:
            la cabecera y el menú se volvían a montar, se cargaban otra vez los permisos y la
            configuración, y se repetían solicitudes a servicios.
          </p>
        </section>
        <section>
          <h2>Cómo hice el diagnóstico</h2>
          <p>
            Usé Lighthouse como parte de la revisión de rendimiento, accesibilidad y buenas
            prácticas. El diagnóstico se centró en distinguir qué trabajo correspondía al módulo que
            se abría y qué parte del arranque ya se había hecho en el anterior.
          </p>
        </section>
        <section>
          <h2>Qué mantuvo el contenedor común</h2>
          <p data-component-rise="highlight">
            Propuse una aplicación de página única (SPA) y el equipo la implementó. El shell, el
            contenedor de la aplicación, mantenía la información común al cambiar de módulo. En el
            diseño, la navegación y la sesión se compartían; la lógica de cada módulo debía quedar
            en el propio módulo.
          </p>
        </section>
        <section>
          <h2>Qué vimos en las pruebas</h2>
          <p>
            Más del 90 % de los clientes usaba la plataforma desde un computador de escritorio. Por
            eso, el cambio entre módulos era un recorrido importante.
          </p>
          <p>
            Al cambiar de módulo, el Speed Index de Lighthouse bajó de unos 12 s a 4 s. Este índice
            refleja qué tan rápido aparece el contenido en pantalla, no cuánto tarda en terminar
            toda la carga.
          </p>
          <p>
            Después del cambio, el primer contenido aparecía en menos de 3 s. Los clientes notaron
            la mejora.
          </p>
        </section>
        <section>
          <h2>Qué significó para mi trayectoria</h2>
          <p>
            Presentar este análisis me ayudó a asumir un papel de referente técnico y abrió el
            camino hacia el rol de Technical Lead.
          </p>
        </section>
        <section>
          <h2>El costo de compartir una capa</h2>
          <p data-component-rise="highlight">
            Conservar la información en el shell evita volver a cargarla al cambiar de módulo, pero
            convierte el contenedor en una dependencia común. Un cambio en esa capa puede afectar a
            varios módulos: por eso conviene probar la navegación, los permisos y la apertura por
            URL directa.
          </p>
        </section>
        <section className="todo">
          <h2>Qué puedo afirmar de la medición</h2>
          <p>
            Los tiempos son aproximados y corresponden a las pruebas del proyecto. El informe
            original de Lighthouse no acompaña este caso, por lo que no detallo las condiciones de
            prueba.
          </p>
        </section>
      </CaseSections>
    </DetailContent>
  </DetailPage>
);

export default CaseStudyPage;
