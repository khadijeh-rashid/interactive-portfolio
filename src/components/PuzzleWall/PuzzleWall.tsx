import { useState } from "react";

import { PuzzleShape1 } from "../Hero/PuzzleShape1";
import { PuzzleShape2 } from "../Hero/PuzzleShape2";
import type { PlacedPuzzle, Puzzle } from "../Hero/types";

import "./PuzzleWall.css"

type PuzzleWallProps = {
  puzzle: Puzzle;
};

export function PuzzleWall({ puzzle }: PuzzleWallProps) {

const [pieces, setPieces] = useState<PlacedPuzzle[]>([
  { shape: "Shape 1", color: "pink", initials: "AB", id: '1', row: 0, col: 0 },
  { shape: "Shape 2", color: "purple", initials: "CD", id: '2', row: 0, col: 1},
  { shape: "Shape 2", color: "blue", initials: "EF", id: '3', row: 1, col: 0 },
  { shape: "Shape 1", color: "orange", initials: "GH", id: '4', row: 1, col: 1 },
  { shape: "Shape 1", color: "green", initials: "IJ", id: '5', row: 2, col: 0 },
  { shape: "Shape 2", color: "pink", initials: "KL", id: '6', row: 2, col: 1 }
]);

function addPiece() {
  const position = findAvailablePosition(puzzle.shape);

  if(position === null) {
    return
  };

  const newPiece: PlacedPuzzle = {
    shape: puzzle.shape,
    color: puzzle.color,
    initials: puzzle.initials,
    id: crypto.randomUUID(),
    row: position.row,
    col: position.col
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

const maxRow = Math.max(...pieces.map(piece => piece.row));

const rows: (PlacedPuzzle | null)[][] = [];

for(let row = 0; row <= maxRow; row++) {
  const currentRow: (PlacedPuzzle | null)[] = [];

  for(let col = 0; col < rowSize; col++) {
    const piece = pieces.find(
      piece => piece.row === row && piece.col === col
    );
    currentRow.push(piece ?? null);
  }

  rows.push(currentRow);
}

  return (
    <>
    <div className="puzzle-wall">
      {rows.map((row, rowIndex) => (
        <div 
          className="puzzle-row"
          key={rowIndex}
        >
          {row.map((piece, colIndex) => {

            if(piece === null) {
              return (
                <div
                  className="puzzle-placeholder"
                  key={`empty-${colIndex}`}
                />
              );
            }

            return piece.shape === "Shape 1" ? (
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
            );
        })}
    </div>
      ))}
    </div>

    <button onClick={addPiece}>
        Place Puzzle
    </button>

  </>
  );
   
}
