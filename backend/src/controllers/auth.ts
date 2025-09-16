import type { RequestHandler } from "express";
import { User } from "../models/User";
import { compare, hash } from "../utils/crypto";
import { config } from "../config";
import { signSession } from "../middleware/auth";

type RegisterBody = { email?: string; password?: string };
type LoginBody    = { email?: string; password?: string };

/**
 * POST /register
 * Creates a new user. 409 if email already exists.
 */
export const register: RequestHandler<unknown, any, RegisterBody> = async (req, res) => {
  const { email, password } = req.body || {};
  if (!email || !password) {
    return res.status(400).json({ message: "email and password required" });
  }

  const exists = await User.findOne({ email });
  if (exists) return res.status(409).json({ message: "Email exists" });

  const passwordHash = await hash(password);
  const doc = await User.create({ email, passwordHash });
  return res.status(201).json({ id: doc.id });
};

/**
 * POST /login
 * Verifies credentials and sets an httpOnly auth cookie.
 */
export const login: RequestHandler<unknown, any, LoginBody> = async (req, res) => {
  const { email, password } = req.body || {};
  if (!email || !password) {
    return res.status(400).json({ message: "email and password required" });
  }

  const u = await User.findOne({ email });
  const ok = u && typeof u.passwordHash === "string" && (await compare(password, u.passwordHash));
  if (!ok) {
    return res.status(401).json({ message: "Invalid credentials" });
  }

  const token = signSession(String(u!._id), u!.role);

  // IMPORTANT: options here must match the ones used in clearCookie (logout)
  res.cookie(config.cookieName, token, {
    httpOnly: true,
    sameSite: "lax",
    secure: false,     // set true in production behind HTTPS
    path: "/",         // must match in logout
    maxAge: 24 * 3600 * 1000,
  });

  return res.json({ ok: true });
};

/**
 * POST /logout
 * Clears the auth cookie.
 */
export const logout: RequestHandler = (req, res) => {
  res.clearCookie(config.cookieName, {
    httpOnly: true,
    sameSite: "lax",
    secure: false,     // must match cookie set options
    path: "/",         // must match cookie set options
  });
  return res.status(200).json({ ok: true, message: "Logged out" });
};
