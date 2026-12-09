# Tic-Tac-Toe

Tic-tac-toe in the browser, made for the CoLearn Software Engineer Internship assessment.

Live: https://YOUR-APP.vercel.app

You can play against a friend on the same screen, or against the computer. The computer uses minimax, so it can't be beaten. The best you can get is a draw.

## Running it locally

Needs Node.js 22.12 or newer.

```bash
npm install
npm run dev       # start dev server at http://localhost:5173
npm test          # run unit tests
npm run build     # production build
npm run lint
```

## Stack

React 19, TypeScript and Vite. Tests use Vitest. Styling is plain CSS, no UI library.

## Project structure

```
src/
  components/
    Board.tsx        3x3 grid
    Square.tsx       one cell
    Scoreboard.tsx   wins and draws
  utils/
    gameLogic.ts     checkWinner, checkDraw
    vsComp.ts        computer player (minimax)
  types/
    game.ts          Player, GameBoard, GameMode
  App.tsx            game state, turns, scores, screens
```

The game rules live in `utils/` as plain functions that take a board and return a result. They don't know about React, so I could test them on their own and keep the components focused on rendering.

## How the computer picks a move

For every empty square, `getBestMove` tries placing an O there and then runs minimax to play out every possible game from that point. A win for O scores positive, a win for X scores negative, a draw is 0. The computer picks the square with the highest score.

My first version scored every win as +10. The AI never lost, but sometimes it skipped a move that would win right away and picked a different square that would also win, just a few turns later. A unit test caught this. Now the score is `10 - depth`, so a faster win is worth more and a slower loss is less bad.

A full game tree for 3x3 is small (fewer than 550k positions from an empty board), so there's no need for pruning or caching here.

## Tests

The tests are in `src/utils/*.test.ts` and cover:

- all 8 winning lines, plus a draw and a board with no winner yet
- the AI taking a winning move, blocking the player, and preferring a win over a block
- a test that plays every possible game against the AI and checks the player never wins

## Things I'd add with more time

- Move the game state out of `App.tsx` into a custom hook (e.g. `useTicTacToe`)
- Highlight the winning line
- Let the player choose to go first or second against the computer
- Keep the score after a page refresh (localStorage)
