import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { MemoryRouter } from "react-router-dom";
import MenuButtonFloat from "./index";

describe("MenuButtonFloat", () => {
  it("abre el menú y lo cierra al hacer clic fuera", () => {
    render(
      <MemoryRouter>
        <MenuButtonFloat />
      </MemoryRouter>,
    );
    const trigger = screen.getByRole("button", { name: "Abrir navegación: Menú" });

    fireEvent.click(trigger);
    expect(trigger).toHaveAttribute("aria-expanded", "true");
    expect(screen.getByText("Presentación")).toBeInTheDocument();

    fireEvent.mouseDown(document.body);
    expect(trigger).toHaveAttribute("aria-expanded", "false");
    expect(screen.queryByText("Presentación")).not.toBeInTheDocument();
  });

  it("usa etiquetas alineadas con las secciones y se cierra al navegar", () => {
    render(
      <MemoryRouter>
        <MenuButtonFloat />
      </MemoryRouter>,
    );

    fireEvent.click(screen.getByRole("button", { name: "Abrir navegación: Menú" }));
    const link = screen.getByRole("link", { name: "En qué puedo aportar" });

    expect(link).toHaveAttribute("href", "#contribution");
    fireEvent.click(link);
    expect(screen.queryByRole("link", { name: "En qué puedo aportar" })).not.toBeInTheDocument();
  });

  it("marca la ruta activa y devuelve el foco al cerrar con Escape", () => {
    render(
      <MemoryRouter initialEntries={["/ai-engineering"]}>
        <MenuButtonFloat />
      </MemoryRouter>,
    );
    const trigger = screen.getByRole("button", { name: "Abrir navegación: Menú" });
    fireEvent.click(trigger);
    const active = screen.getByRole("link", { name: "AI Engineering" });
    expect(active).toHaveAttribute("aria-current", "page");
    expect(screen.queryByText("Presentación")).not.toBeInTheDocument();
    active.focus();
    fireEvent.keyDown(active, { key: "Escape" });
    expect(trigger).toHaveFocus();
    expect(trigger).toHaveAttribute("aria-expanded", "false");
  });
});
