import { useSyncExternalStore } from "react";
import type { Mood } from "@demo/types";

type State = {
  mood: Mood | null;
};

type Listener = (state: State) => void;

function createStore(initialState: State) {
  let currentState: State = initialState;
  const listeners = new Set<Listener>();

  return {
    getState: (): State => currentState,
    setState: (newState: State): void => {
      currentState = newState;
      listeners.forEach((listener) => listener(currentState));
    },
    subscribe: (listener: Listener): (() => void) => {
      listeners.add(listener);
      return () => listeners.delete(listener);
    },
  };
}

export const moodStore = createStore({
  mood: null,
});

export const useMood = (selector = (state: State) => state) =>
  useSyncExternalStore(moodStore.subscribe, () =>
    selector(moodStore.getState()),
  );
