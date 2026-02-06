import { cn } from "@demo/ui";
import { useMood } from "../../../../store/store";
import { getMoodColor } from "../../../../utils/moodColors";

export function Mood() {
  const { mood } = useMood();

  console.log("Mood render");

  return <strong className={cn(getMoodColor(mood))}>mood</strong>;
}
