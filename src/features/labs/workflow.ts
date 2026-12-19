export const roles = ["Análisis", "Desarrollo", "Calidad", "Revisión humana"] as const;
type Role = (typeof roles)[number];
type Entry = { role: Role; message: string };
type Workflow = {
  role: Role;
  defect: boolean;
  checks: number;
  returns: number;
  outcome: "pendiente" | "aprobado" | "rechazado";
  log: Entry[];
};
export const ticket: Workflow = {
  role: "Análisis",
  defect: false,
  checks: 0,
  returns: 0,
  outcome: "pendiente",
  log: [],
};
type Action = "advance" | "inject" | "approve" | "reject" | "reset";
export function workflow(state: Workflow, action: Action): Workflow {
  if (action === "reset") return ticket;
  if (state.outcome !== "pendiente") return state;
  function record(message: string, changes: Partial<Workflow>): Workflow {
    return { ...state, ...changes, log: [...state.log, { role: state.role, message }] };
  }
  switch (state.role) {
    case "Análisis":
      return action === "advance"
        ? record("Criterio acordado. Al borrar el filtro deben volver todos los proyectos.", {
            role: "Desarrollo",
          })
        : state;
    case "Desarrollo":
      if (action === "inject" && !state.defect)
        return record("La propuesta limpia el selector, pero conserva la lista filtrada.", {
          defect: true,
          role: "Calidad",
        });
      return action === "advance"
        ? record("La propuesta restaura el catálogo completo al limpiar el filtro.", {
            role: "Calidad",
            defect: false,
          })
        : state;
    case "Calidad":
      if (action !== "advance") return state;
      return record(
        state.defect
          ? "La prueba falla. Falta restaurar los proyectos ocultos."
          : "La prueba pasa. El catálogo recupera todos los proyectos.",
        {
          role: state.defect ? "Desarrollo" : "Revisión humana",
          checks: state.checks + 1,
          returns: state.returns + Number(state.defect),
        },
      );
    case "Revisión humana":
      if (action === "approve")
        return record("Entrega aprobada. Despliegue simulado completado.", { outcome: "aprobado" });
      return action === "reject"
        ? record("Entrega rechazada. No se realiza el despliegue simulado.", {
            outcome: "rechazado",
          })
        : state;
  }
}
