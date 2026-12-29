import { useRef, useState } from "react";
import type { KeyboardEvent } from "react";
import styled from "styled-components";
import { newBoard, nextMark, outcome, playTurn } from "./gato";
import type { GameMode } from "./gato";

const Game = styled.section`
  min-width: 0;
  max-width: 860px;
  padding: clamp(16px, 4vw, 36px);
  background: linear-gradient(160deg,#0f2436,#102b39 56%,#0f172a);
  border: 1px solid #315568;
  border-radius: 22px;
  color: #f8fafc;
  box-shadow: 0 18px 44px rgba(15,23,42,.12);
  .game-eyebrow { color: #99f6e4; font: 750 .8rem/1.5 ui-monospace,monospace; letter-spacing: .08em; }
  h2 { color: #f8fafc; margin: 8px 0 14px; }
  p { color: #dbeafe; }
  .game-layout { display: grid; grid-template-columns: minmax(0,1fr) minmax(0,.72fr); align-items: start; gap: 24px; margin-top: 26px; }
  .game-board { display:grid; grid-template-columns: repeat(3,minmax(0,1fr)); gap: 8px; max-width: 420px; width:100%; }
  .game-cell {
    display: grid;
    place-items:center;
    aspect-ratio: 1;
    min-height: 44px;
    min-width: 0;
    border: 1px solid #54788a;
    border-radius: 12px;
    background:#152f40;
    color:#f8fafc;
    font-weight: 800;
    font-size:clamp(2rem,8vw,4rem);
    cursor: pointer;
    padding: 0;
  }
  .game-cell[data-mark="X"] { color:#99f6e4; }
  .game-cell[data-mark="O"] { color:#fcd34d; }
  .game-cell[data-win="true"] { background:#164e49; border:2px solid #5eead4; }
  .game-cell[aria-disabled="true"] { cursor:default; }
  .game-cell[aria-disabled="false"]:hover { background:#214654; border-color:#99f6e4; }
  button:focus-visible,input:focus-visible { outline:3px solid #99f6e4; outline-offset:3px; }
  fieldset { border:0; padding:0; margin: 0 0 14px; min-width:0; }
  legend { color:#99f6e4; font-weight:750; margin-bottom:8px; }
  label { display:flex; gap:10px; align-items:center; min-height:44px; cursor:pointer; }
  input { width:18px; height:18px; accent-color:#5eead4; }
  .game-status { min-height:44px; margin: 12px 0; padding: 12px; border:1px solid #54788a; background:#10243a; border-radius:10px; font-weight:750; color:#f8fafc; }
  .game-reset { font:inherit; min-height:44px; padding:10px 16px; background:#99f6e4;color:#10243a;border:1px solid #99f6e4;border-radius:8px;font-weight:800;cursor:pointer; }
  .game-instructions { margin-top:16px; font-size:.9rem; }
  @media (max-width:720px) { .game-layout { grid-template-columns:1fr; } }
`;

export function Gato() {
  const [mode, setMode] = useState<GameMode>("cpu");
  const [board, setBoard] = useState(newBoard);
  const cells = useRef<Array<HTMLButtonElement | null>>([]);
  const result = outcome(board);
  const finished = Boolean(result.winner || result.draw);
  const turn = nextMark(board);
  const status = result.draw
    ? "Empate. ¡Bien jugado!"
    : result.winner
      ? mode === "cpu"
        ? result.winner === "X"
          ? "¡Ganaste!"
          : "Ganó el computador."
        : `Ganó ${result.winner}.`
      : mode === "cpu"
        ? "Tu turno (X)."
        : `Turno de ${turn}.`;

  function moveFocus(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    const row = Math.floor(index / 3),
      column = index % 3;
    let next = index;
    switch (event.key) {
      case "ArrowLeft":
        next = row * 3 + Math.max(0, column - 1);
        break;
      case "ArrowRight":
        next = row * 3 + Math.min(2, column + 1);
        break;
      case "ArrowUp":
        next = Math.max(0, row - 1) * 3 + column;
        break;
      case "ArrowDown":
        next = Math.min(2, row + 1) * 3 + column;
        break;
      default:
        return;
    }
    event.preventDefault();
    cells.current[next]?.focus();
  }

  return (
    <Game aria-labelledby="gato-title">
      <p className="game-eyebrow">CLÁSICO 01 · TRES EN LÍNEA</p>
      <h2 id="gato-title">Gato</h2>
      <p>
        Logra tres símbolos iguales en línea, antes que tu rival. Elige si quieres jugar contra el
        computador o compartir una partida.
      </p>
      <div className="game-layout">
        <div className="game-board" role="group" aria-label="Tablero de Gato">
          {board.map((cell, index) => (
            <button
              key={index}
              type="button"
              className="game-cell"
              aria-label={`Fila ${Math.floor(index / 3) + 1}, columna ${(index % 3) + 1}: ${cell ?? "vacía"}`}
              aria-disabled={finished || cell !== null}
              data-mark={cell ?? ""}
              data-win={result.line.includes(index)}
              ref={(element) => {
                cells.current[index] = element;
              }}
              onKeyDown={(event) => moveFocus(event, index)}
              onClick={() => setBoard((previous) => playTurn(previous, index, mode))}
            >
              <span aria-hidden="true">{cell}</span>
            </button>
          ))}
        </div>
        <div>
          <fieldset>
            <legend>Modo de juego</legend>
            <label>
              <input
                type="radio"
                name="gato-mode"
                checked={mode === "cpu"}
                onChange={() => {
                  setMode("cpu");
                  setBoard(newBoard());
                }}
              />
              Contra el computador
            </label>
            <label>
              <input
                type="radio"
                name="gato-mode"
                checked={mode === "local"}
                onChange={() => {
                  setMode("local");
                  setBoard(newBoard());
                }}
              />
              Dos jugadores
            </label>
          </fieldset>
          <p className="game-status" role="status">
            {status}
          </p>
          <button type="button" className="game-reset" onClick={() => setBoard(newBoard())}>
            Reiniciar partida
          </button>
          <p className="game-instructions">
            Toca una casilla o usa Tab y las flechas del teclado para moverte; Enter o Espacio para
            jugar.
          </p>
        </div>
      </div>
    </Game>
  );
}
