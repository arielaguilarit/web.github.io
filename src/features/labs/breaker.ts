export const states = ["Cerrado", "Abierto", "Semiabierto"] as const;
type State = {
  mode: (typeof states)[number];
  available: boolean;
  failures: number;
  requests: number;
  blocked: number;
  time: number;
  result: string;
};
export const initial: State = {
  mode: "Cerrado",
  available: true,
  failures: 0,
  requests: 0,
  blocked: 0,
  time: 0,
  result: "El servicio responde. Simula una caída para probar la protección.",
};
export function breaker(state: State, action: "toggle" | "request" | "wait" | "reset"): State {
  if (action === "reset") return initial;
  if (action === "toggle")
    return {
      ...state,
      available: !state.available,
      result: state.available
        ? "Servicio caído. Dos fallos consecutivos abren el circuito."
        : "Servicio disponible. El circuito conserva su estado hasta la siguiente prueba.",
    };
  if (action === "wait")
    return state.mode === "Abierto"
      ? {
          ...state,
          time: state.time + 5,
          mode: "Semiabierto",
          result: "La siguiente solicitud comprobará la disponibilidad.",
        }
      : state;
  const next = { ...state, requests: state.requests + 1 };
  if (state.mode === "Abierto")
    return {
      ...next,
      blocked: state.blocked + 1,
      result: "Rechazo local. La solicitud protegida no llegó al servicio.",
    };
  if (state.available)
    return {
      ...next,
      mode: "Cerrado",
      failures: 0,
      result: "Respuesta correcta. El contador de fallos vuelve a cero.",
    };
  const failures = state.failures + 1;
  return failures >= 2
    ? {
        ...next,
        mode: "Abierto",
        failures,
        result:
          "El servicio falló. El circuito bloquea las llamadas durante cinco segundos simulados.",
      }
    : { ...next, failures, result: "Primer fallo. Otro fallo consecutivo abrirá el circuito." };
}
