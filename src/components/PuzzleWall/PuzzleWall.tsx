import { useState } from "react";

import { PuzzleShape1 } from "../Hero/PuzzleShape1";
import { PuzzleShape2 } from "../Hero/PuzzleShape2";
import type { PlacedPuzzle } from "../Hero/types";

import "./PuzzleWall.css"

export function PuzzleWall() {


const [pieces, setPieces] = useState<PlacedPuzzle[]>([
  { shape: "Shape 1", color: "pink", initials: "AB", id: '1', row: 0, col: 0 },
  { shape: "Shape 2", color: "purple", initials: "CD", id: '2', row: 0, col: 1},
  { shape: "Shape 2", color: "blue", initials: "EF", id: '3', row: 1, col: 0 },
  { shape: "Shape 1", color: "orange", initials: "GH", id: '4', row: 1, col: 1 },
  { shape: "Shape 1", color: "green", initials: "IJ", id: '5', row: 2, col: 0 },
  { shape: "Shape 2", color: "pink", initials: "KL", id: '6', row: 2, col: 1 }
]);

function addPiece() {
  const newPiece: PlacedPuzzle = {
    shape: "Shape 2",
    color: "blue",
    initials: "MN",
    id: "7",
    row: 3,
    col: 0
  };

  setPieces(prev => [...prev, newPiece]);
}

function getRequiredShape(row: number, col: number) {
  const sum = row + col;
  return sum % 2 === 0 ? "Shape 1" : "Shape 2";
}

function isOccupied(row: number, col: number) {
  return pieces.some(piece => piece.row === row && piece.col === col);
}

function findAvailablePosition(shape: string) {
  for(let row = 0; row <= pieces.length; row++) {
    for(let col = 0; col < rowSize; col++) {
      if(!isOccupied(row, col) && shape === getRequiredShape(row, col)) {
        return { row, col };
      } 
    }
  }
  return null;
}

const rowSize = 2;
const rows: PlacedPuzzle[][] = [];

for(let i = 0; i < pieces.length; i += rowSize) {
  rows.push(pieces.slice(i, i + rowSize));
}

  return (
    <>
    <div className="puzzle-wall">
      {rows.map((row, rowIndex) => (
        <div 
          className="puzzle-row"
          key={rowIndex}
        >
          {row.map((piece) => (
            piece.shape === "Shape 1" ? (
          <PuzzleShape1
            key={piece.id}
            color={piece.color}
            initials={piece.initials}
          />
        ) : (
          <PuzzleShape2
            key={piece.id}
            color={piece.color}
            initials={piece.initials}
          />
        )
      ))}
    </div>
      ))}
    </div>

    <button onClick={addPiece}>
        Add Puzzle Piece
      </button>
  </>
  );
   
}