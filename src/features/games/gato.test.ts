import { describe, expect, it } from "vitest";
import { chooseComputerMove, newBoard, nextMark, outcome, place, playTurn } from "./gato";
import type { Board } from "./gato";

describe("gato", () => {
  it("inicia vacío, alterna turnos y rechaza un movimiento repetido o inválido", () => {
    const board = newBoard();
    expect(board).toEqual(Array(9).fill(null));
    expect(nextMark(board)).toBe("X");
    expect(place(board, -1, "X")).toBe(board);
    expect(place(board, 0, "O")).toBe(board);
    const played = place(board, 0, "X");
    expect(nextMark(played)).toBe("O");
    expect(place(played, 0, "O")).toBe(played);
  });
  it.each([
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],
    [0, 4, 8],
    [2, 4, 6],
  ])("detecta victoria en %i,%i,%i", (a, b, c) => {
    const board: Board = newBoard().map((_, i) => ([a, b, c].includes(i) ? "X" : null));
    expect(outcome(board)).toEqual({ winner: "X", line: [a, b, c], draw: false });
    expect(place(board, 8, "O")).toBe(board);
  });
  it("distingue empate, no elige jugada al terminar", () => {
    const board: Board = ["X", "O", "X", "X", "O", "O", "O", "X", "X"];
    expect(outcome(board)).toEqual({ winner: null, line: [], draw: true });
    expect(chooseComputerMove(board)).toBeNull();
  });
  it("computador prefiere ganar, luego bloquear, luego una casilla libre", () => {
    const win: Board = ["O", "O", null, "X", "X", null, "X", null, null];
    const block: Board = ["X", "X", null, null, "O", null, null, null, null];
    expect(chooseComputerMove(win)).toBe(2);
    expect(chooseComputerMove(block)).toBe(2);
    expect(chooseComputerMove(place(newBoard(), 0, "X"))).toBe(4);
    expect(chooseComputerMove(newBoard())).toBeNull();
  });
  it("alternar localmente y responder al humano sin modificar el original", () => {
    const initial = newBoard();
    expect(playTurn(initial, 0, "local")).toEqual([
      "X",
      null,
      null,
      null,
      null,
      null,
      null,
      null,
      null,
    ]);
    expect(playTurn(initial, 0, "cpu")).toEqual([
      "X",
      null,
      null,
      null,
      "O",
      null,
      null,
      null,
      null,
    ]);
    expect(initial[0]).toBeNull();
  });
});
