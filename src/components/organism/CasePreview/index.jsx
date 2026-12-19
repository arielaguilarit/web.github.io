import { Link } from "react-router-dom";
import { CaseCard } from "./styles";

const CasePreview = () => (
  <CaseCard>
    <img
      src={`${import.meta.env.BASE_URL}images/case-study-multi-host-to-spa.jpg`}
      alt="Comparación entre múltiples hosts y una SPA con Shell persistente"
      width="1536"
      height="1024"
      loading="lazy"
    />
    <div>
      <p className="section-eyebrow">Caso destacado</p>
      <h2>De múltiples hosts a una experiencia integrada</h2>
      <p>
        Al cambiar de módulo, los usuarios volvían a esperar por datos que la plataforma ya había
        solicitado. ¿Qué podía permanecer cargado entre pantallas?
      </p>
      <Link className="section-cta editorial-card-link" to="/casos/evolucion-spa">
        Ver caso de evolución de plataforma <span aria-hidden="true">→</span>
      </Link>
    </div>
  </CaseCard>
);

export default CasePreview;
