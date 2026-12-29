export type Mark = "X" | "O";
export type Board = readonly (Mark | null)[];
export type GameMode = "cpu" | "local";
export type Outcome = Readonly<{
  winner: Mark | null;
  line: readonly number[];
  draw: boolean;
}>;

const lines = [
  [0, 1, 2],
  [3, 4, 5],
  [6, 7, 8],
  [0, 3, 6],
  [1, 4, 7],
  [2, 5, 8],
  [0, 4, 8],
  [2, 4, 6],
] as const;
const priority = [4, 0, 2, 6, 8, 1, 3, 5, 7] as const;

export const newBoard = (): Board => Array<Mark | null>(9).fill(null);

export function outcome(board: Board): Outcome {
  for (const [a, b, c] of lines) {
    const mark = board[a];
    if (mark && mark === board[b] && mark === board[c]) {
      return { winner: mark, line: [a, b, c], draw: false };
    }
  }
  return { winner: null, line: [], draw: board.every((cell) => cell !== null) };
}

export function nextMark(board: Board): Mark {
  const x = board.filter((cell) => cell === "X").length;
  const o = board.filter((cell) => cell === "O").length;
  return x === o ? "X" : "O";
}

export function place(board: Board, position: number, mark: Mark): Board {
  const result = outcome(board);
  if (
    result.winner ||
    result.draw ||
    !Number.isInteger(position) ||
    position < 0 ||
    position >= 9 ||
    board[position] !== null ||
    nextMark(board) !== mark
  )
    return board;
  return board.map((cell, index) => (index === position ? mark : cell));
}

export function chooseComputerMove(board: Board): number | null {
  const result = outcome(board);
  if (result.winner || result.draw || nextMark(board) !== "O") return null;
  const open = priority.filter((position) => board[position] === null);
  const couldWin = (mark: Mark, position: number) =>
    outcome(board.map((cell, index) => (index === position ? mark : cell))).winner === mark;
  return (
    open.find((position) => couldWin("O", position)) ??
    open.find((position) => couldWin("X", position)) ??
    open[0] ??
    null
  );
}

export function playTurn(board: Board, position: number, mode: GameMode): Board {
  if (mode === "cpu" && nextMark(board) !== "X") return board;
  const played = place(board, position, nextMark(board));
  if (mode === "local" || played === board) return played;
  const reply = chooseComputerMove(played);
  return reply === null ? played : place(played, reply, "O");
}
