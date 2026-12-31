import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { PuzzleGrid } from '../components/PuzzleWall/PuzzleGrid';
import { fetchPuzzles } from '../api/puzzles';
import type { SavedPuzzle } from '../components/Hero/types';

export function PuzzleWallPage() {
  const [pieces, setPieces] = useState<SavedPuzzle[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [retryCount, setRetryCount] = useState(0);

  useEffect(() => {
    let ignore = false;

    async function loadPuzzles() {
      setIsLoading(true);
      setError(null);

      try {
        const data = await fetchPuzzles();

        if (!ignore) {
          setPieces(data);
        }
      } catch {
        if (!ignore) {
          setError('Unable to retrieve puzzle pieces.');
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
  }, [retryCount]);

  return (
    <main>
      <h1>The Puzzle Wall</h1>

      <Link to="/">Back to portfolio</Link>

      {isLoading ? (
        <p>Loading puzzle pieces...</p>
      ) : error ? (
        <>
          <p>{error}</p>
          <button onClick={() => setRetryCount((prev) => prev + 1)}>
            Try again
          </button>
        </>
      ) : pieces.length === 0 ? (
        <p>No puzzle pieces have been added yet.</p>
      ) : (
        <PuzzleGrid pieces={pieces} />
      )}
    </main>
  );
}
