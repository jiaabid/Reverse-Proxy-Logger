import { Request, Response } from "express";

/**
 * GET /users
 * This endpoint is proxied by middleware. 
 * For now, just sends an empty response.
 */
export function getUsers(_req: Request, res: Response) {
  return res.end();
}
