type PuzzlePosition = {
  row: number;
  col: number;
};

function getRequiredShape(row: number, col: number) {
  return (row + col) % 2 === 0
      ? 'Shape 1'
      : 'Shape 2';
}

function isOccupied(row: number, col: number, pieces: PuzzlePosition[]) {
    return pieces.some((piece) =>
      piece.row === row && piece.col === col
    );
}

export function findAvailablePosition(shape: string, pieces: PuzzlePosition[], rowSize: number) {
  for(let r = 0; r <= pieces.length; r++) {
    for(let c = 0; c < rowSize; c++) {
        if(!isOccupied(r, c, pieces) && (getRequiredShape(r, c) === shape)) {
          return { row: r, col: c };
        }
    }
  }
  return null;
}
