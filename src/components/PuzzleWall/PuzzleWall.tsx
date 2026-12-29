import { useState, useEffect } from "react";

import { PuzzleShape1 } from "../Hero/PuzzleShape1";
import { PuzzleShape2 } from "../Hero/PuzzleShape2";
import { fetchPuzzles, submitPuzzle } from "../../api/puzzles";
import type { Puzzle, SavedPuzzle } from "../Hero/types";

import "./PuzzleWall.css";

type PuzzleWallProps = {
  puzzle: Puzzle;
  submissionId: string;
};

type PuzzleWallContentProps = {
  initialPieces: SavedPuzzle[];
  savedPuzzle: SavedPuzzle;
};

function PuzzleWallContent({
  initialPieces,
  savedPuzzle,
}: PuzzleWallContentProps) {
  const rowSize = 2;

  const [pieces, setPieces] = useState<SavedPuzzle[]>(initialPieces);

  const [pendingPiece, setPendingPiece] = useState<SavedPuzzle | null>(
    savedPuzzle,
  );

  const [hasPlacedPuzzle, setHasPlacedPuzzle] = useState(false);

  function completePlacement() {
    if (pendingPiece === null) return;

    setPieces((prev) => [...prev, pendingPiece]);

    setPendingPiece(null);

    setHasPlacedPuzzle(true);
  }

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
                      {pendingPiece.shape === "Shape 1" ? (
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

      {hasPlacedPuzzle && (
        <>
          <p>Your puzzle has been placed!</p>
          <p>You are puzzle piece: {savedPuzzle.piece_number}</p>
        </>
      )}
    </>
  );
}

export function PuzzleWall({ puzzle, submissionId }: PuzzleWallProps) {
  const [pieces, setPieces] = useState<SavedPuzzle[]>([]);
  const [savedPuzzle, setSavedPuzzle] = useState<SavedPuzzle | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [retryCount, setRetryCount] = useState(0);

  useEffect(() => {
    let ignore = false;

    async function loadPuzzles() {
      setIsLoading(true);
      setError(null);

      try {
        const saved = await submitPuzzle(puzzle, submissionId);

        const data = await fetchPuzzles();

        if (!ignore) {
          setPieces(data.filter((piece) => piece.id !== saved.id));
          setSavedPuzzle(saved);
        }
      } catch {
        if (!ignore) {
          setError(
            "Unable to complete puzzle placement. Your puzzle may already be saved.",
          );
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
  }, [puzzle, submissionId, retryCount]);

  if (isLoading) {
    return <p>Loading puzzle pieces...</p>;
  }

  if (error) {
    return (
      <>
        <p>{error}</p>
        <button onClick={() => setRetryCount((prev) => prev + 1)}>
          Try again
        </button>
      </>
    );
  }

  if (savedPuzzle === null) {
    return <p>Unable to retrieve your puzzle.</p>;
  }

  return <PuzzleWallContent initialPieces={pieces} savedPuzzle={savedPuzzle} />;
}
