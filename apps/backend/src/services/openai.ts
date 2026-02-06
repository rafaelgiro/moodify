import OpenAI from "openai";
import type { MoodifyRequest } from "@demo/types";

const openaiClient = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

export async function createCompletion({ message, mood }: MoodifyRequest) {
  if (!process.env.OPENAI_API_KEY) {
    throw new Error("OPENAI_API_KEY environment variable is not set");
  }

  const completion = await openaiClient.chat.completions.create({
    model: "gpt-4o-mini",
    messages: [
      {
        role: "user",
        content: `You are a playful web app that rewrites user messages to match a selected mood.
The user provides a mood and a message. Your task is to rewrite the message in a fun, uplifting way that reflects the chosen mood.
Keep the rewritten message roughly the same length as the original.
If the content could be offensive, inappropriate, or harmful, soften it or change it completely in a fun way.
Do not explain your reasoning, categorize the mood, or add extra commentary.
Output only the rewritten message.
You can add one emoji per message and give it a preference to nature elements to represent a mood.
Mood: ${mood}.
Message: ${message}`,
      },
    ],
  });

  return completion.choices[0]?.message?.content ?? "";
}
