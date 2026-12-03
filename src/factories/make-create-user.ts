import { UserService } from "@/modules/users/users.service.js";
import { PrismaUserRepository } from "@/repositories/prisma/prisma-user-repository.js";

export function makeCreateUser() {
  const userRepository = new PrismaUserRepository();
  const userService = new UserService(userRepository);

  return userService;
}
