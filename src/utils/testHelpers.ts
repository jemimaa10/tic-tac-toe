import type { GameBoard } from "../types/game";

export function toBoard(layout: string): GameBoard {
  if (layout.length !== 9) {
    throw new Error(`Board layout must have 9 squares, got ${layout.length}`);
  }

  return layout
    .split("")
    .map((cell) => (cell === "X" || cell === "O" ? cell : null));
}
