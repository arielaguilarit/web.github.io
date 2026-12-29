import { Gato } from "./Gato";

export const games = [
  { id: "gato", title: "Gato", subtitle: "Estrategia · tres en línea", View: Gato },
] as const;
export type ClassicGameId = (typeof games)[number]["id"];

export function findClassicGame(id: string | null) {
  return games.find((game) => game.id === id);
}
