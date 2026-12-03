import type { Puzzle } from "./types";

import "./PuzzlePlacement.css";

import { PuzzleShape1 } from "./PuzzleShape1";
import { PuzzleShape2 } from "./PuzzleShape2";
import { PuzzleWall } from "../PuzzleWall/PuzzleWall"

type PuzzlePlacementProps = {
  puzzle: Puzzle;
};

export function PuzzlePlacement({ puzzle }: PuzzlePlacementProps) {

  return (
    <section>
      <p>Your puzzle is being placed...</p>

      <p>Shape: {puzzle.shape}</p>
      <p>Color: {puzzle.color}</p>
      <p>Initials: {puzzle.initials}</p>

      <PuzzleWall puzzle={puzzle}/>

      <div className="puzzle-piece">
        {puzzle.shape === "Shape 1" ? (
          <PuzzleShape1 
            color={puzzle.color}
            initials={puzzle.initials} 
          />
        ) : (
           <PuzzleShape2 
            color={puzzle.color}
            initials={puzzle.initials}
           />
        )}
      </div>

    </section>
  );
}