export const SNAKE_SIZE = 12;
export const SNAKE_TICK_MS = 350;
export type Direction = "up" | "down" | "left" | "right";
export type Point = Readonly<{ x: number; y: number }>;
export type SnakePhase = "ready" | "running" | "paused" | "lost" | "won";
export type SnakeState = Readonly<{
  body: readonly Point[];
  direction: Direction;
  queued: Direction | null;
  food: Point | null;
  score: number;
  phase: SnakePhase;
}>;

const offsets: Record<Direction, Point> = {
  up: { x: 0, y: -1 },
  down: { x: 0, y: 1 },
  left: { x: -1, y: 0 },
  right: { x: 1, y: 0 },
};
const opposite: Record<Direction, Direction> = {
  up: "down",
  down: "up",
  left: "right",
  right: "left",
};
export function samePoint(a: Point, b: Point) {
  return a.x === b.x && a.y === b.y;
}
export function newSnake(): SnakeState {
  return {
    body: [
      { x: 5, y: 6 },
      { x: 4, y: 6 },
      { x: 3, y: 6 },
    ],
    direction: "right",
    queued: null,
    food: { x: 6, y: 6 },
    score: 0,
    phase: "ready",
  };
}
export function toggleSnake(state: SnakeState): SnakeState {
  if (state.phase === "ready" || state.phase === "paused") return { ...state, phase: "running" };
  if (state.phase === "running") return { ...state, phase: "paused" };
  return state;
}
export function steerSnake(state: SnakeState, direction: Direction): SnakeState {
  // Accept at most one actual turn per tick; a second turn could reverse into the body.
  if (
    state.phase !== "running" ||
    state.queued ||
    direction === state.direction ||
    direction === opposite[state.direction]
  )
    return state;
  return { ...state, queued: direction };
}
export function chooseFood(body: readonly Point[], sample: number): Point | null {
  const free: Point[] = [];
  for (let y = 0; y < SNAKE_SIZE; y++)
    for (let x = 0; x < SNAKE_SIZE; x++) {
      const candidate = { x, y };
      if (!body.some((point) => samePoint(point, candidate))) free.push(candidate);
    }
  if (free.length === 0) return null;
  return free[Math.min(free.length - 1, Math.max(0, Math.floor(sample * free.length)))] ?? null;
}
export function stepSnake(state: SnakeState, sample: number): SnakeState {
  if (state.phase !== "running") return state;
  const head = state.body[0];
  if (!head) return { ...state, phase: "lost", queued: null };
  const direction = state.queued ?? state.direction;
  const offset = offsets[direction];
  const next = { x: head.x + offset.x, y: head.y + offset.y };
  const eats = state.food !== null && samePoint(next, state.food);
  // On a non-growing move the old tail vacates its square before collision.
  const occupied = eats ? state.body : state.body.slice(0, -1);
  if (
    next.x < 0 ||
    next.x >= SNAKE_SIZE ||
    next.y < 0 ||
    next.y >= SNAKE_SIZE ||
    occupied.some((cell) => samePoint(cell, next))
  ) {
    return { ...state, direction, queued: null, phase: "lost" };
  }
  const body = [next, ...occupied];
  const food = eats ? chooseFood(body, sample) : state.food;
  return {
    ...state,
    body,
    direction,
    queued: null,
    food,
    score: state.score + (eats ? 1 : 0),
    phase: food === null ? "won" : "running",
  };
}
