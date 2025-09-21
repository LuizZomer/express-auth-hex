import request from "supertest";
import { createApp } from "../src/app";

describe("Auth E2E", () => {
  const app = createApp();
  const email = `u${Date.now()}@test.com`;
  let refreshToken: string;

  it("should register a user", async () => {
    const res = await request(app)
      .post("/api/user/register")
      .send({ email, password: "123456", name: "Test" });

    expect(res.status).toBe(201);
    expect(res.body.accessToken).toBeDefined();
  });

  it("should login with correct credentials", async () => {
    const res = await request(app)
      .post("/api/auth/login")
      .send({ email, password: "123456" });

    expect(res.status).toBe(200);
    expect(res.body.accessToken).toBeDefined();
    expect(res.body.refreshToken).toBeDefined();

    refreshToken = res.body.refreshToken;
  });

  it("should refresh token", async () => {
    const res = await request(app)
      .post("/api/auth/refresh")
      .send({ token: refreshToken });

    expect(res.status).toBe(200);
    expect(res.body.accessToken).toBeDefined();
  });
});
