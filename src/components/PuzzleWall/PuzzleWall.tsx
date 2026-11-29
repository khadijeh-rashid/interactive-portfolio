import { PuzzleShape1 } from "../Hero/PuzzleShape1";
import { PuzzleShape2 } from "../Hero/PuzzleShape2";
import type { Puzzle } from "../Hero/types";

import "./PuzzleWall.css"

export function PuzzleWall() {

const pieces: Puzzle[] = [
  { shape: "Shape 1", color: "pink", initials: "AB" },
  { shape: "Shape 2", color: "purple", initials: "CD" },
  { shape: "Shape 2", color: "blue", initials: "EF" },
  { shape: "Shape 1", color: "orange", initials: "GH" },
  { shape: "Shape 1", color: "green", initials: "IJ" },
  { shape: "Shape 2", color: "pink", initials: "KL" }
];

const rowSize = 2;
const rows: Puzzle[][] = [];

for(let i = 0; i < pieces.length; i += rowSize) {
  rows.push(pieces.slice(i, i + rowSize));
}

  return (
    <div className="puzzle-wall">
      {rows.map((row, rowIndex) => (
        <div 
          className="puzzle-row"
          key={rowIndex}
        >
          {row.map((piece, pieceIndex) => (
            piece.shape === "Shape 1" ? (
          <PuzzleShape1 
            key={pieceIndex}
            color={piece.color}
            initials={piece.initials}
          />
        ) : (
          <PuzzleShape2
            key={pieceIndex}
            color={piece.color}
            initials={piece.initials}
          />
        )
      ))}
    </div>
      ))}
    </div>
  );
}