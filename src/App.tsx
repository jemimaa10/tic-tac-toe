import { useEffect, useRef, useState } from "react";
import Board from "./components/Board";
import Scoreboard from "./components/ScoreBoard";
import type { GameBoard, GameMode, Player } from "./types/game";
import { checkWinner, checkDraw } from "./utils/gameLogic";
import { getBestMove } from "./utils/vsComp";
import "./App.css";

interface Scores {
  x: number;
  o: number;
  draws: number;
}

function App() {
  const [gameMode, setGameMode] = useState<GameMode | null>(null);

  const [board, setBoard] = useState<GameBoard>(
    Array(9).fill(null)
  );

  const [currentPlayer, setCurrentPlayer] =
    useState<Player>("X");

  const [scores, setScores] = useState<Scores>({
    x: 0,
    o: 0,
    draws: 0,
  });

  const scoredRound = useRef(false);

  const winner = checkWinner(board);
  const isDraw = !winner && checkDraw(board);
  const isGameOver = winner !== null || isDraw;

  useEffect(() => {
    if (!isGameOver || scoredRound.current) {
      return;
    }

    scoredRound.current = true;

    setScores((previousScores) => {
      if (winner === "X") {
        return {
          ...previousScores,
          x: previousScores.x + 1,
        };
      }

      if (winner === "O") {
        return {
          ...previousScores,
          o: previousScores.o + 1,
        };
      }

      return {
        ...previousScores,
        draws: previousScores.draws + 1,
      };
    });
  }, [isGameOver, winner]);

  useEffect(() => {
    if (
      gameMode !== "AI" ||
      currentPlayer !== "O" ||
      isGameOver
    ) {
      return;
    }

    const timer = window.setTimeout(() => {
      const bestMove = getBestMove(board);

      if (bestMove !== null) {
        const nextBoard = [...board];
        nextBoard[bestMove] = "O";

        setBoard(nextBoard);
        setCurrentPlayer("X");
      }
    }, 500);

    return () => window.clearTimeout(timer);
  }, [board, currentPlayer, gameMode, isGameOver]);

  function handleSquareClick(index: number) {
    if (
      board[index] !== null ||
      isGameOver ||
      gameMode === null ||
      (gameMode === "AI" && currentPlayer !== "X")
    ) {
      return;
    }

    const nextBoard = [...board];
    nextBoard[index] = currentPlayer;

    setBoard(nextBoard);

    const nextWinner = checkWinner(nextBoard);
    const nextDraw = !nextWinner && checkDraw(nextBoard);

    if (!nextWinner && !nextDraw) {
      setCurrentPlayer(
        currentPlayer === "X" ? "O" : "X"
      );
    }
  }

  function handleNewGame() {
    scoredRound.current = false;
    setBoard(Array(9).fill(null));
    setCurrentPlayer("X");
  }

  function handleBackToMenu() {
    scoredRound.current = false;
    setBoard(Array(9).fill(null));
    setCurrentPlayer("X");
    setScores({ x: 0, o: 0, draws: 0 });
    setGameMode(null);
  }


  if (gameMode === null) {
    return (
      <main className="game-container">
        <div className="menu-card">

          <h1>
            Tic-Tac-<span>Toe</span>
          </h1>

          <p className="subtitle">
            Choose Game Mode
          </p>

          <div className="mode-options">
            <button
              className="mode-button"
              onClick={() => setGameMode("AI")}
            >
              <span className="mode-icon">🤖</span>
              <span className="mode-title">
                Player vs AI
              </span>
              <span className="mode-description">
                Challenge the computer
              </span>
              <span className="mode-arrow">→</span>
            </button>

            <button
              className="mode-button"
              onClick={() => setGameMode("PVP")}
            >
              <span className="mode-icon">👥</span>
              <span className="mode-title">
                Player vs Player
              </span>
              <span className="mode-description">
                Play with a friend
              </span>
              <span className="mode-arrow">→</span>
            </button>
          </div>

          <p className="footer-note">
            A simple game.
          </p>
        </div>
      </main>
    );
  }

  const playerXLabel = gameMode === "AI" ? "You" : "Player X";
  const playerOLabel = gameMode === "AI" ? "Computer" : "Player O";

  return (
    <main className="game-container">
      <div className="game-card">
        <div className="game-header">
          <button
            className="back-button"
            onClick={handleBackToMenu}
          >
            ← Menu
          </button>

          
        </div>

        <h1>Tic-Tac-Toe</h1>

        <p className="game-mode-label">
          {gameMode === "AI"
            ? "PLAYER VS COMPUTER"
            : "LOCAL MULTIPLAYER"}
        </p>

        <Scoreboard
          playerXLabel={playerXLabel}
          playerOLabel={playerOLabel}
          playerXScore={scores.x}
          playerOScore={scores.o}
          draws={scores.draws}
        />

        <div className={`game-status ${isGameOver ? "game-over" : ""}`}>
          {winner
            ? winner === "X"
              ? `${playerXLabel} wins!`
              : `${playerOLabel} wins!`
            : isDraw
              ? "It's a draw!"
              : gameMode === "AI"
                ? currentPlayer === "X"
                  ? "Your turn"
                  : "Computer is thinking..."
                : `Player ${currentPlayer}'s turn`}
        </div>

        <Board
          board={board}
          onSquareClick={handleSquareClick}
        />

        <button
          className="reset-button"
          onClick={handleNewGame}
        >
          Play Again
        </button>

        <p className="footer-note">
          {isGameOver
            ? "Ready for another round?"
            : "First to get three in a row wins."}
        </p>
      </div>
    </main>
  );
}

export default App;
