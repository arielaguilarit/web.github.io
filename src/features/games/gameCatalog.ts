import { Gato } from "./Gato";
import { Snake } from "./Snake";

export const games = [
  { id: "gato", title: "Gato", subtitle: "Estrategia · tres en línea", View: Gato },
  { id: "snake", title: "Snake", subtitle: "Reflejos · serpiente", View: Snake },
] as const;
export type ClassicGameId = (typeof games)[number]["id"];

export function findClassicGame(id: string | null) {
  return games.find((game) => game.id === id);
}
