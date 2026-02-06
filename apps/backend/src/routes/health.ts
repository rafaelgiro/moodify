import type { FastifyInstance } from "fastify";

export function registerHealthRoutes(fastify: FastifyInstance) {
  fastify.get("/health", async () => ({ ok: true }));
}
