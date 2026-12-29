import { describe, expect, it } from "vitest";
import { chooseFood, newSnake, SNAKE_SIZE, steerSnake, stepSnake, toggleSnake } from "./snake";
import type { Point, SnakeState } from "./snake";
const start = () => toggleSnake(newSnake());

describe("snake", () => {
  it("starts stationary and toggles running, paused and resumed", () => {
    const ready = newSnake();
    expect(ready.score).toBe(0);
    expect(stepSnake(ready, 0)).toBe(ready);
    const playing = toggleSnake(ready);
    expect(playing.phase).toBe("running");
    const paused = toggleSnake(playing);
    expect(paused.phase).toBe("paused");
    expect(stepSnake(paused, 0)).toBe(paused);
    expect(toggleSnake(paused).phase).toBe("running");
  });
  it("eats, grows, increments score and never places food on its body", () => {
    const initial = start();
    const ate = stepSnake(initial, 0);
    expect(ate.body).toEqual([
      { x: 6, y: 6 },
      { x: 5, y: 6 },
      { x: 4, y: 6 },
      { x: 3, y: 6 },
    ]);
    expect(ate.score).toBe(1);
    expect(ate.food).toEqual({ x: 0, y: 0 });
    expect(ate.body).not.toContainEqual(ate.food);
    expect(initial.body).toHaveLength(3);
    expect(initial.score).toBe(0);
  });
  it("moves without growth by dropping the tail", () => {
    const initial = start();
    const next = stepSnake(steerSnake(initial, "up"), 0);
    expect(next.body).toEqual([
      { x: 5, y: 5 },
      { x: 5, y: 6 },
      { x: 4, y: 6 },
    ]);
    expect(next.score).toBe(0);
    expect(next.food).toEqual(initial.food);
    expect(next.direction).toBe("up");
  });
  it("ignores reversal, duplicate turns and multiple turns before a tick", () => {
    const initial = start();
    expect(steerSnake(initial, "left")).toBe(initial);
    expect(steerSnake(initial, "right")).toBe(initial);
    const turned = steerSnake(initial, "up");
    expect(steerSnake(turned, "left")).toBe(turned);
    const next = stepSnake(turned, 0);
    expect(next.queued).toBeNull();
    expect(steerSnake(next, "down")).toBe(next);
    expect(steerSnake(next, "left").queued).toBe("left");
  });
  it.each([
    [{ x: 0, y: 5 }, "left"],
    [{ x: SNAKE_SIZE - 1, y: 5 }, "right"],
    [{ x: 5, y: 0 }, "up"],
    [{ x: 5, y: SNAKE_SIZE - 1 }, "down"],
  ] as const)("loses at wall %j heading %s", (head, direction) => {
    const state: SnakeState = { ...start(), body: [head], direction };
    const lost = stepSnake(state, 0);
    expect(lost.phase).toBe("lost");
    expect(lost.body).toEqual(state.body);
    expect(stepSnake(lost, 0.5)).toBe(lost);
    expect(toggleSnake(lost)).toBe(lost);
    expect(steerSnake(lost, "up")).toBe(lost);
  });
  it("detects collision with its own body", () => {
    const state: SnakeState = {
      ...start(),
      body: [
        { x: 3, y: 3 },
        { x: 3, y: 4 },
        { x: 4, y: 4 },
        { x: 4, y: 3 },
        { x: 4, y: 2 },
      ],
      direction: "right",
    };
    expect(stepSnake(state, 0).phase).toBe("lost");
  });
  it("can enter the vacated tail square on a non-growing move", () => {
    const state: SnakeState = {
      ...start(),
      body: [
        { x: 3, y: 3 },
        { x: 3, y: 4 },
        { x: 4, y: 4 },
        { x: 4, y: 3 },
      ],
      direction: "right",
    };
    expect(stepSnake(state, 0).body).toEqual([
      { x: 4, y: 3 },
      { x: 3, y: 3 },
      { x: 3, y: 4 },
      { x: 4, y: 4 },
    ]);
    expect(stepSnake(state, 0).phase).toBe("running");
  });
  it("chooses uniformly indexed free cells, including the final free cell", () => {
    expect(chooseFood([{ x: 0, y: 0 }], 0)).toEqual({ x: 1, y: 0 });
    expect(chooseFood([], 0.99999)).toEqual({ x: SNAKE_SIZE - 1, y: SNAKE_SIZE - 1 });
  });
  it("finishes with victory when the last free square is filled", () => {
    const body: Point[] = [];
    for (let y = 0; y < SNAKE_SIZE; y++)
      for (let x = 0; x < SNAKE_SIZE; x++) if (x !== 1 || y !== 0) body.push({ x, y });
    const state: SnakeState = { ...start(), body, food: { x: 1, y: 0 }, score: body.length - 3 };
    const won = stepSnake(state, 0);
    expect(won.phase).toBe("won");
    expect(won.food).toBeNull();
    expect(won.body).toHaveLength(SNAKE_SIZE ** 2);
    expect(won.score).toBe(state.score + 1);
    expect(toggleSnake(won)).toBe(won);
  });
  it("reset returns to a new ready board after a finished game", () => {
    const a = newSnake(),
      b = newSnake();
    expect(a).toEqual(b);
    expect(a).not.toBe(b);
    expect(a.body).not.toBe(b.body);
  });
});
