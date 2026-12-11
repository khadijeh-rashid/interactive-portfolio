import { useState } from "react";
import { PuzzleBuilder } from "./PuzzleBuilder"
import { PuzzlePlacement } from "./PuzzlePlacement";

import type { Step, Puzzle } from "./types";

export function Hero() {
  const [step, setStep] = useState<Step>("intro");

  const [puzzle, setPuzzle] = useState<Puzzle>({
    shape: "",
    color: "",
    initials: ""
  });

  const [submissionId, setSubmissionId] = useState<string | null>(null);

  return(
    <section>
      {step === "intro" && (
        <>
          <h1>Hi, it's Khadijeh </h1>
          <h2>Software Engineer & Designer</h2>

          <button onClick={() => setStep("builder")}>
            Build your puzzle
          </button>
        </>
      )}

      {step === "builder" && (
        <PuzzleBuilder 
          puzzle={puzzle}
          setPuzzle={setPuzzle}
          setStep={setStep}
          setSubmissionId={setSubmissionId}
        />
      )}

      {step === "placement" && submissionId !== null && (
        <PuzzlePlacement 
          puzzle={puzzle} 
          submissionId={submissionId}
        />
      )}
        
    </section>
  );
}