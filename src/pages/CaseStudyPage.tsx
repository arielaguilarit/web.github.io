import PageHeader from "../components/shared/PageHeader";
import { CaseFigure, CaseSections, DetailContent, DetailPage } from "../components/shared/styles";

const CaseStudyPage = () => (
  <DetailPage>
    <PageHeader
      eyebrow="Caso de evolución de plataforma"
      title="De múltiples hosts a una experiencia integrada"
      description="Propuse mantener la navegación activa al cambiar de módulo para evitar recargas y solicitudes duplicadas."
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
          La propuesta concentra en una capa común las tareas que cada host repetía.
        </figcaption>
      </CaseFigure>
      <CaseSections>
        <section>
          <h2>Contexto observado</h2>
          <p>
            Aunque los módulos se presentaban como microfrontends, cada uno se ejecutaba en su
            propio host. Cambiar de módulo implicaba inicializar otra aplicación.
          </p>
        </section>
        <section>
          <h2>La fricción</h2>
          <ul>
            <li>La cabecera y el menú lateral volvían a renderizarse.</li>
            <li>Cada host repetía la carga de permisos, autenticación y configuración.</li>
            <li>Las consultas duplicadas a microservicios retrasaban la carga.</li>
            <li>El usuario perdía continuidad al pasar de una pantalla a otra.</li>
          </ul>
        </section>
        <section>
          <h2>La propuesta</h2>
          <p data-component-rise="highlight">
            En una aplicación de página única (SPA), una capa persistente o shell mantendría la
            navegación y la sesión. Cada módulo remoto cargaría la funcionalidad de su dominio.
          </p>
        </section>
        <section>
          <h2>Evidencia y criterio</h2>
          <p>
            Usé Lighthouse para analizar rendimiento, accesibilidad y buenas prácticas. Para evaluar
            la propuesta, compararía el tiempo de navegación y las solicitudes de red en el mismo
            recorrido.
          </p>
        </section>
        <section>
          <h2>Impacto profesional</h2>
          <p>
            Presentar el análisis me ayudó a asumir un papel de referente técnico y abrió el camino
            hacia el rol de Technical Lead.
          </p>
        </section>
        <section>
          <h2>Aprendizaje</h2>
          <p data-component-rise="highlight">
            Compartir la sesión reduce trabajo repetido, pero también crea una dependencia común. Un
            cambio en el shell exige probar la navegación entre módulos.
          </p>
        </section>
        <section className="todo">
          <h2>Alcance del caso</h2>
          <p>
            El caso documenta una propuesta arquitectónica. No tengo confirmación de su
            implementación.
          </p>
          <p>Sin mediciones comparables, el efecto sobre el rendimiento sigue abierto.</p>
        </section>
      </CaseSections>
    </DetailContent>
  </DetailPage>
);

export default CaseStudyPage;
