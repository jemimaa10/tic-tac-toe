import { describe, expect, it } from "vitest";
import type { GameBoard, Player } from "../types/game";
import { checkDraw, checkWinner } from "./gameLogic";
import { getBestMove } from "./vsComp";
import { toBoard } from "./testHelpers";

describe("getBestMove", () => {
  it("returns null when the board is full", () => {
    expect(getBestMove(toBoard("XOX" + "XOO" + "OXX"))).toBeNull();
  });

  it("takes the only empty square", () => {
    expect(getBestMove(toBoard("XOX" + "XOO" + "OX-"))).toBe(8);
  });

  it("always returns an empty square", () => {
    const board = toBoard("X--" + "-O-" + "--X");
    const move = getBestMove(board);

    expect(move).not.toBeNull();
    expect(board[move!]).toBeNull();
  });

  it("completes its own line to win", () => {
    expect(getBestMove(toBoard("X-X" + "OO-" + "X--"))).toBe(5);
  });

  it("blocks the player's winning line", () => {
    expect(getBestMove(toBoard("XX-" + "-O-" + "---"))).toBe(2);
  });

  it("prefers winning over blocking", () => {
    expect(getBestMove(toBoard("XX-" + "OO-" + "X--"))).toBe(5);
  });
});

function findGameWherePlayerWins(board: GameBoard): GameBoard | null {
  const winner = checkWinner(board);
  if (winner === "X") return board;
  if (winner === "O" || checkDraw(board)) return null;

  for (let i = 0; i < board.length; i++) {
    if (board[i] !== null) continue;

    const afterPlayer: GameBoard = [...board];
    afterPlayer[i] = "X";

    if (checkWinner(afterPlayer) === "X") return afterPlayer;
    if (checkDraw(afterPlayer)) continue;

    const aiMove = getBestMove(afterPlayer)!;
    const afterAi: GameBoard = [...afterPlayer];
    afterAi[aiMove] = "O" satisfies Player;

    const losingGame = findGameWherePlayerWins(afterAi);
    if (losingGame) return losingGame;
  }

  return null;
}

describe("AI strength", () => {
  it("never loses, whatever the player does", () => {
    expect(findGameWherePlayerWins(toBoard("---------"))).toBeNull();
  });
});
