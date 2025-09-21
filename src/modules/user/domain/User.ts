export type Role = "user" | "admin";

export class User {
  constructor(
    public id: number | null,
    public email: string,
    public password: string,
    public name?: string | null,
    public role: Role = "user",
    public createdAt?: Date
  ) {}
}
