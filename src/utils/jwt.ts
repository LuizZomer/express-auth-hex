import jwt from "jsonwebtoken";
import { env } from "../config/ent";

export function signToken(payload: object) {
  return jwt.sign(payload, env.jwtSecret, { expiresIn: env.jwtExpiresIn });
}

export function verifyToken(token: string) {
  return jwt.verify(token, env.jwtSecret);
}
