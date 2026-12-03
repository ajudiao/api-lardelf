import fastify from "fastify";
import { usersRoutes } from "./modules/users/users.routes.js";
import fastifyJwt from "@fastify/jwt";
import env from "./settings/env.js";

export const app = fastify();

app.get("/", async (request, reply) => {
  return { message: "Hello, World!" };
});

app.register(fastifyJwt, {
  secret: env.JWT_SECRET,
});

app.register(usersRoutes);
