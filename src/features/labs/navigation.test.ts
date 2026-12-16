import { expect, it } from "vitest";
import { navigationCost } from "./navigation";
it("mantiene las consultas de datos y comparte únicamente el arranque", () => {
  expect(navigationCost(1, true)).toEqual(navigationCost(1, false));
  expect(navigationCost(4, true)).toMatchObject({
    Arranques: 1,
    "Total HTTP": 6,
    "Consultas de datos": 4,
  });
  expect(navigationCost(4, false)).toMatchObject({
    Arranques: 4,
    "Total HTTP": 12,
    "Consultas de datos": 4,
  });
});
