import { Router } from "express";
import { requireAuth } from "../middleware/auth";
import { getLogs } from "../controllers/logs";

export const logs = Router();

// protect all log endpoints
logs.use(requireAuth);
logs.get("/logs", getLogs);
