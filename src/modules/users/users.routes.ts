import type { FastifyInstance } from "fastify";
import { createUser, getAllUsers } from "./user.controller.js";

export async function usersRoutes(app: FastifyInstance) {
  app.post("/users", createUser);

  app.get("/users", getAllUsers);
}
