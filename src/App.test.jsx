import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { describe, expect, it } from "vitest";
import App from "./App";

const renderRoute = (route) =>
  render(
    <MemoryRouter initialEntries={[route]}>
      <App />
    </MemoryRouter>,
  );

describe("rutas editoriales", () => {
  it("muestra la evolución profesional", () => {
    renderRoute("/evolucion-profesional");

    expect(
      screen.getByRole("heading", { name: "Mi evolución profesional", level: 1 }),
    ).toBeInTheDocument();
    expect(screen.getAllByRole("listitem")).toHaveLength(7);
    for (const stage of [
      "Monitoreo y control de flotas",
      "Evolución de sistemas de software",
      "Integración de plataformas",
      "Seguimiento y automatización logística",
      "Autorizaciones transversales",
      "Evolución de arquitectura Frontend",
      "Liderazgo técnico y calidad",
    ]) {
      expect(screen.getByText(stage, { exact: true })).toBeInTheDocument();
    }
  });

  it("muestra el caso de evolución SPA sin afirmar implementación", () => {
    renderRoute("/casos/evolucion-spa");

    expect(
      screen.getByRole("heading", {
        name: "De múltiples hosts a una experiencia integrada",
        level: 1,
      }),
    ).toBeInTheDocument();
    expect(
      screen.getByText("TODO: incorporar mediciones reales antes y después."),
    ).toBeInTheDocument();
  });

  it.each([
    ["/arquitectura", "Arquitectura"],
    ["/proyectos", "Proyectos"],
    ["/engineering-lab", "Engineering Lab"],
    ["/ai-engineering", "AI Engineering"],
    ["/articulos", "Artículos"],
    ["/ruta-inexistente", "Página no encontrada"],
  ])("muestra la ruta %s", (route, heading) => {
    renderRoute(route);
    expect(screen.getByRole("heading", { name: heading, level: 1 })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Abrir navegación" })).toBeInTheDocument();
  });
});
