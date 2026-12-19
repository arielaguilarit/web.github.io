import { it, expect } from "vitest";
import { ticket, workflow } from "./workflow";
const dev = workflow(ticket, "advance");
const faulty = workflow(dev, "inject");
const returned = workflow(faulty, "advance");
const reviewed = workflow(workflow(returned, "advance"), "advance");
it("impide aprobar antes de superar calidad", () => {
  expect(workflow(faulty, "approve")).toEqual(faulty);
  expect(returned).toMatchObject({ role: "Desarrollo", returns: 1, checks: 1 });
  expect(reviewed).toMatchObject({ role: "Revisión humana", checks: 2, returns: 1 });
});
it("exige una decisión explícita y conserva el rechazo hasta reiniciar", () => {
  expect(workflow(reviewed, "advance")).toEqual(reviewed);
  const rejected = workflow(reviewed, "reject");
  expect(workflow(rejected, "approve").outcome).toBe("rechazado");
  expect(workflow(rejected, "reset")).toEqual(ticket);
  expect(workflow(reviewed, "approve").outcome).toBe("aprobado");
});
