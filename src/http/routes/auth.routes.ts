import { Router } from "express";
import { AuthController } from "../../modules/auth/controllers/AuthController";
import { Request, Response } from "express";

export function createAuthRoutes(controller: AuthController) {
  const router = Router();

  router.post("/login", (req: Request, res: Response) =>
    controller.login(req, res)
  );

  router.post("/refresh", (req: Request, res: Response) =>
    controller.refresh(req, res)
  );

  return router;
}
