import { IUserRepository } from "./UserRepository";
import { Role, User } from "../domain/User";
import { prisma } from "../../../shared/infra/PrismaClient";

export class PrismaUserRepository implements IUserRepository {
  async create(user: User): Promise<User> {
    const u = await prisma.user.create({
      data: {
        email: user.email,
        password: user.password,
        name: user.name,
        role: user.role,
      },
    });
    return new User(
      u.id,
      u.email,
      u.password,
      u.name,
      u.role as Role,
      u.createdAt
    );
  }

  async findByEmail(email: string): Promise<User | null> {
    const u = await prisma.user.findUnique({ where: { email } });
    if (!u) return null;
    return new User(
      u.id,
      u.email,
      u.password,
      u.name,
      u.role as Role,
      u.createdAt
    );
  }

  async findById(id: number): Promise<User | null> {
    const u = await prisma.user.findUnique({ where: { id } });
    if (!u) return null;
    return new User(
      u.id,
      u.email,
      u.password,
      u.name,
      u.role as Role,
      u.createdAt
    );
  }
}
