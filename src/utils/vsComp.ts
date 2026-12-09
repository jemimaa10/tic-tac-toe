import type { GameBoard } from "../types/game";
import { checkWinner, checkDraw } from "./gameLogic";

function minimax(
  board: GameBoard,
  isMaximizing: boolean
): number {
  const winner = checkWinner(board);

  if (winner === "O") return 10;
  if (winner === "X") return -10;
  if (checkDraw(board)) return 0;

  if (isMaximizing) {
    let bestScore = -Infinity;

    for (let i = 0; i < board.length; i++) {
      if (board[i] === null) {
        const nextBoard = [...board];
        nextBoard[i] = "O";

        const score = minimax(nextBoard, false);
        bestScore = Math.max(bestScore, score);
      }
    }

    return bestScore;
  }

  let bestScore = Infinity;

  for (let i = 0; i < board.length; i++) {
    if (board[i] === null) {
      const nextBoard = [...board];
      nextBoard[i] = "X";

      const score = minimax(nextBoard, true);
      bestScore = Math.min(bestScore, score);
    }
  }

  return bestScore;
}

export function getBestMove(board: GameBoard): number | null {
  let bestScore = -Infinity;
  let bestMove: number | null = null;

  for (let i = 0; i < board.length; i++) {
    if (board[i] === null) {
      const nextBoard = [...board];
      nextBoard[i] = "O";

      const score = minimax(nextBoard, false);

      if (score > bestScore) {
        bestScore = score;
        bestMove = i;
      }
    }
  }

  return bestMove;
}
