export const MINES_SIZE = 6;
export const MINES_COUNT = 6;

const cellCount = MINES_SIZE ** 2;

export type MinesPhase = "ready" | "playing" | "won" | "lost";
export type MinesState = Readonly<{
  phase: MinesPhase;
  mines: readonly number[] | null;
  revealed: readonly number[];
  flags: readonly number[];
  exploded: number | null;
}>;

export function newMines(): MinesState {
  return { phase: "ready", mines: null, revealed: [], flags: [], exploded: null };
}

function validIndex(index: number) {
  return Number.isInteger(index) && index >= 0 && index < cellCount;
}

export function neighbors(index: number): number[] {
  if (!validIndex(index)) return [];
  const row = Math.floor(index / MINES_SIZE);
  const column = index % MINES_SIZE;
  const adjacent: number[] = [];
  for (let r = Math.max(0, row - 1); r <= Math.min(MINES_SIZE - 1, row + 1); r++) {
    for (let c = Math.max(0, column - 1); c <= Math.min(MINES_SIZE - 1, column + 1); c++) {
      const next = r * MINES_SIZE + c;
      if (next !== index) adjacent.push(next);
    }
  }
  return adjacent;
}

export function adjacentMines(state: MinesState, index: number): number {
  const mines = state.mines;
  return mines ? neighbors(index).filter((cell) => mines.includes(cell)).length : 0;
}

function placeMines(first: number, samples: readonly number[]): number[] {
  const safe = [first, ...neighbors(first)];
  const candidates = Array.from({ length: cellCount }, (_, index) => index).filter(
    (index) => !safe.includes(index),
  );
  const mines: number[] = [];
  for (let i = 0; i < MINES_COUNT; i++) {
    const sample = samples[i] ?? 0;
    const position = Number.isFinite(sample)
      ? Math.max(0, Math.min(candidates.length - 1, Math.floor(sample * candidates.length)))
      : 0;
    const [mine] = candidates.splice(position, 1);
    if (mine !== undefined) mines.push(mine);
  }
  return mines.sort((a, b) => a - b);
}

function inactive(state: MinesState) {
  return state.phase === "won" || state.phase === "lost";
}

export function reveal(state: MinesState, index: number, samples: readonly number[]): MinesState {
  if (
    inactive(state) ||
    !validIndex(index) ||
    state.revealed.includes(index) ||
    state.flags.includes(index)
  ) {
    return state;
  }
  // Generate once on the first valid reveal; marking squares does not affect placement.
  const mines = state.mines ?? placeMines(index, samples);
  if (mines.includes(index)) {
    return { ...state, mines, phase: "lost", exploded: index };
  }

  const revealed = new Set(state.revealed);
  const pending = [index];
  for (let cursor = 0; cursor < pending.length; cursor++) {
    const cell = pending[cursor];
    if (
      cell === undefined ||
      revealed.has(cell) ||
      state.flags.includes(cell) ||
      mines.includes(cell)
    ) {
      continue;
    }
    revealed.add(cell);
    const adjacent = neighbors(cell);
    // Empty cells expand; the numbered boundary is revealed but does not expand.
    if (!adjacent.some((neighbor) => mines.includes(neighbor))) pending.push(...adjacent);
  }
  return {
    ...state,
    mines,
    revealed: [...revealed],
    phase: revealed.size === cellCount - MINES_COUNT ? "won" : "playing",
  };
}

export function toggleFlag(state: MinesState, index: number): MinesState {
  if (inactive(state) || !validIndex(index) || state.revealed.includes(index)) return state;
  if (state.flags.includes(index)) {
    return { ...state, flags: state.flags.filter((flag) => flag !== index) };
  }
  if (state.flags.length >= MINES_COUNT) return state;
  return { ...state, flags: [...state.flags, index] };
}
