import type { Puzzle } from "./types";

import "./PuzzlePlacement.css";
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

    </section>
  );
}