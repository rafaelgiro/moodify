import type { MoodifyRequest, MoodifyResponse } from "@demo/types";
import { useMutation } from "../../../hooks/useMutation";

export function useMoodify() {
  return useMutation<MoodifyResponse, MoodifyRequest>(
    (body) =>
      fetch(`${import.meta.env.VITE_BE_URL}/moodify`, {
        method: "POST",
        body: JSON.stringify(body),
        headers: {
          "Content-Type": "application/json",
        },
      }).then((r) => r.json()),
    { onError: console.error },
  );
}
