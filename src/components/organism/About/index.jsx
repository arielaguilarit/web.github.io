import { Link } from "react-router-dom";
import { Hero, HeroActions } from "./styles";

const About = () => (
  <Hero>
    <p className="section-eyebrow">Ingeniería de software</p>
    <h2>
      Cómo modernizar
      <br />
      una plataforma en uso
    </h2>
    <div>
      <p className="hero-lead">
        Trabajo con equipos que necesitan cambiar un sistema mientras sigue en producción. Mi
        primera pregunta es qué parte del cambio podemos probar y revertir por separado.
      </p>
      <p>
        En este sitio aplico ese enfoque a mi propio trabajo. Empecé con una página personal en
        React y fui incorporando TypeScript, pruebas automáticas y un laboratorio de arquitectura.
        Hoy uso IA para preparar cambios que reviso antes de integrarlos.
      </p>
      <HeroActions>
        <Link to="/evolucion-profesional">Conocer mi evolución profesional</Link>
        <Link className="secondary" to="/casos/evolucion-spa">
          Ver caso de evolución de plataforma
        </Link>
      </HeroActions>
    </div>
    <img
      src={`${import.meta.env.BASE_URL}images/career-evolution-hero.jpg`}
      alt="Evolución desde el desarrollo de software hasta el liderazgo técnico de plataformas y equipos"
      width="1672"
      height="941"
    />
  </Hero>
);

export default About;
