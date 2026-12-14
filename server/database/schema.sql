CREATE TABLE puzzle_pieces (
  id UUID PRIMARY KEY,
  shape VARCHAR NOT NULL CHECK (shape IN ('Shape 1', 'Shape 2')),
  color VARCHAR NOT NULL CHECK (color IN ('Pink', 'Purple', 'Blue', 'Orange', 'Green')),
  initials VARCHAR(2) NOT NULL CHECK (initials ~ '^[A-Z]{2}$'),
  row INTEGER NOT NULL CHECK (row >= 0),
  col INTEGER NOT NULL CHECK (col >= 0),
  piece_number INTEGER GENERATED ALWAYS AS IDENTITY UNIQUE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  UNIQUE (row, col)
);