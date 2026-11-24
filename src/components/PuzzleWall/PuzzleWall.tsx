import { PuzzleShape1 } from "../Hero/PuzzleShape1";
import { PuzzleShape2 } from "../Hero/PuzzleShape2";

import "./PuzzleWall.css"

export function PuzzleWall() {
  return (
    <div className="puzzle-wall">
      <div className="puzzle-row">
        <PuzzleShape1 color="pink" initials="AB" />
        <PuzzleShape2 color="purple" initials="CD" />
      </div>

      <div className="puzzle-row">
        <PuzzleShape2 color="blue" initials="EF" />
        <PuzzleShape1 color="orange" initials="GH" />
      </div>
    </div>
  );
}