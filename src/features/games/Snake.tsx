import { useEffect, useRef, useState } from "react";
import type { KeyboardEvent } from "react";
import styled from "styled-components";
import {
  newSnake,
  samePoint,
  SNAKE_SIZE,
  SNAKE_TICK_MS,
  steerSnake,
  stepSnake,
  toggleSnake,
} from "./snake";
import type { Direction, Point, SnakePhase } from "./snake";

const Game = styled.section`
  min-width:0; max-width:860px; padding:clamp(16px,4vw,36px);
  background:linear-gradient(160deg,#0f2436,#102b39 56%,#0f172a);
  border:1px solid #315568; border-radius:22px; color:#f8fafc;
  box-shadow:0 18px 44px rgba(15,23,42,.12);
  .game-eyebrow { color:#99f6e4; font:750 .8rem/1.5 ui-monospace,monospace; letter-spacing:.08em; }
  h2 {color:#f8fafc;margin:8px 0 14px;}
  p {color:#dbeafe;}
  .snake-layout {display:grid;grid-template-columns:minmax(0,1fr) minmax(0,.72fr);align-items:start;gap:24px;margin-top:24px;}
  .snake-board {width:100%;max-width:440px;aspect-ratio:1;display:grid;grid-template:repeat(12,minmax(0,1fr))/repeat(12,minmax(0,1fr));gap:2px;padding:6px;background:#071b28;border:1px solid #54788a;border-radius:12px;box-sizing:border-box;}
  .snake-cell {background:#173344;border-radius:2px;min-width:0;}
  .snake-cell[data-kind="body"] {background:#2dd4bf;}
  .snake-cell[data-kind="head"] {background:#ccfbf1;border:2px solid #0d9488;}
  .snake-cell[data-kind="food"] {background:#fcd34d;border-radius:50%;}
  .snake-controls {display:grid;grid-template-columns:repeat(3,minmax(44px,1fr));gap:8px;max-width:244px;margin:14px 0;}
  button {font:inherit;min-height:44px;border:1px solid #54788a;background:#152f40;color:#f8fafc;border-radius:8px;padding:8px;font-weight:750;cursor:pointer;}
  button:hover:not(:disabled) {border-color:#99f6e4;background:#214654;}
  button:focus-visible,.snake-board:focus-visible {outline:3px solid #99f6e4;outline-offset:3px;}
  button:disabled {opacity:.55;cursor:default;}
  .snake-primary {background:#99f6e4;color:#10243a;border-color:#99f6e4;}
  .snake-primary:hover:not(:disabled) {background:#ccfbf1; color:#10243a;}
  .snake-actions {display:flex;flex-wrap:wrap;gap:8px;margin-top:12px;}
  .snake-action {padding-inline:14px;flex:1;}
  .snake-status {min-height:44px;box-sizing:border-box;padding:12px;background:#10243a;border:1px solid #54788a;border-radius:10px;font-weight:750;}
  .snake-score {font-size:1.3rem;font-weight:800;color:#99f6e4;}
  .snake-help {font-size:.9rem;line-height:1.5;}
  @media(max-width:720px) {.snake-layout {grid-template-columns:1fr;}}
`;
const directions: { key: Direction; label: string; symbol: string; column: number; row: number }[] =
  [
    { key: "up", label: "Arriba", symbol: "↑", column: 2, row: 1 },
    { key: "left", label: "Izquierda", symbol: "←", column: 1, row: 2 },
    { key: "down", label: "Abajo", symbol: "↓", column: 2, row: 2 },
    { key: "right", label: "Derecha", symbol: "→", column: 3, row: 2 },
  ];
const keyDirections: Record<string, Direction> = {
  ArrowUp: "up",
  ArrowDown: "down",
  ArrowLeft: "left",
  ArrowRight: "right",
  w: "up",
  s: "down",
  a: "left",
  d: "right",
};
const phaseText: Record<SnakePhase, string> = {
  ready: "Listo para jugar.",
  running: "En juego.",
  paused: "En pausa.",
  lost: "Partida terminada.",
  won: "¡Tablero completo!",
};
const squares: Point[] = Array.from({ length: SNAKE_SIZE ** 2 }, (_, i) => ({
  x: i % SNAKE_SIZE,
  y: Math.floor(i / SNAKE_SIZE),
}));

export function Snake() {
  const [state, setState] = useState(newSnake);
  const board = useRef<HTMLDivElement>(null);
  const running = state.phase === "running";
  const terminal = state.phase === "lost" || state.phase === "won";
  useEffect(() => {
    if (!running) return;
    const timer = window.setInterval(() => {
      const sample = Math.random();
      setState((previous) => stepSnake(previous, sample));
    }, SNAKE_TICK_MS);
    return () => window.clearInterval(timer);
  }, [running]);
  useEffect(() => {
    function onVisibility() {
      if (document.hidden)
        setState((previous) => (previous.phase === "running" ? toggleSnake(previous) : previous));
    }
    document.addEventListener("visibilitychange", onVisibility);
    return () => document.removeEventListener("visibilitychange", onVisibility);
  }, []);
  function steer(direction: Direction) {
    setState((previous) => steerSnake(previous, direction));
  }
  function toggle() {
    setState((previous) => toggleSnake(previous));
    if (!running) board.current?.focus({ preventScroll: true });
  }
  function onKey(event: KeyboardEvent<HTMLDivElement>) {
    if (event.altKey || event.ctrlKey || event.metaKey) return;
    const direction = keyDirections[event.key] ?? keyDirections[event.key.toLowerCase()];
    if (direction) {
      event.preventDefault();
      steer(direction);
    } else if (event.key === " " && !event.repeat && !terminal) {
      event.preventDefault();
      toggle();
    }
  }
  const head = state.body[0];
  const actionLabel = state.phase === "ready" ? "Comenzar" : running ? "Pausar" : "Continuar";
  return (
    <Game aria-labelledby="snake-title">
      <p className="game-eyebrow">CLÁSICO 02 · REFLEJOS Y ESTRATEGIA</p>
      <h2 id="snake-title">Snake</h2>
      <p>
        Guía la serpiente hasta la comida. Cada bocado suma un punto y alarga el cuerpo. Evita las
        paredes y tu propia cola.
      </p>
      <div className="snake-layout">
        <div
          className="snake-board"
          role="group"
          aria-label="Tablero de Snake"
          aria-describedby="snake-help"
          tabIndex={0}
          ref={board}
          onKeyDown={onKey}
          data-head={head ? `${head.x},${head.y}` : ""}
          data-direction={state.direction}
        >
          {squares.map((point) => {
            const kind =
              head && samePoint(head, point)
                ? "head"
                : state.body.some((cell) => samePoint(cell, point))
                  ? "body"
                  : state.food && samePoint(state.food, point)
                    ? "food"
                    : "empty";
            return (
              <span
                key={`${point.x},${point.y}`}
                aria-hidden="true"
                className="snake-cell"
                data-kind={kind}
              />
            );
          })}
        </div>
        <div>
          <p className="snake-score" aria-live="polite">
            Puntaje: {state.score}
          </p>
          <p className="snake-status" role="status">
            {phaseText[state.phase]}
          </p>
          <div className="snake-actions">
            {!terminal && (
              <button type="button" className="snake-primary snake-action" onClick={toggle}>
                {actionLabel}
              </button>
            )}
            <button type="button" className="snake-action" onClick={() => setState(newSnake())}>
              Reiniciar partida
            </button>
          </div>
          <div className="snake-controls" role="group" aria-label="Controles de dirección">
            {directions.map(({ key, label, symbol, column, row }) => (
              <button
                key={key}
                type="button"
                aria-label={label}
                disabled={!running}
                onClick={() => steer(key)}
                style={{ gridColumn: column, gridRow: row }}
              >
                {symbol}
              </button>
            ))}
          </div>
          <p className="snake-help" id="snake-help">
            Pulsa Comenzar y usa las flechas o WASD dentro del tablero. Espacio pausa o continúa; en
            el celular puedes usar las cuatro flechas táctiles.
          </p>
        </div>
      </div>
    </Game>
  );
}
