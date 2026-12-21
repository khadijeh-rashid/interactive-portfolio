import { useState, useEffect } from 'react';

import { PuzzleShape1 } from '../Hero/PuzzleShape1';
import { PuzzleShape2 } from '../Hero/PuzzleShape2';
import { fetchPuzzles } from '../../api/puzzles';
import type { PlacedPuzzle, Puzzle } from '../Hero/types';

import './PuzzleWall.css';

type PuzzleWallProps = {
  puzzle: Puzzle;
  submissionId: string;
};

type PuzzleWallContentProps = PuzzleWallProps & {
  initialPieces: PlacedPuzzle[];
};

function getRequiredShape(row: number, col: number) {
  const sum = row + col;
  return sum % 2 === 0 ? 'Shape 1' : 'Shape 2';
}

function isOccupied(row: number, col: number, pieces: PlacedPuzzle[]) {
  return pieces.some((piece) => piece.row === row && piece.col === col);
}

function findAvailablePosition(
  shape: string,
  pieces: PlacedPuzzle[],
  rowSize: number,
) {
  for (let row = 0; row <= pieces.length; row++) {
    for (let col = 0; col < rowSize; col++) {
      if (
        !isOccupied(row, col, pieces) &&
        shape === getRequiredShape(row, col)
      ) {
        return { row, col };
      }
    }
  }
  return null;
}

function createPiece(
  puzzle: Puzzle,
  pieces: PlacedPuzzle[],
  rowSize: number,
  id: string,
) {
  const position = findAvailablePosition(puzzle.shape, pieces, rowSize);

  if (position === null) {
    return null;
  }

  const newPiece: PlacedPuzzle = {
    shape: puzzle.shape,
    color: puzzle.color,
    initials: puzzle.initials,
    id,
    row: position.row,
    col: position.col,
  };

  return newPiece;
}

function PuzzleWallContent({
  puzzle,
  submissionId,
  initialPieces,
}: PuzzleWallContentProps) {
  const rowSize = 2;

  const [pieces, setPieces] = useState<PlacedPuzzle[]>(initialPieces);

  const [pendingPiece, setPendingPiece] = useState<PlacedPuzzle | null>(() =>
    createPiece(puzzle, pieces, rowSize, submissionId),
  );

  const [hasPlacedPuzzle, setHasPlacedPuzzle] = useState(false);

  function completePlacement() {
    if (pendingPiece === null) return;

    setPieces((prev) => [...prev, pendingPiece]);

    setPendingPiece(null);

    setHasPlacedPuzzle(true);
  }

  const maxPlacedRow = Math.max(...pieces.map((piece) => piece.row));

  const rows: (PlacedPuzzle | null)[][] = [];

  const maxRow = pendingPiece
    ? Math.max(maxPlacedRow, pendingPiece.row)
    : maxPlacedRow;

  for (let row = 0; row <= maxRow; row++) {
    const currentRow: (PlacedPuzzle | null)[] = [];

    for (let col = 0; col < rowSize; col++) {
      const piece = pieces.find(
        (piece) => piece.row === row && piece.col === col,
      );
      currentRow.push(piece ?? null);
    }

    rows.push(currentRow);
  }

  return (
    <>
      {!hasPlacedPuzzle && <p>Your puzzle is being placed...</p>}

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
                      onAnimationEnd={completePlacement}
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
                  <div
                    className="puzzle-placeholder"
                    key={`empty-${colIndex}`}
                  />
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

      {hasPlacedPuzzle && (
        <>
          <p>Your puzzle has been placed!</p>
          <p>You are puzzle piece: {pieces.length}</p>
        </>
      )}
    </>
  );
}

export function PuzzleWall({ puzzle, submissionId }: PuzzleWallProps) {
  const [pieces, setPieces] = useState<PlacedPuzzle[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let ignore = false;

    async function loadPuzzles() {
      try {
        const data = await fetchPuzzles();

        if (!ignore) {
          setPieces(data);
        }
      } catch {
        if (!ignore) {
          setError('Failed to load puzzle pieces');
        }
      } finally {
        if (!ignore) {
          setIsLoading(false);
        }
      }
    }

    loadPuzzles();

    return () => {
      ignore = true;
    };
  }, []);

  if (isLoading) {
    return <p>Loading puzzle pieces...</p>;
  }

  if (error) {
    return <p>{error}</p>;
  }
  return (
    <PuzzleWallContent
      puzzle={puzzle}
      submissionId={submissionId}
      initialPieces={pieces}
    />
  );
}
