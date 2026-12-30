import { Link } from "react-router-dom";
import { CaseCard } from "./styles";

const CasePreview = () => (
  <CaseCard data-card-reveal="action">
    <img
      data-component-rise="media"
      src={`${import.meta.env.BASE_URL}images/case-study-multi-host-to-spa.webp`}
      alt="Comparación entre múltiples hosts y una SPA con Shell persistente"
      width="1536"
      height="1024"
      loading="lazy"
    />
    <div data-section-rise>
      <p className="section-eyebrow">Caso destacado</p>
      <h2>De múltiples hosts a una experiencia integrada</h2>
      <p>
        Cada cambio de módulo repetía parte del arranque. Diseñé una aplicación con una capa común
        que permanecía activa durante la navegación y coordiné su implementación y despliegue con el
        equipo. El contenido empezó a aparecer antes y los clientes notaron la mejora.
      </p>
      <Link
        className="section-cta editorial-card-link"
        data-decision-pointer="card"
        to="/casos/evolucion-spa"
        data-analytics-action="case-spa"
      >
        <span className="decision-hit-art">
          Ver caso de evolución de plataforma <span aria-hidden="true">→</span>
        </span>
      </Link>
    </div>
  </CaseCard>
);

export default CasePreview;
