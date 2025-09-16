import { Request, Response } from "express";
import { Setting } from "../models/Setting";

export type SettingsUpdate = Partial<{
  loggingEnabled: boolean;
  whitelist: string[];
  redactHeaders: string[];
}>;

/**
 * GET /settings
 * Returns the single settings document (creates a default one if missing).
 */
export async function getSettings(_req: Request, res: Response) {
  const s = (await Setting.findOne()) || (await Setting.create({}));
  return res.json(s);
}

/**
 * PUT /settings
 * Updates the settings document with provided fields.
 */
export async function updateSettings(
  req: Request<{}, any, SettingsUpdate>,
  res: Response
) {
  const s = (await Setting.findOne()) || (await Setting.create({}));

  // Only merge known fields (optional but safer)
  const { loggingEnabled, whitelist, redactHeaders } = req.body ?? {};
  if (typeof loggingEnabled !== "undefined") s.loggingEnabled = loggingEnabled;
  if (Array.isArray(whitelist)) s.whitelist = whitelist;
  if (Array.isArray(redactHeaders)) s.redactHeaders = redactHeaders;

  await s.save();
  return res.json(s);
}
