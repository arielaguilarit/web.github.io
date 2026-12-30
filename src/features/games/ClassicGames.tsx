import { Link } from "react-router-dom";
import styled from "styled-components";
import { games } from "./gameCatalog";
import type { ClassicGameId } from "./gameCatalog";

const Shelf = styled.section`
  margin: 0 0 28px;
  color: #edf6fc;
  h2 { font-size:clamp(1.35rem,3vw,1.8rem); margin:0 0 8px; color: #edf6fc; }
  p { max-width:70ch; margin:0 0 20px; color:#bdd0dc; }
  nav { display:grid; grid-template-columns:repeat(auto-fit,minmax(min(220px,100%),1fr));gap:16px; }
  nav a {display:grid;grid-template-columns:76px minmax(0,1fr);align-items:center;gap:16px;
    padding:20px; border:1px solid #436272; border-radius:14px; background:#152f40;
    color:#edf6fc; text-decoration:none;min-height:112px;}
  nav a small {display:block;font-size:.82rem;font-weight:500;color:#bdd0dc;margin:4px 0;}
  nav a strong {font-size:1.25rem;}
  nav a[aria-current="page"] {background:#17423f;border-color:#5eead4;box-shadow:inset 0 -3px #5eead4;}
  nav a:hover {border-color:#99f6e4;}
  nav a:focus-visible {outline:3px solid #fcd34d;outline-offset:3px;}
  .arcade-mark {display:grid;grid-template-columns:repeat(3,1fr);gap:3px;aspect-ratio:1;
    width:76px;padding:6px;border-radius:10px;background:#0e2030;border:1px solid #436272;}
  .arcade-mark span {display:grid;place-items:center;background:#1f3c4c;border-radius:3px;
    color:#99f6e4;font:bold .85rem/1 ui-monospace,monospace;}
  .arcade-mark span[data-mark="O"] {color:#fcd34d;}
  .arcade-mark span[data-mark="body"] {background:#5eead4;}
  .arcade-mark span[data-mark="head"] {background:#99f6e4;}
  .arcade-mark span[data-mark="food"] {background:#fcd34d;}
  .arcade-mark span[data-mark="1"] {background:#164e49;color:#ccfbf1;}
  .arcade-mark span[data-mark="2"] {background:#164e49;color:#fcd34d;}
  .arcade-mark span[data-mark="⚑"] {color:#fcd34d;}
  @media (max-width:360px) {nav a {padding:14px;gap:10px;}}
`;

const motifs = {
  gato: ["X", "", "O", "", "X", "", "O", "", "X"],
  snake: ["", "", "food", "head", "body", "body", "", "", "body"],
  buscaminas: ["1", "2", "⚑", "1", "2", "", "", "1", "1"],
} as const;

export function ClassicGames({ active }: { active: ClassicGameId | undefined }) {
  return (
    <Shelf aria-labelledby="classic-games-title">
      <h2 id="classic-games-title">Juegos clásicos</h2>
      <p>{active ? "Cambia de juego cuando quieras." : "Elige tu próxima partida."}</p>
      <nav aria-label="Juegos clásicos">
        {games.map(({ id, title, subtitle, motif }) => (
          <Link key={id} to={`?juego=${id}`} aria-current={active === id ? "page" : undefined}>
            <span className="arcade-mark" aria-hidden="true">
              {motifs[motif].map((mark, i) => (
                <span key={i} data-mark={mark}>
                  {["X", "O", "1", "2", "⚑"].includes(mark) ? mark : ""}
                </span>
              ))}
            </span>
            <span>
              <strong>{title}</strong>
              <small>{subtitle}</small>
              {active === id ? "Seleccionado" : "Jugar →"}
            </span>
          </Link>
        ))}
      </nav>
    </Shelf>
  );
}
