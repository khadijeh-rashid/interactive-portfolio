import { PuzzleShape1 } from "../Hero/PuzzleShape1";
import { PuzzleShape2 } from "../Hero/PuzzleShape2";
import type { Puzzle } from "../Hero/types";

import "./PuzzleWall.css"

export function PuzzleWall() {

const pieces: Puzzle[] = [
  { shape: "Shape 1", color: "pink", initials: "AB" },
  { shape: "Shape 2", color: "purple", initials: "CD" },
  { shape: "Shape 2", color: "blue", initials: "EF" },
  { shape: "Shape 1", color: "orange", initials: "GH" }
];

const firstRow = pieces.slice(0, 2);
const secondRow = pieces.slice(2,4);

  return (
    <div className="puzzle-wall">
      <div className="puzzle-row">
        {firstRow.map((piece, index) => (
        piece.shape === "Shape 1" ? (
          <PuzzleShape1 
            key={index}
            color={piece.color}
            initials={piece.initials}
          />
        ) : (
          <PuzzleShape2
            key={index}
            color={piece.color}
            initials={piece.initials}
          />
        )
        ))}
      </div>
        
      <div className="puzzle-row">
        {secondRow.map((piece, index) => (
          piece.shape === "Shape 1" ? (
            <PuzzleShape1
              key={index}
              color={piece.color}
              initials={piece.initials}
            />
          ) : (
            <PuzzleShape2
              key={index}
              color={piece.color}
              initials={piece.initials}
            />
          )
        ))}
      </div>
    </div>
  );
}