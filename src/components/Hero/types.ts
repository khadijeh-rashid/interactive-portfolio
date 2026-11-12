export type Puzzle = {
  shape: string;
  color: string;
  initials: string;
};

export type Step = "intro" | "builder" | "placement";