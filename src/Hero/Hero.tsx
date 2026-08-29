import { useState } from "react";
import { PuzzleBuilder } from "./PuzzleBuilder"
import { PuzzlePlacement } from "./PuzzlePlacement";

export function Hero() {
  const [step, setStep] = useState("intro");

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
        <PuzzleBuilder setStep={setStep} />
      )}

      {step === "placement" && <PuzzlePlacement />}
    </section>
  );
}