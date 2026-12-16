export const scenarios = ["Entrega normal", "Fallo temporal", "Fallo persistente"] as const;
export type Scenario = (typeof scenarios)[number];
export const stations = ["Productor", "Cola", "Consumidor", "Cola de errores"] as const;
type Step = { station: (typeof stations)[number]; message: string };

export function simulate(scenario: Scenario): Step[] {
  const steps: Step[] = [
    {
      station: "Productor",
      message: "El productor crea el evento PedidoCreado para el pedido ficticio P-042.",
    },
    {
      station: "Cola",
      message: "La cola recibe el evento. El productor puede continuar sin esperar al consumidor.",
    },
  ];
  const limit = 3;
  for (let attempt = 1; attempt <= limit; attempt++) {
    const success = scenario === "Entrega normal" || (scenario === "Fallo temporal" && attempt > 1);
    const prefix = `Intento ${attempt} de ${limit}.`;
    if (success) {
      steps.push({
        station: "Consumidor",
        message: `${prefix} El consumidor reserva el inventario y confirma la entrega. La cola elimina el mensaje.`,
      });
      return steps;
    }
    steps.push({
      station: "Consumidor",
      message: `${prefix} El servicio de inventario no responde. El mensaje queda sin confirmar.`,
    });
    if (attempt < limit)
      steps.push({
        station: "Cola",
        message: `La cola espera ${2 ** attempt} segundos simulados antes de volver a entregar el mismo mensaje.`,
      });
  }
  steps.push({
    station: "Cola de errores",
    message:
      "Se agotaron los intentos. La cola de errores (DLQ) conserva el mensaje para investigar el fallo antes de reprocesarlo.",
  });
  return steps;
}
