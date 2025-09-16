import { Request, Response } from "express";
import { Log } from "../models/Log";

export type LogsQuery = {
  q?: string;
  method?: string;
  status?: string;
  from?: string;
  to?: string;
  page?: string;
  limit?: string;
};

/**
 * GET /logs
 * Fetch paginated logs with optional filters.
 */
export async function getLogs(req: Request<{}, any, any, LogsQuery>, res: Response) {
  const { q, method, status, from, to, page = "1", limit = "20" } = req.query;

  const where: Record<string, any> = {};
  if (q) where.path = { $regex: q, $options: "i" };
  if (method) where.method = method;
  if (status) where.status = Number(status);

  if (from || to) {
    where.ts = {};
    if (from) where.ts.$gte = new Date(from);
    if (to) where.ts.$lte = new Date(to);
  }

  const pageNum = Number(page);
  const limitNum = Number(limit);

  const cursor = Log.find(where)
    .sort({ ts: -1 })
    .skip((pageNum - 1) * limitNum)
    .limit(limitNum);

  const [items, total] = await Promise.all([
    cursor.exec(),
    Log.countDocuments(where),
  ]);

  return res.json({ items, total });
}
