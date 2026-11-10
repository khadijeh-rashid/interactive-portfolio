type Puzzle = {
  shape: string;
  color: string;
  initials: string;
};

type PuzzleBuilderProps = {
  puzzle: Puzzle;
  setStep: (step: string) => void;
  setPuzzle: (puzzle: Puzzle) => void;
};

export function PuzzleBuilder({
   puzzle, 
   setStep, 
   setPuzzle }: PuzzleBuilderProps) {
  
  function handleSubmit(event: React.SubmitEvent) {
    event.preventDefault();
    setStep("placement");
  }

  return(
    <>
      <h3>Choose a shape:</h3>
      <button 
        className={puzzle.shape === "Shape 1" ? "selected" : ""}
        onClick={() => 
          setPuzzle({...puzzle, shape: "Shape 1"})
        }
      >
        Shape 1
      </button>

      <button 
        className={puzzle.shape === "Shape 2" ? "selected" : ""}
        onClick={() => 
          setPuzzle({...puzzle, shape: "Shape 2"})
        }
      >
        Shape 2
      </button>

      <p>Selected shape: {puzzle.shape}</p>

      <h3>Choose a color:</h3>
      <button
        className={puzzle.color === "Pink" ? "selected" : ""} 
        onClick={() =>
          setPuzzle({...puzzle, color: "Pink"})
        }
      >
        Pink
      </button>
      <button
        className={puzzle.color === "Purple" ? "selected" : ""} 
        onClick={() => 
          setPuzzle({...puzzle, color: "Purple"})
        }
      >
        Purple
      </button>
      <button 
        className={puzzle.color === "Blue" ? "selected" : ""}
        onClick={() => 
          setPuzzle({...puzzle, color: "Blue"})
        }
      >
        Blue
      </button>
      <button
        className={puzzle.color === "Orange" ? "selected" : ""} 
        onClick={() => 
          setPuzzle({...puzzle, color: "Orange"})
        }
      >
        Orange
      </button>
      <button
        className={puzzle.color === "Green" ? "selected" : ""} 
        onClick={() => 
          setPuzzle({...puzzle, color: "Green"})
        }
      >
        Green
      </button>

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