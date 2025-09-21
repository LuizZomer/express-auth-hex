import "reflect-metadata";
import express from "express";
import dotenv from "dotenv";
import { PrismaUserRepository } from "./modules/user/repositories/PrismaUserRepository";
import { AuthService } from "./modules/auth/services/AuthService";
import { AuthController } from "./modules/auth/controllers/AuthController";
import { createAuthRoutes } from "./http/routes/auth.routes";
import { PrismaRefreshTokenRepository } from "./modules/auth/repositories/PrismaRefreshTokenRepository";
import { UserService } from "./modules/user/services/UserService";
import { UserController } from "./modules/user/controllers/UserController";
import { createUserRoutes } from "./http/routes/user.routes";

dotenv.config();

export function createApp() {
  const app = express();
  app.use(express.json());

  const userRepo = new PrismaUserRepository();
  const refreshRepo = new PrismaRefreshTokenRepository();

  const authService = new AuthService(userRepo, refreshRepo);
  const userService = new UserService(userRepo);

  const authController = new AuthController(authService);
  const userController = new UserController(userService);

  app.use("/api/auth", createAuthRoutes(authController));
  app.use("/api/user", createUserRoutes(userController));
  app.get("/health", (_, res) => res.json({ ok: true }));

  return app;
}
