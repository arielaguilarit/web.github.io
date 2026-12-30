import { useRef, useState } from "react";
import type { KeyboardEvent } from "react";
import styled from "styled-components";
import { adjacentMines, MINES_COUNT, MINES_SIZE, newMines, reveal, toggleFlag } from "./mines";

const Game = styled.section`
  min-width:0; max-width:860px; padding:clamp(16px,4vw,36px);
  background:linear-gradient(160deg,#0f2436,#102b39 56%,#0f172a);
  border:1px solid #315568; border-radius:22px; color:#f8fafc;
  box-shadow:0 18px 44px rgba(15,23,42,.12);
  .game-eyebrow {color:#99f6e4; font:750 .8rem/1.5 ui-monospace,monospace; letter-spacing:.08em;}
  h2 {color:#f8fafc;margin:8px 0 14px;}
  p {color:#dbeafe;}
  .mine-layout {display:grid;grid-template-columns:minmax(0,1fr) minmax(0,.72fr);grid-template-areas:"board panel";gap:24px;align-items:start;margin-top:24px;}
  .mine-board {grid-area:board;display:grid;grid-template-columns:repeat(${MINES_SIZE},minmax(0,1fr));gap:3px;max-width:440px;width:100%;}
  .mine-panel {grid-area:panel;min-width:0;}
  .mine-cell {display:grid;place-items:center;min-width:0;aspect-ratio:1;padding:0;
    border:1px solid #54788a;border-radius:6px;background:#214654;color:#f8fafc;
    font:800 clamp(.9rem,4vw,1.55rem)/1 ui-monospace,monospace;cursor:pointer;}
  .mine-cell[data-kind="covered"]:hover {background:#315568;}
  .mine-cell[data-kind="revealed"] {background:#0d2332;border-color:#315568;color:#b6f5eb;}
  .mine-cell[data-kind="flag"] {background:#223d44;color:#fcd34d;}
  .mine-cell[data-kind="mine"] {background:#563539;color:#fecaca;}
  .mine-cell[data-kind="exploded"] {background:#9e343d;color:#fff;}
  .mine-cell[data-kind="wrong-flag"] {background:#563539;color:#fecaca;}
  .mine-cell[aria-disabled="true"] {cursor:default;}
  .mine-cell:focus-visible, .mine-reset:focus-visible {outline:3px solid #fcd34d;outline-offset:1px;position:relative;z-index:1;}
  .mine-counter {font-size:1.1rem;font-weight:800;color:#99f6e4;}
  .mine-status {min-height:44px;box-sizing:border-box;padding:10px 12px;margin:10px 0 14px;
    background:#10243a;border:1px solid #54788a;border-radius:10px;font-weight:750;}
  .mine-modes {border:0;padding:0;min-width:0;display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px;margin:0 0 12px;}
  .mine-modes legend {color:#99f6e4;font-weight:750;margin-bottom:8px;}
  .mine-mode {display:flex;gap:8px;align-items:center;justify-content:center;min-width:0;
    min-height:44px;padding:6px;background:#152f40;border:1px solid #54788a;border-radius:8px;font-weight:700;cursor:pointer;}
  .mine-mode[data-selected="true"] {background:#17423b;border-color:#5eead4;color:#fff;}
  .mine-mode input {margin:0;width:16px;height:16px;flex:0 0 auto;accent-color:#5eead4;}
  .mine-mode:focus-within {outline:2px solid #fcd34d;outline-offset:2px;}
  .mine-reset {font:inherit;min-height:44px;padding:10px 16px;width:100%;background:#99f6e4;
    color:#10243a;border:1px solid #99f6e4;border-radius:8px;font-weight:800;cursor:pointer;}
  .mine-reset:hover {background:#ccfbf1;}
  .mine-help {font-size:.9rem;line-height:1.5;margin-top:18px;}
  @media(max-width:720px) {.mine-layout {grid-template-columns:1fr;grid-template-areas:"panel" "board";gap:16px;}}
  @media(max-width:400px) {padding:12px;}
`;

const cellIndices = Array.from({ length: MINES_SIZE ** 2 }, (_, i) => i);
const phaseText = {
  ready: "Listo para jugar.",
  playing: "En juego.",
  won: "¡Ganaste!",
  lost: "Partida terminada.",
} as const;

type Mode = "reveal" | "flag";

export function Buscaminas() {
  const [state, setState] = useState(newMines);
  const [mode, setMode] = useState<Mode>("reveal");
  const [activeCell, setActiveCell] = useState(0);
  const cells = useRef<Array<HTMLButtonElement | null>>([]);
  const terminal = state.phase === "won" || state.phase === "lost";

  function discover(index: number) {
    const samples = Array.from({ length: MINES_COUNT }, () => Math.random());
    setState((previous) => reveal(previous, index, samples));
  }

  function mark(index: number) {
    setState((previous) => toggleFlag(previous, index));
  }

  function handleKey(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    if (event.altKey || event.ctrlKey || event.metaKey) return;
    const row = Math.floor(index / MINES_SIZE);
    const column = index % MINES_SIZE;
    let next: number;
    switch (event.key) {
      case "ArrowLeft":
        next = row * MINES_SIZE + Math.max(0, column - 1);
        break;
      case "ArrowRight":
        next = row * MINES_SIZE + Math.min(MINES_SIZE - 1, column + 1);
        break;
      case "ArrowUp":
        next = Math.max(0, row - 1) * MINES_SIZE + column;
        break;
      case "ArrowDown":
        next = Math.min(MINES_SIZE - 1, row + 1) * MINES_SIZE + column;
        break;
      case "f":
      case "F":
        event.preventDefault();
        if (!event.repeat) mark(index);
        return;
      default:
        return;
    }
    event.preventDefault();
    setActiveCell(next);
    cells.current[next]?.focus();
  }

  function reset() {
    setState(newMines());
    setMode("reveal");
    setActiveCell(0);
  }

  return (
    <Game aria-labelledby="buscaminas-title">
      <p className="game-eyebrow">CLÁSICO 03 · LÓGICA Y DEDUCCIÓN</p>
      <h2 id="buscaminas-title">Buscaminas</h2>
      <p>
        Descubre todas las casillas libres para ganar. Los números indican cuántas minas hay
        alrededor; puedes marcar las {MINES_COUNT} minas con banderas. La primera jugada es segura.
      </p>
      <div className="mine-layout">
        <div className="mine-panel">
          <p className="mine-counter" aria-live="polite">
            Banderas disponibles: {MINES_COUNT - state.flags.length}
          </p>
          <p className="mine-status" role="status">
            {phaseText[state.phase]}
          </p>
          <fieldset className="mine-modes">
            <legend>Modo de juego</legend>
            {(["reveal", "flag"] as const).map((value) => (
              <label className="mine-mode" data-selected={mode === value} key={value}>
                <input
                  type="radio"
                  name="buscaminas-mode"
                  checked={mode === value}
                  onChange={() => setMode(value)}
                />
                {value === "reveal" ? "Descubrir" : "Marcar"}
              </label>
            ))}
          </fieldset>
          <button className="mine-reset" type="button" onClick={reset}>
            Reiniciar partida
          </button>
        </div>
        <div
          className="mine-board"
          role="group"
          aria-label="Tablero de Buscaminas"
          aria-describedby="buscaminas-help"
        >
          {cellIndices.map((index) => {
            const revealed = state.revealed.includes(index);
            const flagged = state.flags.includes(index);
            // Do not expose the hidden layout, even through accessible names, before the game ends.
            const mine = terminal && state.mines?.includes(index);
            const clue = revealed && !mine ? adjacentMines(state, index) : 0;
            const kind = mine
              ? state.exploded === index
                ? "exploded"
                : "mine"
              : flagged
                ? terminal
                  ? "wrong-flag"
                  : "flag"
                : revealed
                  ? "revealed"
                  : "covered";
            const label = mine
              ? state.exploded === index
                ? "mina detonada"
                : "mina"
              : flagged
                ? terminal
                  ? "bandera incorrecta"
                  : "bandera"
                : revealed
                  ? String(clue || "vacía")
                  : "oculta";
            const symbol = mine
              ? "✹"
              : flagged
                ? terminal
                  ? "✕"
                  : "⚑"
                : revealed && clue > 0
                  ? String(clue)
                  : "";
            const inert = terminal || revealed;
            return (
              <button
                key={index}
                type="button"
                className="mine-cell"
                ref={(element) => {
                  cells.current[index] = element;
                }}
                aria-label={`Fila ${Math.floor(index / MINES_SIZE) + 1}, columna ${(index % MINES_SIZE) + 1}: ${label}`}
                aria-disabled={inert}
                tabIndex={activeCell === index ? 0 : -1}
                data-kind={kind}
                onFocus={() => setActiveCell(index)}
                onKeyDown={(event) => handleKey(event, index)}
                onClick={() => {
                  setActiveCell(index);
                  if (!inert) (mode === "flag" ? mark : discover)(index);
                }}
                onContextMenu={(event) => {
                  event.preventDefault();
                  setActiveCell(index);
                  cells.current[index]?.focus({ preventScroll: true });
                  if (!inert) mark(index);
                }}
              >
                {symbol}
              </button>
            );
          })}
        </div>
      </div>
      <p className="mine-help" id="buscaminas-help">
        Elige Descubrir o Marcar y pulsa una casilla. Con teclado usa las flechas dentro del tablero
        y Enter o Espacio. F o clic derecho coloca o retira una bandera.
      </p>
    </Game>
  );
}
