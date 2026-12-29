import type { SavedPuzzle, Puzzle } from "../components/Hero/types";

export async function fetchPuzzles(): Promise<SavedPuzzle[]> {
    const response = await fetch("/api/puzzles");

    if (!response.ok) {
        throw new Error("Failed to retrieve puzzle pieces");
    }

    const data = await response.json();
    return data;
}

export async function submitPuzzle(
    puzzle: Puzzle,
    submissionId: string,
): Promise<SavedPuzzle> {
    const response = await fetch("/api/puzzles", {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
        },
        body: JSON.stringify({
            ...puzzle,
            id: submissionId,
        }),
    });
    if (!response.ok) {
        throw new Error("Failed to submit puzzle");
    }

    const data = await response.json();
    return data;
}
