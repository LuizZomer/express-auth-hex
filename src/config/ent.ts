import * as dotenv from "dotenv";

dotenv.config();

const ONE_HOUR = 3600;

export const env = {
  databaseUrl: process.env.DATABASE_URL || "file:./dev.db",
  jwtSecret: process.env.JWT_SECRET || "default_secret",
  port: process.env.PORT ? Number(process.env.PORT) : 3000,
  jwtExpiresIn: Number(process.env.JWT_EXPIRES_IN) || ONE_HOUR,
};
