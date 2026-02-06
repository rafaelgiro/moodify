import type { FastifyInstance } from "fastify";
import { registerMoodsRoutes } from "./moods";
import { registerMoodifyRoutes } from "./moodify";
import { registerHealthRoutes } from "./health";

export function registerRoutes(fastify: FastifyInstance) {
  registerMoodsRoutes(fastify);
  registerMoodifyRoutes(fastify);
  registerHealthRoutes(fastify);
}
