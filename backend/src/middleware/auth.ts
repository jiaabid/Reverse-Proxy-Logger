import { NextFunction, Request, Response } from "express";
import jwt from "jsonwebtoken";
import { config } from "../config";

type JWTPayload = { sub: string; role: string };

export function requireAuth(req: Request, res: Response, next: NextFunction) {
  const raw = (req as any).cookies?.[config.cookieName];
  if (!raw) return res.status(401).json({ message: "Unauthenticated" });
  try {
    const decoded = jwt.verify(raw, config.jwtSecret) as JWTPayload;
    (req as any).user = decoded;
    return next();
  } catch {
    return res.status(401).json({ message: "Invalid token" });
  }
}

export function signSession(sub: string, role: string) {
  return jwt.sign({ sub, role }, config.jwtSecret, { expiresIn: "1d" });
}
