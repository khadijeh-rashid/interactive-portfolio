import { useState } from "react";
import { PuzzleBuilder } from "./PuzzleBuilder"
import { PuzzlePlacement } from "./PuzzlePlacement";

export function Hero() {
  const [step, setStep] = useState("intro");

  const [shape, setShape] = useState("");
  const [color, setColor] = useState("");
  const [initials, setInitials] = useState("");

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
          shape={shape}
          color={color}
          initials={initials}
          setStep={setStep}
          setShape={setShape} 
          setColor={setColor}
          setInitials={setInitials}
        />
      )}

      {step === "placement" && <PuzzlePlacement shape={shape} color={color} initials={initials} />}
    </section>
  );
}