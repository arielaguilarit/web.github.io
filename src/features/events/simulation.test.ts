import { describe, expect, it } from "vitest";
import { simulate } from "./simulation";

describe("entrega de PedidoCreado", () => {
  it("confirma al primer intento", () => {
    expect(simulate("Entrega normal").map((step) => step.station)).toEqual([
      "Productor",
      "Cola",
      "Consumidor",
    ]);
  });
  it("se recupera sin publicar otro evento", () => {
    const steps = simulate("Fallo temporal");
    expect(steps.map((step) => step.station)).toEqual([
      "Productor",
      "Cola",
      "Consumidor",
      "Cola",
      "Consumidor",
    ]);
    expect(steps.at(-1)?.message).toContain("confirma la entrega");
  });
  it("limita los intentos y aísla el mensaje", () => {
    const steps = simulate("Fallo persistente");
    expect(steps.filter((step) => step.station === "Consumidor")).toHaveLength(3);
    expect(steps.at(-1)?.station).toBe("Cola de errores");
    expect(steps[3]?.message).toContain("2 segundos");
    expect(steps[5]?.message).toContain("4 segundos");
  });
});
