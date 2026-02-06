import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from "@demo/ui";
import { Mood } from "@demo/types";
import { moodStore, useMood } from "../../../../store/store";
import { useMoods } from "../../api/useMoods";

export function MoodSelector() {
  const { mood } = useMood();
  const { data: moods, isError, isLoading } = useMoods();

  if (isLoading) return <p>loading...</p>;
  if (isError) return <p>Something went wrong!</p>;

  if (moods)
    return (
      <Select
        onValueChange={(newMood: Mood) => {
          moodStore.setState({ mood: newMood });
        }}
        value={mood ?? ""}
      >
        <SelectTrigger>
          <SelectValue placeholder="Select a mood" />
        </SelectTrigger>
        <SelectContent>
          <SelectGroup>
            <SelectLabel>Moods</SelectLabel>
            {Object.entries(moods).map((m) => (
              <SelectItem value={m[0]}>
                {m[0]} {m[1]}
              </SelectItem>
            ))}
          </SelectGroup>
        </SelectContent>
      </Select>
    );

  console.error("Unexpected state");
  return null;
}
