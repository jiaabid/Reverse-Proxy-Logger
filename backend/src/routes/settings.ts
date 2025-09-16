import { Router } from "express";
import { requireAuth } from "../middleware/auth";
import { getSettings, updateSettings } from "../controllers/settings";

export const settings = Router();

settings.use(requireAuth);

settings.get("/settings", getSettings);
settings.put("/settings", updateSettings);
