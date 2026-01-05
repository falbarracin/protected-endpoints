import { Request, Response } from "express";
import { login } from "./auth.service";

export function loginHandler(req: Request, res: Response) {
  const { username, password } = req.body;

  const token = login(username, password);

  if (!token) {
    return res.status(401).json({ message: "Invalid credentials" });
  }

  res.json({ token });
}