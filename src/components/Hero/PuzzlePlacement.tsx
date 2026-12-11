import type { Puzzle } from "./types";

import "./PuzzlePlacement.css";
import { PuzzleWall } from "../PuzzleWall/PuzzleWall"

type PuzzlePlacementProps = {
  puzzle: Puzzle;
  submissionId: string;
};

export function PuzzlePlacement({ 
  puzzle,
  submissionId
}: PuzzlePlacementProps) {

  return (
    <section>
      <p>Shape: {puzzle.shape}</p>
      <p>Color: {puzzle.color}</p>
      <p>Initials: {puzzle.initials}</p>

      <PuzzleWall 
        puzzle={puzzle}
        submissionId={submissionId}
      />

    </section>
  );
}