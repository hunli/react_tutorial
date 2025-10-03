import { useState } from 'react';

function Square({ value, onSquareClick }) {
  return (
    <button
      className="square"
      onClick={onSquareClick}
    >
      {value}
    </button>
  );
}

export default function Board() {
  const [squares, setSquares] = useState(Array(9).fill(null));
  const [xIsNext, setXIsNext] = useState(true);
  let status;
  const winner = calculateWinner(squares);

  if (winner) {
    status = "Winner: " + winner;
  } else {
    status = "Next Player: " + (!xIsNext ? "0" : "X");
  }

  function handleClick(i) {
    const nextSquares = squares.slice();

    if (nextSquares[i] !== null || calculateWinner(squares)) { return } ;

    nextSquares[i] = xIsNext ? 'X' : 'O';

    setSquares(nextSquares);
    setXIsNext(!xIsNext);
  }

  return (
    <>
      <div className="status">{status}</div>
      <div className="board-row">
        <Square value={squares[0]} onSquareClick={() => handleClick(0)} />
        <Square value={squares[1]} onSquareClick={() => handleClick(1)} />
        <Square value={squares[2]} onSquareClick={() => handleClick(2)} />
      </div>
      <div className="board-row">
        <Square value={squares[3]} onSquareClick={() => handleClick(3)} />
        <Square value={squares[4]} onSquareClick={() => handleClick(4)} />
        <Square value={squares[5]} onSquareClick={() => handleClick(5)} />
      </div>
      <div className="board-row">
        <Square value={squares[6]} onSquareClick={() => handleClick(6)} />
        <Square value={squares[7]} onSquareClick={() => handleClick(7)} />
        <Square value={squares[8]} onSquareClick={() => handleClick(8)} />
      </div>
    </>
  );
}

function calculateWinner(squares) {
  for(let i = 0; i < squares.length / 3; i++) {
    if (squares[i] === squares[i + 1] && squares[i + 1] == squares[i + 2]) return squares[i];
    if (squares[i] === squares[i + 3] && squares[i + 3] == squares[i + 6]) return squares[i];
    if (squares[0] === squares[4] && squares[4] == squares[8]) return squares[8];
    if (squares[2] === squares[4] && squares[4] == squares[6]) return squares[6];
  }

  return null;
}