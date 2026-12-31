import { useState, useEffect } from 'react';
import { fetchPuzzles, submitPuzzle } from '../../api/puzzles';
import type { Puzzle, SavedPuzzle } from '../Hero/types';
import { PuzzleGrid } from './PuzzleGrid';
import { Link } from 'react-router-dom';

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

  return (
    <>
      {!hasPlacedPuzzle && <p>Your puzzle is being placed...</p>}

      <PuzzleGrid
        pieces={pieces}
        pendingPiece={pendingPiece}
        onPlacementComplete={completePlacement}
      />

      {hasPlacedPuzzle && (
        <>
          <p>Your puzzle has been placed!</p>
          <p>You are puzzle piece: {savedPuzzle.piece_number}</p>

          <Link to="/puzzle-wall">View the full puzzle wall</Link>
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
            'Unable to complete puzzle placement. Your puzzle may already be saved.',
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
