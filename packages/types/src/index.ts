export enum Mood {
  Chill = "Chill",
  Hyped = "Hyped",
  Angry = "Angry",
  Moody = "Moody",
  Confident = "Confident",
}

export interface MoodifyRequest {
  message: string;
  mood: Mood;
}

export interface MoodifyResponse {
  reply: string;
  error?: string;
}

export type MoodsResponse = Record<Mood, string>;
