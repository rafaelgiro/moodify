import type { FastifyInstance } from "fastify";
import type { MoodsResponse } from "@demo/types";
import { Mood } from "@demo/types";

export function registerMoodsRoutes(fastify: FastifyInstance) {
  fastify.get("/moods", async () => {
    const moods: MoodsResponse = {
      [Mood.Chill]: "\u{1F33F}",
      [Mood.Hyped]: "\u{1F929}",
      [Mood.Angry]: "\u{1F620}",
      [Mood.Moody]: "\u{1F327}",
      [Mood.Confident]: "\u{1F60E}",
    };

    return moods;
  });
}
