import type { Puzzle } from "./types";
import "./PuzzlePlacement.css";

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

      <svg
        className="puzzle-piece"
        width="120" height="120" viewBox="0 0 120 120"
      >
        <rect
          width="120"
          height="120"
          fill={puzzle.color}
        />

        <text
            x="60" y="60"
            textAnchor="middle"
            dominantBaseline="middle"
          >
            {puzzle.initials}
          </text>
      </svg>
      
    </section>
  );
}