import { PuzzleShape1 } from '../Hero/PuzzleShape1';
import { PuzzleShape2 } from '../Hero/PuzzleShape2';
import type { SavedPuzzle } from '../Hero/types';

import './PuzzleWall.css';

type PuzzleGridProps = {
  pieces: SavedPuzzle[];
  pendingPiece?: SavedPuzzle | null;
  onPlacementComplete?: () => void;
};

export function PuzzleGrid({
  pieces,
  pendingPiece = null,
  onPlacementComplete,
}: PuzzleGridProps) {
  const rowSize = 2;

  const maxPlacedRow = Math.max(-1, ...pieces.map((piece) => piece.row));

  const rows: (SavedPuzzle | null)[][] = [];

  const maxRow = pendingPiece
    ? Math.max(maxPlacedRow, pendingPiece.row)
    : maxPlacedRow;

  for (let row = 0; row <= maxRow; row++) {
    const currentRow: (SavedPuzzle | null)[] = [];

    for (let col = 0; col < rowSize; col++) {
      const piece = pieces.find(
        (piece) => piece.row === row && piece.col === col,
      );

      currentRow.push(piece ?? null);
    }

    rows.push(currentRow);
  }

  return (
    <div className="puzzle-wall">
      {rows.map((row, rowIndex) => (
        <div className="puzzle-row" key={rowIndex}>
          {row.map((piece, colIndex) => {
            if (piece === null) {
              const isPendingPosition =
                pendingPiece !== null &&
                pendingPiece.row === rowIndex &&
                pendingPiece.col === colIndex;

              if (isPendingPosition) {
                return (
                  <div
                    className="puzzle-piece"
                    key={pendingPiece.id}
                    onAnimationEnd={onPlacementComplete}
                  >
                    {pendingPiece.shape === 'Shape 1' ? (
                      <PuzzleShape1
                        color={pendingPiece.color}
                        initials={pendingPiece.initials}
                      />
                    ) : (
                      <PuzzleShape2
                        color={pendingPiece.color}
                        initials={pendingPiece.initials}
                      />
                    )}
                  </div>
                );
              }

              return (
                <div className="puzzle-placeholder" key={`empty-${colIndex}`} />
              );
            }

            return piece.shape === 'Shape 1' ? (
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
  );
}
