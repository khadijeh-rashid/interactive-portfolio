type PuzzlePlacementProps = {
  shape: string;
  color: string;
  initials: string;
};

export function PuzzlePlacement({ shape, color, initials }: PuzzlePlacementProps) {
  return (
    <section>
      <p>Your puzzle is being placed...</p>

      <p>Shape: {shape}</p>
      <p>Color: {color}</p>
      <p>Initials: {initials}</p>
    </section>
  );
}