export type Puzzle = {
  shape: string;
  color: string;
  initials: string;
};

export type Step = "intro" | "builder" | "placement";

export type PlacedPuzzle = Puzzle & {
  id: string;
  row: number;
  col: number;
};