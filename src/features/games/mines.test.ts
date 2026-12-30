import { describe, expect, it } from "vitest";
import {
  adjacentMines,
  MINES_COUNT,
  MINES_SIZE,
  neighbors,
  newMines,
  reveal,
  toggleFlag,
} from "./mines";

const samples = Array<number>(MINES_COUNT).fill(0.1);
const fixture = () => reveal(newMines(), 0, samples);

describe("minesweeper", () => {
  it("starts ready, with independent pristine arrays and no generated mines", () => {
    const first = newMines(),
      second = newMines();
    expect(first).toEqual({ phase: "ready", mines: null, revealed: [], flags: [], exploded: null });
    expect(first).not.toBe(second);
    expect(first.revealed).not.toBe(second.revealed);
    expect(first.flags).not.toBe(second.flags);
    expect(adjacentMines(first, 0)).toBe(0);
  });

  it("enumerates exactly the adjacent cells without wrapping through edges", () => {
    expect(neighbors(0)).toEqual([1, 6, 7]);
    expect(neighbors(5)).toEqual([4, 10, 11]);
    expect(neighbors(6)).toEqual([0, 1, 7, 12, 13]);
    expect(neighbors(14)).toEqual([7, 8, 9, 13, 15, 19, 20, 21]);
    expect(neighbors(35)).toEqual([28, 29, 34]);
  });

  it("guarantees all 36 possible first reveals and their neighbors are safe", () => {
    for (let first = 0; first < MINES_SIZE ** 2; first++) {
      const state = reveal(newMines(), first, samples);
      expect(state.phase).not.toBe("lost");
      expect(state.mines).toHaveLength(MINES_COUNT);
      const mines = state.mines ?? [];
      expect(new Set(mines).size).toBe(MINES_COUNT);
      expect(
        mines.every((cell) => Number.isInteger(cell) && cell >= 0 && cell < MINES_SIZE ** 2),
      ).toBe(true);
      expect(mines).not.toContain(first);
      expect(neighbors(first).every((cell) => !mines.includes(cell))).toBe(true);
      expect(state.revealed).toContain(first);
      expect(adjacentMines(state, first)).toBe(0);
    }
  });

  it("places a reproducible board and shows accurate counts including diagonals", () => {
    const state = fixture();
    expect(state.mines).toEqual([4, 5, 8, 9, 10, 11]);
    expect(adjacentMines(state, 0)).toBe(0);
    expect(adjacentMines(state, 1)).toBe(1);
    expect(adjacentMines(state, 2)).toBe(2);
    expect(adjacentMines(state, 3)).toBe(4);
    expect(adjacentMines(state, 16)).toBe(3);
    expect(adjacentMines(state, 35)).toBe(0);
  });

  it("expands empty zones and their numbered boundary without exposing a mine", () => {
    const state = fixture();
    expect(state.phase).toBe("playing");
    expect(state.revealed).toHaveLength(28);
    expect(new Set(state.revealed).size).toBe(28);
    expect(state.revealed).toContain(1);
    expect(state.revealed).not.toContain(2);
    expect(state.revealed).not.toContain(3);
    expect(state.revealed.every((cell) => !state.mines?.includes(cell))).toBe(true);
    const next = reveal(state, 2, samples);
    expect(next.phase).toBe("playing");
    expect(next.revealed).toHaveLength(29);
    expect(next.revealed).not.toContain(3);
    expect(next.mines).toBe(state.mines);
  });

  it("marks before the first reveal, keeps placement independent of flags and protects flagged cells", () => {
    const flagged = toggleFlag(newMines(), 1);
    expect(flagged.phase).toBe("ready");
    expect(flagged.mines).toBeNull();
    expect(flagged.flags).toEqual([1]);
    expect(reveal(flagged, 1, samples)).toBe(flagged);
    const started = reveal(flagged, 0, samples);
    expect(started.mines).toEqual(fixture().mines);
    expect(started.flags).toEqual([1]);
    expect(started.revealed).not.toContain(1);
    const unmarked = toggleFlag(started, 1);
    expect(unmarked.flags).toEqual([]);
    expect(reveal(unmarked, 1, []).revealed).toContain(1);
  });

  it("toggles a flag once, limits flags to the mine count and frees capacity on removal", () => {
    let state = newMines();
    for (let i = 0; i < MINES_COUNT; i++) state = toggleFlag(state, i);
    expect(state.flags).toEqual([0, 1, 2, 3, 4, 5]);
    expect(toggleFlag(state, 6)).toBe(state);
    const unmarked = toggleFlag(state, 2);
    expect(unmarked.flags).toHaveLength(MINES_COUNT - 1);
    expect(unmarked.flags).not.toContain(2);
    expect(toggleFlag(unmarked, 6).flags).toContain(6);
    expect(state.flags).toContain(2);
  });

  it("flags a hidden cell in play without changing mines, then unflags it without revealing", () => {
    const playing = fixture();
    const flagged = toggleFlag(playing, 4);
    expect(flagged.phase).toBe("playing");
    expect(flagged.mines).toBe(playing.mines);
    expect(flagged.revealed).toBe(playing.revealed);
    expect(reveal(flagged, 4, samples)).toBe(flagged);
    const unmarked = toggleFlag(flagged, 4);
    expect(unmarked.flags).toEqual([]);
    expect(unmarked.revealed).toBe(playing.revealed);
  });

  it("wins only on the last safe square, without requiring flags", () => {
    const playing = fixture();
    const next = reveal(playing, 2, samples);
    expect(next.phase).toBe("playing");
    const won = reveal(next, 3, samples);
    expect(won.revealed).toHaveLength(MINES_SIZE ** 2 - MINES_COUNT);
    expect(won.phase).toBe("won");
    expect(won.flags).toEqual([]);
    expect(won.exploded).toBeNull();
    expect(reveal(won, 4, samples)).toBe(won);
    expect(toggleFlag(won, 4)).toBe(won);
  });

  it("does not count flags placed on safe hidden cells as a victory", () => {
    const playing = fixture();
    const flagged = toggleFlag(toggleFlag(playing, 2), 3);
    expect(flagged.phase).toBe("playing");
    expect(flagged.revealed).toHaveLength(28);
    expect(reveal(flagged, 2, samples)).toBe(flagged);
    expect(reveal(flagged, 3, samples)).toBe(flagged);
  });

  it("loses on a mine, records the detonated cell and freezes further moves", () => {
    const playing = fixture();
    const lost = reveal(playing, 4, samples);
    expect(lost.phase).toBe("lost");
    expect(lost.exploded).toBe(4);
    expect(lost.mines).toBe(playing.mines);
    expect(lost.revealed).toBe(playing.revealed);
    expect(reveal(lost, 2, samples)).toBe(lost);
    expect(toggleFlag(lost, 3)).toBe(lost);
  });

  it("ignores invalid and already revealed indexes without generating mines or changing state", () => {
    const ready = newMines();
    const playing = fixture();
    for (const index of [-1, MINES_SIZE ** 2, 1.5, NaN, Infinity]) {
      expect(neighbors(index)).toEqual([]);
      expect(reveal(ready, index, samples)).toBe(ready);
      expect(toggleFlag(ready, index)).toBe(ready);
      expect(reveal(playing, index, samples)).toBe(playing);
      expect(toggleFlag(playing, index)).toBe(playing);
    }
    expect(reveal(playing, 0, samples)).toBe(playing);
    expect(toggleFlag(playing, 0)).toBe(playing);
  });

  it("clamps finite out-of-range samples and safely handles missing or invalid samples", () => {
    const state = reveal(newMines(), 0, [-3, 2, Infinity, NaN]);
    expect(state.mines).toHaveLength(MINES_COUNT);
    expect(state.mines).toContain(35);
    expect(new Set(state.mines).size).toBe(MINES_COUNT);
    expect(state.mines?.every((cell) => ![0, 1, 6, 7].includes(cell))).toBe(true);
  });

  it("preserves all original state arrays and stays independent of newer samples after generation", () => {
    const initial = newMines();
    Object.freeze(initial);
    Object.freeze(initial.revealed);
    Object.freeze(initial.flags);
    Object.freeze(samples);
    const playing = reveal(initial, 0, samples);
    expect(initial.phase).toBe("ready");
    expect(initial.mines).toBeNull();
    expect(initial.revealed).toEqual([]);
    const prior = [...playing.revealed];
    Object.freeze(playing);
    Object.freeze(playing.revealed);
    Object.freeze(playing.mines);
    const next = reveal(playing, 2, []);
    expect(next).toEqual(reveal(playing, 2, [0.99]));
    expect(playing.revealed).toEqual(prior);
    expect(next.revealed).not.toBe(playing.revealed);
  });

  it("returns a pristine independent board when restarting a won or lost game", () => {
    const playing = fixture();
    const ended = [reveal(playing, 4, samples), reveal(reveal(playing, 2, samples), 3, samples)];
    for (const state of ended) {
      expect(["won", "lost"]).toContain(state.phase);
      const fresh = newMines();
      expect(fresh).toEqual(newMines());
      expect(fresh.revealed).not.toBe(state.revealed);
      expect(fresh.flags).not.toBe(state.flags);
    }
  });
});
