type ArchitectureTopic = Readonly<{
  id: string;
  title: string;
  question: string;
  explanation: string;
  benefit: string;
  cost: string;
  experience: string;
  diagram: Readonly<{
    entry: string;
    boundary: string;
    nodes: readonly string[];
    caption: string;
    independent: boolean;
  }>;
}>;

// One fictional domain example makes the different architectural axes comparable.
export const architectureTopics: readonly ArchitectureTopic[] = [
  {
    id: "monolito",
    title: "Monolito y monolito modular",
    question: "¿Cuánto conviene distribuir desde el inicio?",
    explanation:
      "Un monolito agrupa las capacidades de la aplicación en una unidad de despliegue. Eso no implica código desordenado: un monolito modular puede separar dominios y contratos internamente sin introducir llamadas de red entre ellos.",
    benefit:
      "Desarrollo, pruebas y operación más sencillos cuando las capacidades evolucionan juntas. Una transacción local puede resolver cambios que requieren coordinación entre varios módulos.",
    cost: "El despliegue y el escalado son conjuntos. Si no se respetan los límites internos, un cambio puede afectar a otras capacidades y dificultar una separación futura.",
    experience:
      "Mis primeros proyectos me llevaron desde el diseño de aplicaciones completas hasta su puesta en marcha y mantenimiento. Esa experiencia me enseñó a pensar primero en el problema, los límites de cada responsabilidad y la continuidad operacional, antes de escoger una tecnología o distribuir el sistema.",
    diagram: {
      entry: "Cliente",
      boundary: "Una aplicación · un despliegue",
      nodes: ["Pedidos", "Inventario", "Envíos"],
      caption: "Ejemplo conceptual: módulos con límites internos dentro de la misma aplicación.",
      independent: false,
    },
  },
  {
    id: "microservicios",
    title: "Microservicios",
    question: "¿Qué capacidades necesitan evolucionar de forma independiente?",
    explanation:
      "Los servicios se organizan alrededor de capacidades de negocio, con contratos explícitos y despliegues independientes. La comunicación puede ser síncrona mediante APIs o asíncrona mediante eventos.",
    benefit:
      "Permiten cambiar o escalar una capacidad sin desplegar todo el sistema, y asignar responsabilidades más claras cuando los equipos y los dominios lo justifican.",
    cost: "La red puede fallar. La consistencia de datos, las operaciones entre servicios, la observabilidad, la seguridad de contratos y la compatibilidad de versiones requieren diseño deliberado.",
    experience:
      "Al diseñar APIs REST, middleware e integraciones con sistemas empresariales y firma electrónica, aprendí a identificar dependencias y a documentar contratos con UML y C4. En la integración logística también trabajé con colas de notificaciones. Esos aprendizajes me ayudan a evaluar la separación de capacidades y la resiliencia de sistemas distribuidos.",
    diagram: {
      entry: "Cliente · API de entrada",
      boundary: "Servicios con despliegues separados",
      nodes: [
        "Pedidos · API y datos propios",
        "Inventario · API y datos propios",
        "Envíos · API y datos propios",
      ],
      caption:
        "Ejemplo conceptual: cada servicio posee su lógica y datos; colabora mediante contratos.",
      independent: true,
    },
  },
  {
    id: "microfrontends",
    title: "Microfrontends",
    question: "¿Cómo conservar autonomía sin fragmentar la experiencia?",
    explanation:
      "El frontend se divide por capacidades funcionales que pueden construirse y entregarse de manera independiente. Una capa de composición integra sus interfaces; una biblioteca de componentes por sí sola no crea microfrontends.",
    benefit:
      "Equipos con responsabilidades propias pueden evolucionar distintas áreas sin coordinar cada cambio de toda la interfaz. Los contratos de integración permiten preservar una experiencia común.",
    cost: "Hay que acordar navegación, sesión, diseño, accesibilidad y compatibilidad. Compartir demasiada lógica crea acoplamiento; duplicar dependencias y arranques también tiene un costo.",
    experience:
      "En plataformas digitales participé en la construcción de componentes, librerías y capacidades transversales de autorizaciones. Al coordinar frontend, servicios y equipos, encontré el valor de definir qué se comparte y qué debe seguir perteneciendo a cada dominio.",
    diagram: {
      entry: "Usuario · composición de la interfaz",
      boundary: "Módulos de interfaz entregables por separado",
      nodes: ["UI Pedidos", "UI Inventario", "UI Envíos"],
      caption: "Ejemplo conceptual: dominios de interfaz integrados por una composición común.",
      independent: true,
    },
  },
  {
    id: "spa",
    title: "SPA y shell persistente",
    question: "¿Cómo evitar repetir el arranque al cambiar de módulo?",
    explanation:
      "Una Single Page Application (SPA) mantiene un documento web y actualiza las vistas al navegar, en lugar de cargar un documento completo en cada cambio. Es una decisión de navegación, distinta de cómo se organiza y despliega el backend o el frontend: una SPA puede ser monolítica o integrar microfrontends.",
    benefit:
      "Un shell persistente puede conservar la navegación, la sesión y otros elementos transversales mientras cambia el módulo activo. Reduce trabajo repetido cuando esas capacidades realmente pueden compartirse.",
    cost: "El shell se convierte en una dependencia común. Deben cuidarse el arranque inicial, las rutas directas, el aislamiento de estado, los errores de carga y la evolución compatible de sus contratos.",
    experience:
      "Como Technical Lead lideré el diseño y la implementación con el equipo de una evolución desde hosts separados hacia una SPA con shell persistente, hasta su salida a producción. Aquí convergen los aprendizajes anteriores: separar responsabilidades, integrar contratos y medir la experiencia del cliente.",
    diagram: {
      entry: "Usuario · navegación sin cambiar de documento",
      boundary: "Shell persistente · sesión y navegación",
      nodes: ["Pedidos", "Inventario", "Envíos"],
      caption:
        "Ejemplo conceptual: la vista activa cambia dentro del shell, sin reiniciar toda la aplicación.",
      independent: false,
    },
  },
];

export const architectureReferences = [
  {
    title: "Microservices — James Lewis y Martin Fowler",
    href: "https://martinfowler.com/articles/microservices.html",
  },
  {
    title: "Micro Frontends — Cam Jackson",
    href: "https://martinfowler.com/articles/micro-frontends.html",
  },
  {
    title: "Single-page application — MDN",
    href: "https://developer.mozilla.org/en-US/docs/Glossary/SPA",
  },
] as const;
