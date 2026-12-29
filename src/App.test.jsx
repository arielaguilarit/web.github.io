import { fireEvent, render, screen } from "@testing-library/react";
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

  it("distingue el trabajo implementado y los límites de la medición del caso SPA", () => {
    renderRoute("/casos/evolucion-spa");

    expect(
      screen.getByRole("heading", {
        name: "De múltiples hosts a una experiencia integrada",
        level: 1,
      }),
    ).toBeInTheDocument();
    expect(screen.getByText(/el equipo la implementó/)).toBeInTheDocument();
    expect(screen.getByText(/Como Technical Lead lideré el diseño/)).toBeInTheDocument();
    expect(
      screen.getByText(/Speed Index de Lighthouse bajó de unos 12 s a 4 s/),
    ).toBeInTheDocument();
    expect(screen.getByText(/el primer contenido aparecía en menos de 3 s/)).toBeInTheDocument();
    expect(
      screen.getByText(/El informe original de Lighthouse no acompaña este caso/),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("link", { name: "Prueba qué se recarga al cambiar de módulo" }),
    ).toHaveAttribute("href", "/engineering-lab?demo=microfrontends");
  });

  it("explica cómo se utiliza la IA en el portafolio", () => {
    renderRoute("/ai-engineering");
    expect(screen.getByText(/uso IA para analizar código/)).toBeInTheDocument();
    expect(
      screen.getByRole("link", { name: "Explorar la simulación del flujo de agentes" }),
    ).toHaveAttribute("href", "/engineering-lab?demo=agentes");
  });

  it("conecta trayectoria y arquitectura con los detalles y experimentos existentes", () => {
    const { unmount } = renderRoute("/evolucion-profesional");
    expect(
      screen.getByRole("link", { name: "Explorar los proyectos de esta trayectoria" }),
    ).toHaveAttribute("href", "/proyectos");
    unmount();
    renderRoute("/arquitectura");
    expect(
      screen.getByRole("link", { name: "Ver caso de evolución de plataforma" }),
    ).toHaveAttribute("href", "/casos/evolucion-spa");
    expect(
      screen.getByRole("link", { name: "Explorar la simulación de navegación" }),
    ).toHaveAttribute("href", "/engineering-lab?demo=microfrontends");
  });

  it("presenta los cuatro enfoques, distingue su alcance y conecta teoría con experiencia", () => {
    renderRoute("/arquitectura");
    const topics = [
      "Monolito y monolito modular",
      "Microservicios",
      "Microfrontends",
      "SPA y shell persistente",
    ];
    expect(
      screen.getAllByRole("heading", { level: 3 }).map((heading) => heading.textContent),
    ).toEqual(topics);
    expect(screen.getAllByText("Desde mi experiencia", { exact: true })).toHaveLength(4);
    expect(screen.getAllByRole("figure")).toHaveLength(4);
    expect(screen.getByText(/No son etapas obligatorias de madurez/)).toBeInTheDocument();
    expect(
      screen.getByText(/una SPA puede ser monolítica o integrar microfrontends/),
    ).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Micro Frontends — Cam Jackson" })).toHaveAttribute(
      "href",
      "https://martinfowler.com/articles/micro-frontends.html",
    );
  });

  it("filtra los proyectos y conserva el acceso al caso de arquitectura", () => {
    renderRoute("/proyectos");

    const filter = screen.getByRole("combobox", { name: "Filtrar por categoría" });
    expect(screen.getAllByRole("article")).toHaveLength(6);
    fireEvent.change(filter, { target: { value: "Arquitectura" } });
    expect(screen.getAllByRole("article")).toHaveLength(1);
    expect(screen.getByRole("status")).toHaveTextContent("1 de 6 proyectos");
    expect(
      screen.getByRole("link", { name: "Ver caso de evolución de plataforma" }),
    ).toHaveAttribute("href", "/casos/evolucion-spa");
    fireEvent.change(filter, { target: { value: "all" } });
    expect(screen.getAllByRole("article")).toHaveLength(6);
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
    expect(screen.getByRole("button", { name: "Abrir navegación: Menú" })).toBeInTheDocument();
  });
});
