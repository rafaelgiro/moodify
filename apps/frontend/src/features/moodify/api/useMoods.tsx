import type { MoodsResponse } from "@demo/types";
import { useQuery } from "../../../hooks/useQuery";

export function useMoods() {
  return useQuery<MoodsResponse>(() =>
    fetch(`${import.meta.env.VITE_BE_URL}/moods`, {}).then((r) => r.json()),
  );
}
