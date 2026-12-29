import { ClassicGames } from "../games/ClassicGames";
import { findClassicGame } from "../games/gameCatalog";
import { AgentsLab } from "./AgentsLab";
import { BreakerLab } from "./BreakerLab";
import { NavigationLab } from "./NavigationLab";
import { Link, useSearchParams } from "react-router-dom";
import styled from "styled-components";
import { EventLab } from "../events/EventLab";

const experiments = [
  { id: "eventos", area: "Sistemas distribuidos", title: "Entrega de eventos", View: EventLab },
  { id: "microfrontends", area: "Arquitectura", title: "Microfrontends", View: NavigationLab },
  {
    id: "circuit-breaker",
    area: "Sistemas distribuidos",
    title: "Circuit Breaker",
    View: BreakerLab,
  },
  { id: "agentes", area: "AI Engineering", title: "Flujo de agentes", View: AgentsLab },
] as const;

const Menu = styled.nav`
 display:grid; grid-template-columns:repeat(auto-fit,minmax(min(210px,100%),1fr));
 gap:12px; margin-bottom:36px;
 a {padding:16px; border:1px solid #94a3b8; border-radius:12px; text-decoration:none; background:white; color:#123149;}
 a:hover {border-color:#0f766e; text-decoration:underline;}
 a:focus-visible {outline:3px solid #0f766e;outline-offset:3px;}
 a[aria-current] {background:#ccfbf1;box-shadow:inset 0 -4px #0f766e;border-color:#0f766e;}
 small {display:block; font-weight:500; margin-bottom:6px;}
`;

export function Catalog() {
  const [params] = useSearchParams();
  const game = findClassicGame(params.get("juego"));
  const active = experiments.find((item) => item.id === params.get("demo")) ?? experiments[0];
  const { View } = game ?? active;
  return (
    <>
      <Menu aria-label="Experimentos" data-decision-shelf>
        {experiments.map(({ id, area, title }, index) => (
          <Link
            className="editorial-card-link"
            data-decision-pointer="card"
            key={id}
            to={"?demo=" + id}
            aria-current={!game && id === active.id ? "page" : undefined}
          >
            <div className="decision-hit-art">
              <small>
                0{index + 1} · {area}
              </small>
              {title}
            </div>
          </Link>
        ))}
      </Menu>
      <ClassicGames active={game?.id} />
      <View />
    </>
  );
}
