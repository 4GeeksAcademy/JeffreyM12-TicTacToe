import Squares from "./Squares";

const Board = ({ squares, onSquareClick }) => {
  function renderSquare(i) {
    return (
      <Squares
        value={squares[i]}
        onClick={() => onSquareClick(i)}
      />
    );
  }

  // creates the board 3x3
  return (
    <div>
      <div className="board-row">
        {renderSquare(0)}
        {renderSquare(1)}
        {renderSquare(2)}
      </div>
      <div className="board-row">
        {renderSquare(3)}
        {renderSquare(4)}
        {renderSquare(5)}
      </div>
      <div className="board-row">
        {renderSquare(6)}
        {renderSquare(7)}
        {renderSquare(8)}
      </div>
    </div>
  );
}
export default Board;