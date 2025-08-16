import React from "react";

// lays out the grid view, value is X or O
const Squares = ({ value, onClick }) => {
  return (
    <button className="square" onClick={onClick}>
      {value}
    </button>
  );
}
export default Squares;