import { RefreshToken } from "@prisma/client";

export interface IRefreshTokenRepository {
  create(userId: number, token: string, expiresAt: Date): Promise<RefreshToken>;
  find(token: string): Promise<RefreshToken | null>;
  delete(token: string): Promise<void>;
}
