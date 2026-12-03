import { UserAlreadyExistsError } from "@/errors/user-already-exists-error.js";
import type { User } from "@/generated/prisma/client.js";
import type { UserRepository } from "@/repositories/user-repository.js";
import { hash } from "bcryptjs";

interface CreateUserData {
  name: string;
  email: string;
  password: string;
  role: "ADMIN" | "AGENT";
}

export class UserService {
  constructor(private userRepository: UserRepository) {}

  async createUser({
    name,
    email,
    password,
    role,
  }: CreateUserData): Promise<User> {
    const userWithSameEmail = await this.userRepository.findByEmail(email);

    if (userWithSameEmail) {
      throw new UserAlreadyExistsError();
    }

    const password_hash = await hash(password, 6);

    const user = await this.userRepository.create({
      name,
      email,
      password_hash,
      role,
    });

    return user;
  }

  async getAllUsers(): Promise<User[]> {
    const users = await this.userRepository.getAllUsers();
    return users;
  }
}
