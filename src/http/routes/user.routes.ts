import { Router } from "express";
import { Request, Response } from "express";
import { UserController } from "../../modules/user/controllers/UserController";

export function createUserRoutes(controller: UserController) {
  const router = Router();

  router.post("/register", (req: Request, res: Response) =>
    controller.register(req, res)
  );

  return router;
}
