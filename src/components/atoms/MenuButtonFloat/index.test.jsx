import { fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { MemoryRouter, Route, Routes, useLocation } from "react-router-dom";
import MenuButtonFloat from "./index";

function ConversationFixture() {
  const { pathname, search, hash } = useLocation();
  return (
    <>
      <MenuButtonFloat />
      <output data-testid="location">{pathname + search + hash}</output>
      <Routes>
        <Route
          path="/"
          element={
            <section id="conversation">
              <h2>Conversemos</h2>
            </section>
          }
        />
        <Route path="/arquitectura" element={<h1>Arquitectura</h1>} />
      </Routes>
    </>
  );
}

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

describe("acceso global a Conversemos", () => {
  let originalScroll;
  let scrollToSection;

  beforeEach(() => {
    originalScroll = Object.getOwnPropertyDescriptor(HTMLElement.prototype, "scrollIntoView");
    scrollToSection = vi.fn();
    Object.defineProperty(HTMLElement.prototype, "scrollIntoView", {
      configurable: true,
      value: scrollToSection,
    });
  });

  afterEach(() => {
    if (originalScroll)
      Object.defineProperty(HTMLElement.prototype, "scrollIntoView", originalScroll);
    else delete HTMLElement.prototype.scrollIntoView;
  });

  it.each([
    ["/web.github.io/", "/web.github.io/#conversation", "/#conversation"],
    ["/web.github.io/#conversation", "/web.github.io/#conversation", "/#conversation"],
    [
      "/web.github.io/?view=home",
      "/web.github.io/?view=home#conversation",
      "/?view=home#conversation",
    ],
    ["/web.github.io/arquitectura", "/web.github.io/#conversation", "/#conversation"],
  ])("navega desde %s al mismo destino y transfiere foco a la sección", (entry, href, location) => {
    render(
      <MemoryRouter basename="/web.github.io/" initialEntries={[entry]}>
        <ConversationFixture />
      </MemoryRouter>,
    );
    const trigger = screen.getByRole("button", { name: "Abrir navegación: Menú" });
    fireEvent.click(trigger);
    const links = screen.getAllByRole("link", { name: "Conversemos" });
    expect(links).toHaveLength(1);
    expect(links[0]).toHaveAttribute("href", href);
    links[0].focus();
    fireEvent.click(links[0]);
    const section = document.getElementById("conversation");

    expect(screen.getByTestId("location")).toHaveTextContent(location);
    expect(trigger).toHaveAttribute("aria-expanded", "false");
    expect(section).toHaveFocus();
    expect(section).toHaveAttribute("tabindex", "-1");
    expect(scrollToSection).toHaveBeenCalledWith({ block: "start", behavior: "instant" });
  });

  it("conserva navegación modificada y no cierra ni enfoca por ella", () => {
    render(
      <MemoryRouter basename="/web.github.io/" initialEntries={["/web.github.io/arquitectura"]}>
        <ConversationFixture />
      </MemoryRouter>,
    );
    const trigger = screen.getByRole("button", { name: "Abrir navegación: Menú" });
    fireEvent.click(trigger);
    const link = screen.getByRole("link", { name: "Conversemos" });
    // Disallow jsdom's nonimplemented browser navigation after React handles the click.
    const preventNativeNavigation = (event) => event.preventDefault();
    document.addEventListener("click", preventNativeNavigation, { once: true });
    fireEvent.click(link, { ctrlKey: true });
    expect(screen.getByTestId("location")).toHaveTextContent("/arquitectura");
    expect(trigger).toHaveAttribute("aria-expanded", "true");
    expect(scrollToSection).not.toHaveBeenCalled();
  });
});
