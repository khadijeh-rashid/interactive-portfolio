import type { PlacedPuzzle } from "../components/Hero/types";

export async function fetchPuzzles(): Promise<PlacedPuzzle[]> {
    const response = await fetch("/api/puzzles");

    if (!response.ok) {
        throw new Error("Failed to retrieve puzzle pieces");
    }

    const data = await response.json();
    return data;
}
