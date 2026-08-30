type PuzzleBuilderProps = {
  shape: string;
  color: string;
  initials: string;
  setStep: (step: string) => void;
  setShape: (shape: string) => void;
  setColor: (color: string) => void;
  setInitials: (initials: string) => void;

};

export function PuzzleBuilder({ shape, color, initials, setStep, setShape, setColor, setInitials }: PuzzleBuilderProps) {
  
  function handleSubmit(event: React.SubmitEvent) {
    event.preventDefault();
    setStep("placement");
  }

  return(
    <>
      <h3>Choose a shape:</h3>
      <button 
        className={shape === "Shape 1" ? "selected" : ""}
        onClick={() => setShape("Shape 1")}
      >
        Shape 1
      </button>
      <button 
        className={shape === "Shape 2" ? "selected" : ""}
        onClick={() => setShape("Shape 2")}>
        Shape 2
      </button>

      <p>Selected shape: {shape}</p>

      <h3>Choose a color:</h3>
      <button
        className={color === "Pink" ? "selected" : ""} 
        onClick={() => setColor("Pink")}
      >
        Pink
      </button>
      <button
        className={color === "Purple" ? "selected" : ""} 
        onClick={() => setColor("Purple")}
      >
        Purple
      </button>
      <button 
        className={color === "Blue" ? "selected" : ""}
        onClick={() => setColor("Blue")}
      >
        Blue
      </button>
      <button
        className={color === "Orange" ? "selected" : ""} 
        onClick={() => setColor("Orange")}
      >
        Orange
      </button>
      <button
        className={color === "Green" ? "selected" : ""} 
        onClick={() => setColor("Green")}
      >
        Green
      </button>

      <p>Selected color: {color}</p>

      <form onSubmit={handleSubmit}>
        <label htmlFor="initials">Enter Initials:</label>
        <input
          maxLength={2} 
          onChange = {(event) => setInitials(event.target.value)}
          id="initials" 
          type="text" 
          value={initials}
        />

        <p>
          Initials: {initials}
        </p>

        <button
          disabled={shape === "" || color === "" || initials === ""}
          type="submit">
          Submit
        </button>
      </form>
    </>
  );
}