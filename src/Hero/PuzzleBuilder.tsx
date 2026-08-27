export function PuzzleBuilder() {
  return(
    <>
      <h3>Choose a shape:</h3>s
      <h3>Choose a color:</h3>

      <form>
        <label htmlFor="initials">Enter Initials:</label>
        <input id="initials" type="text" />

        <button type="submit">Submit</button>
      </form>
    </>
  );
}