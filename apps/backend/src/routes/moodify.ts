import type { FastifyInstance } from "fastify";
import type { MoodifyRequest, MoodifyResponse } from "@demo/types";
import { createCompletion } from "../services/openai";

export function registerMoodifyRoutes(fastify: FastifyInstance) {
  fastify.post<{ Body: MoodifyRequest; Reply: MoodifyResponse }>(
    "/moodify",
    async (request, reply) => {
      const { message, mood } = request.body as MoodifyRequest;

      if (!message || typeof message !== "string") {
        return reply.status(400).send({
          reply: "",
          error: "Missing or invalid 'message' in request body",
        });
      }

      try {
        const content = await createCompletion({ message, mood });
        return { reply: content };
      } catch (err) {
        request.log.error(err);
        return reply.status(502).send({
          reply: "",
          error: "OpenAI request failed",
        });
      }
    },
  );
}
