import { Request, Response } from "express";
import { AuthService } from "../services/AuthService";
import { plainToInstance } from "class-transformer";
import { validateOrReject } from "class-validator";
import { LoginDto } from "../dto/LoginDto";

export class AuthController {
  constructor(private authService: AuthService) {}

  async login(req: Request, res: Response) {
    const dto = plainToInstance(LoginDto, req.body);
    await validateOrReject(dto);
    const result = await this.authService.login(dto);
    return res.json(result);
  }

  async refresh(req: Request, res: Response) {
    try {
      const { token } = req.body;
      const data = await this.authService.refreshToken(token);
      return res.json(data);
    } catch (err: any) {
      return res.status(401).json({ message: err.message });
    }
  }
}
