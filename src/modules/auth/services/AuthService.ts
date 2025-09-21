import { IUserRepository } from "../../user/repositories/UserRepository";
import { LoginDto } from "../dto/LoginDto";
import * as bcrypt from "bcryptjs";
import { signToken } from "../../../utils/jwt";
import crypto from "crypto";
import { IRefreshTokenRepository } from "../repositories/IRefreshTokenRepository";

export class AuthService {
  constructor(
    private userRepo: IUserRepository,
    private refreshRepo: IRefreshTokenRepository
  ) {}

  async login(dto: LoginDto) {
    const user = await this.userRepo.findByEmail(dto.email);
    if (!user) throw new Error("Invalid credentials");

    const match = await bcrypt.compare(dto.password, user.password);
    if (!match) throw new Error("Invalid credentials");

    const accessToken = signToken({ sub: user.id, email: user.email });
    const refreshToken = crypto.randomBytes(64).toString("hex");

    const expiresAt = new Date();
    expiresAt.setDate(expiresAt.getDate() + 7); // 7 dias de validade
    await this.refreshRepo.create(user.id!, refreshToken, expiresAt);

    return {
      user: { id: user.id, email: user.email, name: user.name },
      accessToken,
      refreshToken,
    };
  }

  async refreshToken(token: string) {
    const tokenRecord = await this.refreshRepo.find(token);
    if (!tokenRecord) throw new Error("Invalid refresh token");

    if (tokenRecord.expiresAt < new Date()) {
      await this.refreshRepo.delete(token);
      throw new Error("Refresh token expired");
    }

    const user = await this.userRepo.findById(tokenRecord.userId);
    if (!user) throw new Error("User not found");

    const accessToken = signToken({ sub: user.id, email: user.email });
    return { accessToken };
  }
}
