import { it, expect } from "vitest";
import { breaker, initial } from "./breaker";
const down = breaker(initial, "toggle");
const once = breaker(down, "request");
const open = breaker(once, "request");
it("una respuesta correcta interrumpe la serie", () => {
  expect(breaker(breaker(once, "toggle"), "request")).toMatchObject({
    mode: "Cerrado",
    failures: 0,
  });
});
it("bloquea llamadas y vuelve a abrir si falla la prueba", () => {
  const blocked = breaker(open, "request");
  expect(blocked).toMatchObject({ requests: 3, blocked: 1 });
  const probe = breaker(blocked, "wait");
  expect(probe.mode).toBe("Semiabierto");
  expect(breaker(probe, "request").mode).toBe("Abierto");
  expect(breaker(breaker(probe, "toggle"), "request").mode).toBe("Cerrado");
});
