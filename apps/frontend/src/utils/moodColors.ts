import { Mood } from "@demo/types";

const moodColors: Record<Mood, string> = {
  [Mood.Chill]: "text-emerald-400",
  [Mood.Hyped]: "text-pink-500",
  [Mood.Angry]: "text-red-600",
  [Mood.Moody]: "text-sky-500",
  [Mood.Confident]: "text-amber-400",
};

export function getMoodColor(mood: Mood | null | undefined) {
  if (!mood) return undefined;
  return moodColors[mood];
}

