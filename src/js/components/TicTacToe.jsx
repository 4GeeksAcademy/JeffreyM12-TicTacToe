import { useState } from "react";
import Board from "./Board";

export default function TicTacToe() {
  const [squares, setSquares] = useState(Array(9).fill(null));
  const [xIsNext, setXIsNext] = useState(true);

  function handleClick(i) {
    if (squares[i] || calculateWinner(squares)) return;

    const nextSquares = squares.slice();
    nextSquares[i] = xIsNext ? "X" : "O";
    setSquares(nextSquares);
    setXIsNext(!xIsNext);
  }

  // function for the reset button
   function handleReset() {
    setSquares(Array(9).fill(null));
    setXIsNext(true);
  }

  // calculates the winner of the game, or draw
  const winner = calculateWinner(squares);
  const isDraw = !winner && squares.every(square => square !== null);

  let status;
  if (winner) {
    status = `Winner: ${winner}`;
  } 
  else if (isDraw) {
    status = "Draw!";
  } 
  else {
    status = `Next player: ${xIsNext ? "X" : "O"}`;
  }

  return (
    <div className = "container">
      <h1>TicTacToe</h1>
      <div className="game-card">
        <div className="game-board">
          <Board squares={squares} onSquareClick={handleClick} />
        </div>
        <div className="game-info">{status}</div>
        <button className="reset-btn" onClick={handleReset}>
          Reset Game
        </button>
      </div>
    </div>
  );
}

function calculateWinner(squares) {
  const lines = [
    [0, 1, 2], [3, 4, 5], [6, 7, 8], // rows
    [0, 3, 6], [1, 4, 7], [2, 5, 8], // columns
    [0, 4, 8], [2, 4, 6],            // diagonally
  ];
  for (let [a, b, c] of lines) {
    if (squares[a] && squares[a] === squares[b] && squares[a] === squares[c]) {
      return squares[a];
    }
  }
  return null;
}
