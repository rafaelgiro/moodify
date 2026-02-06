import { Mood } from "./mood";

export function Intro() {
  console.log("Intro render");

  return (
    <h2 className="text-center text-2xl text-foreground">
      Hi! Select a <Mood /> and let's moodify it.
    </h2>
  );
}
