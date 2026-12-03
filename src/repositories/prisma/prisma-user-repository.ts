import type { User } from "@/generated/prisma/client.js";
import type { UserCreateInput } from "@/generated/prisma/models.js";
import type { UserRepository } from "../user-repository.js";
import { prisma } from "@/lib/prisma.js";

export class PrismaUserRepository implements UserRepository {
  getAllUsers(): Promise<User[]> {
    const users = prisma.user.findMany();
    return users;
  }
  create(data: UserCreateInput): Promise<User> {
    const user = prisma.user.create({
      data,
    });

    return user;
  }

  findByEmail(email: string): Promise<User | null> {
    const user = prisma.user.findUnique({
      where: {
        email,
      },
    });

    return user;
  }
  findById(id: string): Promise<User | null> {
    const user = prisma.user.findUnique({
      where: {
        id,
      },
    });

    return user;
  }
}
