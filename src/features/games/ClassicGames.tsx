import { Link } from "react-router-dom";
import styled from "styled-components";
import { games } from "./gameCatalog";
import type { ClassicGameId } from "./gameCatalog";

const Shelf = styled.section`
  margin: 0 0 32px;
  padding: clamp(16px,3vw,24px);
  border:1px solid #cbd5e1;
  background:#eaf6f5;
  border-radius:16px;
  h2 { font-size:clamp(1.35rem,3vw,1.8rem); margin-bottom:8px; }
  p { max-width:70ch; margin-bottom:16px; }
  nav { display:grid; grid-template-columns:repeat(auto-fit,minmax(min(190px,100%),1fr));gap:12px; }
  a {display:block;padding:14px 16px;border:1px solid #789a9b;border-radius:10px;background:#fff;text-decoration:none;min-height:48px;}
  a small {display:block;font-size:.8rem;font-weight:500;color:#475569;margin-bottom:4px;}
  a[aria-current="page"] {background:#ccfbf1;border-color:#0f766e;box-shadow:inset 0 -4px #0f766e;}
  a:hover {text-decoration:underline;}
  a:focus-visible {outline:3px solid #0f766e;outline-offset:3px;}
`;

export function ClassicGames({ active }: { active: ClassicGameId | undefined }) {
  return (
    <Shelf aria-labelledby="classic-games-title">
      <h2 id="classic-games-title">Juegos clásicos</h2>
      <p>
        Un guiño a mis primeros ejercicios de programación: resolver problemas pequeños,
        experimentar con reglas y aprender jugando.
      </p>
      <nav aria-label="Juegos clásicos">
        {games.map(({ id, title, subtitle }) => (
          <Link key={id} to={`?juego=${id}`} aria-current={active === id ? "page" : undefined}>
            <small>{subtitle}</small>
            {title}
          </Link>
        ))}
      </nav>
    </Shelf>
  );
}
