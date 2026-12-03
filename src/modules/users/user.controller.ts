import type { FastifyReply, FastifyRequest } from "fastify";
import { createUserSchema } from "./user.schema.js";
import { makeCreateUser } from "@/factories/make-create-user.js";
import { UserAlreadyExistsError } from "@/errors/user-already-exists-error.js";

export async function createUser(request: FastifyRequest, reply: FastifyReply) {
  const bodyValidation = createUserSchema.safeParse(request.body);

  if (!bodyValidation.success) {
    return reply.status(400).send({
      error: "Invalid request body",
      details: bodyValidation.error.issues,
    });
  }

  const { name, email, password, role } = bodyValidation.data;

  try {
    const userService = makeCreateUser();
    const user = await userService.createUser({
      name,
      email,
      password,
      role,
    });

    return reply.status(201).send({ message: "User created successfully" });
  } catch (error) {
    if (error instanceof UserAlreadyExistsError) {
      return reply.status(409).send({ error: "User already exists" });
    }

    throw Error("Internal server error");
  }
}

export async function getAllUsers(
  request: FastifyRequest,
  reply: FastifyReply,
) {
  try {
    const userService = makeCreateUser();
    const users = await userService.getAllUsers();

    return reply.status(200).send(users);
  } catch (error) {
    throw Error("Internal server error");
  }
}
