import type { Puzzle, Step } from "./types";

type PuzzleBuilderProps = {
  puzzle: Puzzle;
  setStep: (step: Step) => void;
  setPuzzle: (puzzle: Puzzle) => void;
};

export function PuzzleBuilder({
   puzzle, 
   setStep, 
   setPuzzle }: PuzzleBuilderProps) {

  const shapes = ["Shape 1", "Shape 2"];
  const colors = ["Pink", "Purple", "Blue", "Orange", "Green"];
  
  function handleSubmit(event: React.SubmitEvent) {
    event.preventDefault();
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
          onChange = {(event) => 
            setPuzzle({...puzzle, initials: event.target.value})
          }
          id="initials" 
          type="text" 
          value={puzzle.initials}
        />

        <p>
          Initials: {puzzle.initials}
        </p>

        <button
          disabled={puzzle.shape === "" || puzzle.color === "" || puzzle.initials === ""}
          type="submit">
          Submit
        </button>
      </form>
    </>
  );
}