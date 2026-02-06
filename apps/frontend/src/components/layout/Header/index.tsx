import { cn } from "@demo/ui";
import { useMood } from "../../../store/store";
import { getMoodColor } from "../../../utils/moodColors";

export function Header() {
  const { mood } = useMood();

  return (
    <header className="flex justify-center fixed top-0 w-full bg-background py-4">
      <h1
        className={cn(
          "font-black text-2xl transition-colors",
          getMoodColor(mood),
        )}
      >
        MOODIFY
      </h1>
    </header>
  );
}
