import { Request, Response } from "express";
import { plainToInstance } from "class-transformer";
import { validateOrReject } from "class-validator";
import { RegisterDto } from "../dtos/RegisterDto";
import { UserService } from "../services/UserService";

export class UserController {
  constructor(private authService: UserService) {}

  async register(req: Request, res: Response) {
    const dto = plainToInstance(RegisterDto, req.body);
    await validateOrReject(dto);
    const result = await this.authService.register(dto);
    return res.status(201).json(result);
  }
}
