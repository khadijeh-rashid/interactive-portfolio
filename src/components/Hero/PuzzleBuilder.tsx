import type { Puzzle, Step } from "./types";

type PuzzleBuilderProps = {
  puzzle: Puzzle;
  setStep: (step: Step) => void;
  setPuzzle: (puzzle: Puzzle) => void;
  setSubmissionId: (id: string) => void;
};

export function PuzzleBuilder({
    puzzle, 
    setStep, 
    setPuzzle,
    setSubmissionId, 
}: PuzzleBuilderProps) {

  const shapes = ["Shape 1", "Shape 2"];
  const colors = ["Pink", "Purple", "Blue", "Orange", "Green"];

  const initialsPattern = /^[a-zA-Z]{2}$/;
  const initialsRestriction = /^[a-zA-Z]*$/;
  
  function handleSubmit(event: React.SubmitEvent) {
    event.preventDefault();
    const id = crypto.randomUUID();
    setSubmissionId(id);
    setStep("placement");
  }

  return(
    <>
      <h3>Choose a shape:</h3>
      {shapes.map((shape) => (
        <button
          key={shape}
          className={puzzle.shape === shape ? "selected" : ""}
          onClick={() =>
            setPuzzle({...puzzle, shape})
          }
        >
          {shape}
        </button>
      ))}
      <p>Selected shape: {puzzle.shape}</p>


      <h3>Choose a color:</h3>
      {colors.map((color) => (
      <button
        key={color}
        className={puzzle.color === color ? "selected" : ""} 
        onClick={() =>
          setPuzzle({...puzzle, color})
        }
      >
       {color}
      </button>
      ))}
      <p>Selected color: {puzzle.color}</p>

      <form onSubmit={handleSubmit}>
        <label htmlFor="initials">Enter Initials:</label>
        <input
          maxLength={2} 
          onChange = {(event) => {
            const value = event.target.value.toUpperCase();

            if(initialsRestriction.test(value)) {
            setPuzzle({...puzzle, initials: value})
          }
        }}
          id="initials" 
          type="text" 
          value={puzzle.initials}
        />

        <p>
          Initials: {puzzle.initials}
        </p>

        <p>Enter exactly two letters (A–Z).</p>

        <button
          disabled={puzzle.shape === "" || 
          puzzle.color === "" || 
          !initialsPattern.test(puzzle.initials.trim())
        }
          type="submit">
          Submit
        </button>
      </form>
    </>
  );
}