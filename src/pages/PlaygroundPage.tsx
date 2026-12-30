import { useLayoutEffect, useRef } from "react";
import { useNavigationType, useSearchParams } from "react-router-dom";
import styled from "styled-components";
import PageHeader from "../components/shared/PageHeader";
import { DetailContent, DetailPage } from "../components/shared/styles";
import { ClassicGames } from "../features/games/ClassicGames";
import { findClassicGame } from "../features/games/gameCatalog";
import { sections } from "../content/sections";

const ArcadePage = styled(DetailPage)`
  && { background: radial-gradient(ellipse at 85% 24%,#173b43 0,transparent 42%), #101e29; }
  &[data-cinema-scroll] [data-cinema-content] {
    width: min(1040px, calc(100% - 32px));
    padding-top: clamp(24px,5vw,56px);
  }
`;

const ArcadeContent = styled(DetailContent)`
  &[data-cinema-content]::before, &[data-cinema-content]::after { display:none; }
  .arcade-note { color: #bdd0dc; font-size: .9rem; margin: 24px 0 0; }
  [data-arcade-game] > section { max-width: none; }
  [data-arcade-game] h2 { scroll-margin-top: 86px; }
`;

export default function PlaygroundPage() {
  const [params] = useSearchParams();
  const game = findClassicGame(params.get("juego"));
  const { View } = game ?? {};
  const panel = useRef<HTMLDivElement>(null);
  const previousGame = useRef(game?.id);
  const navigationType = useNavigationType();

  useLayoutEffect(() => {
    const changed = previousGame.current !== game?.id;
    previousGame.current = game?.id;
    if (!changed || !game || navigationType !== "PUSH") return;
    const heading = panel.current?.querySelector("h2");
    if (!heading) return;
    heading.tabIndex = -1;
    heading.focus({ preventScroll: true });
    heading.scrollIntoView({ block: "start", behavior: "instant" });
  }, [game, navigationType]);
  return (
    <ArcadePage>
      <PageHeader
        eyebrow="De vuelta a los clásicos"
        title={sections.playground.title}
        description={sections.playground.description}
      />
      <ArcadeContent>
        <ClassicGames active={game?.id} />
        {View && (
          <div data-arcade-game ref={panel}>
            <View key={game?.id} />
          </div>
        )}
        <p className="arcade-note">
          Las partidas se ejecutan en tu navegador, sin cuentas ni registros.
        </p>
      </ArcadeContent>
    </ArcadePage>
  );
}
