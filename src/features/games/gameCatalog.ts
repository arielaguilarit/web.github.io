import { Buscaminas } from "./Buscaminas";
import { Gato } from "./Gato";
import { Snake } from "./Snake";

export const games = [
  { id: "gato", title: "Gato", subtitle: "Estrategia · tres en línea", motif: "gato", View: Gato },
  { id: "snake", title: "Snake", subtitle: "Reflejos · serpiente", motif: "snake", View: Snake },
  {
    id: "buscaminas",
    title: "Buscaminas",
    subtitle: "Lógica · descubre las casillas",
    motif: "buscaminas",
    View: Buscaminas,
  },
] as const;
export type ClassicGameId = (typeof games)[number]["id"];

export function findClassicGame(id: string | null) {
  return games.find((game) => game.id === id);
}
