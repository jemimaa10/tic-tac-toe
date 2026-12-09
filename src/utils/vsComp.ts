import type { GameBoard } from "../types/game";
import { checkWinner, checkDraw } from "./gameLogic";

function minimax(
  board: GameBoard,
  isMaximizing: boolean,
  depth: number
): number {
  const winner = checkWinner(board);

  if (winner === "O") return 10 - depth; // win sooner = lebih bangus
  if (winner === "X") return depth - 10; // lose later = ga buruk
  if (checkDraw(board)) return 0;

  if (isMaximizing) {
    let bestScore = -Infinity;

    for (let i = 0; i < board.length; i++) {
      if (board[i] === null) {
        const nextBoard = [...board];
        nextBoard[i] = "O";

        const score = minimax(nextBoard, false, depth + 1);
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

      const score = minimax(nextBoard, true, depth + 1);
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

      const score = minimax(nextBoard, false, 1);

      if (score > bestScore) {
        bestScore = score;
        bestMove = i;
      }
    }
  }

  return bestMove;
}
