import "dotenv/config";
import Fastify from "fastify";
import cors from "@fastify/cors";
import { registerRoutes } from "./routes";

const fastify = Fastify({ logger: true });

fastify.register(cors, { origin: "http://localhost:5173" });

registerRoutes(fastify);

const port = Number(process.env.PORT) || 3000;

fastify.listen({ port, host: "0.0.0.0" }, (err) => {
  if (err) {
    fastify.log.error(err);
    process.exit(1);
  }
});
