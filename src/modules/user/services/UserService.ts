import { RegisterDto } from "../dtos/RegisterDto";
import { IUserRepository } from "../repositories/UserRepository";
import { User } from "../domain/User";
import * as bcrypt from "bcryptjs";
import { signToken } from "../../../utils/jwt";

export class UserService {
  constructor(private userRepo: IUserRepository) {}

  async register(dto: RegisterDto) {
    const existing = await this.userRepo.findByEmail(dto.email);
    if (existing) throw new Error("Email already in use");

    const hashed = await bcrypt.hash(dto.password, 10);
    const user = new User(null, dto.email, hashed, dto.name ?? null);
    const created = await this.userRepo.create(user);
    const accessToken = signToken({
      sub: created.id,
      email: created.email,
      role: created.role,
    });

    return {
      user: { id: created.id, email: created.email, name: created.name },
      accessToken,
    };
  }
}
