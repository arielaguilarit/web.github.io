export const modules = ["Pedidos", "Inventario", "Envíos", "Inicio"] as const;
export type ModuleName = (typeof modules)[number];

export function navigationCost(visits: number, persistent: boolean) {
  const starts = persistent ? 1 : visits;
  return {
    Arranques: starts,
    "Consultas comunes": 2 * starts,
    "Consultas de datos": visits,
    "Total HTTP": 2 * starts + visits,
  };
}
