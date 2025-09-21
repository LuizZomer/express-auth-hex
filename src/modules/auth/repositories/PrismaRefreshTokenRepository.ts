import { prisma } from "../../../shared/infra/PrismaClient";
import { IRefreshTokenRepository } from "./IRefreshTokenRepository";

export class PrismaRefreshTokenRepository implements IRefreshTokenRepository {
  async create(userId: number, token: string, expiresAt: Date) {
    return prisma.refreshToken.create({
      data: { userId, token, expiresAt },
    });
  }

  async find(token: string) {
    return prisma.refreshToken.findUnique({ where: { token } });
  }

  async delete(token: string) {
    await prisma.refreshToken.delete({ where: { token } });
  }
}
