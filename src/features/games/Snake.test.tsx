import { StrictMode } from "react";
import { act, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { Snake } from "./Snake";
import { SNAKE_TICK_MS } from "./snake";

const tick = () => act(() => vi.advanceTimersByTime(SNAKE_TICK_MS));
afterEach(() => {
  vi.restoreAllMocks();
  vi.useRealTimers();
});
describe("Snake clock lifecycle", () => {
  it("keeps one timer in StrictMode, pauses, resumes, resets and clears on unmount", () => {
    vi.useFakeTimers({ toFake: ["setInterval", "clearInterval"] });
    const view = render(
      <StrictMode>
        <Snake />
      </StrictMode>,
    );
    const board = screen.getByRole("group", { name: "Tablero de Snake" });
    expect(vi.getTimerCount()).toBe(0);
    fireEvent.click(screen.getByRole("button", { name: "Comenzar" }));
    expect(vi.getTimerCount()).toBe(1);
    tick();
    expect(board.getAttribute("data-head")).toBe("6,6");
    expect(screen.getByText("Puntaje: 1")).toBeTruthy();
    fireEvent.keyDown(board, { key: " " });
    expect(vi.getTimerCount()).toBe(0);
    tick();
    expect(board.getAttribute("data-head")).toBe("6,6");
    fireEvent.click(screen.getByRole("button", { name: "Continuar" }));
    expect(vi.getTimerCount()).toBe(1);
    fireEvent.keyDown(board, { key: "ArrowUp" });
    tick();
    expect(board.getAttribute("data-head")).toBe("6,5");
    fireEvent.click(screen.getByRole("button", { name: "Reiniciar partida" }));
    expect(vi.getTimerCount()).toBe(0);
    expect(board.getAttribute("data-head")).toBe("5,6");
    fireEvent.click(screen.getByRole("button", { name: "Comenzar" }));
    expect(vi.getTimerCount()).toBe(1);
    view.unmount();
    expect(vi.getTimerCount()).toBe(0);
  });
  it("pauses when document is hidden and never auto-resumes", () => {
    vi.useFakeTimers({ toFake: ["setInterval", "clearInterval"] });
    const view = render(<Snake />);
    fireEvent.click(screen.getByRole("button", { name: "Comenzar" }));
    const hidden = vi.spyOn(document, "hidden", "get").mockReturnValue(true);
    fireEvent(document, new Event("visibilitychange"));
    expect(screen.getByRole("status").textContent).toBe("En pausa.");
    expect(vi.getTimerCount()).toBe(0);
    hidden.mockReturnValue(false);
    fireEvent(document, new Event("visibilitychange"));
    expect(screen.getByRole("status").textContent).toBe("En pausa.");
    view.unmount();
    expect(vi.getTimerCount()).toBe(0);
  });
  it("stops its clock at game over and stays stopped until explicit restart", () => {
    vi.useFakeTimers({ toFake: ["setInterval", "clearInterval"] });
    const view = render(<Snake />);
    fireEvent.click(screen.getByRole("button", { name: "Comenzar" }));
    for (let i = 0; i < 7; i++) tick();
    expect(screen.getByRole("status").textContent).toBe("Partida terminada.");
    expect(vi.getTimerCount()).toBe(0);
    expect(screen.queryByRole("button", { name: "Continuar" })).toBeNull();
    view.unmount();
  });
});
