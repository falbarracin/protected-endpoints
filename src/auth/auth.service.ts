import jwt from "jsonwebtoken";
import { jwtConfig } from "../config/jwt.config";

/**
 * Authenticates a user
 */
export function login(username: string, password: string): string | null {
  //Mocked
  if (username !== "admin" || password !== "1234") {
    return null;
  }

  /**
   * JWT Claims
   */
  const payload = {
    name: "Francisco Albarracinr",
    email: "falbarracin@gmail.com",
    role: "admin" as const,
  };

  return jwt.sign(payload, jwtConfig.secret, {
    expiresIn: jwtConfig.expiresIn,
  });
}