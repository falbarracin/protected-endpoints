import jwt from "jsonwebtoken";
import { jwtConfig } from "../config/jwt.config";
import { RequestHandler } from "express";

export const authorize: RequestHandler = (req, res, next) => {
  const authHeader = req.headers.authorization;

  if (!authHeader) {
    return res.status(401).json({ message: "Token requerido" });
  }

  const [, token] = authHeader.split(" ");

  try {
    const decoded = jwt.verify(token, jwtConfig.secret) as {
      name: string;
      email: string;
      role: "user" | "admin";
      iat: number;
      exp: number;
    };

    req.user = {
      name: decoded.name,
      email: decoded.email,
      role: decoded.role,
    };

    next();
  } catch {
    return res.status(401).json({ message: "Token inválido" });
  }
};