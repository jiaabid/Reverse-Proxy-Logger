import { createProxyMiddleware } from "http-proxy-middleware";
import { nanoid } from "nanoid";
import type { Request, Response } from "express";
import { Log } from "../models/Log";
import { Setting } from "../models/Setting";
import { config } from "../config";

function matchWhitelist(candidate: string, whitelist: string[]) {
  if (whitelist.length === 0) return true;
  return whitelist.some((w) => candidate.startsWith(w));
}

export async function buildProxy() {
  console.log(`[Proxy] Target: ${config.proxyTarget}`);

  // Load once (or fetch inside handlers if you want live updates)
  let settings = await Setting.findOne();
  if (!settings) settings = await Setting.create({});

  return createProxyMiddleware({
    target: config.proxyTarget,
    changeOrigin: true,
    pathRewrite: { "^/api": "" },
    selfHandleResponse: false,

    // v3 event API:
    on: {
      proxyReq: async (_proxyReq, req: Request, _res: Response) => {
        (req as any).requestId = nanoid();
        (req as any).startTime = Date.now();

        // Use full path for whitelist matching (mounted under /api)
        const fullPath = req.originalUrl || (req.baseUrl || "") + (req.path || "");

        if (!settings!.loggingEnabled) return;
        if (!matchWhitelist(fullPath, settings!.whitelist) && !matchWhitelist(req.path, settings!.whitelist)) return;

        const headers = { ...req.headers };
        for (const h of settings!.redactHeaders) delete (headers as any)[h];

        await Log.create({
          requestId: (req as any).requestId,
          method: req.method,
          path: fullPath,
          query: req.query,
          reqHeaders: headers,
          ts: new Date(),
        });
      },

      proxyRes: async (proxyRes, req: Request, _res: Response) => {
        const durationMs = Date.now() - ((req as any).startTime || Date.now());
        const status = proxyRes.statusCode || 0;
        const fullPath = req.originalUrl || (req.baseUrl || "") + (req.path || "");

        if (!settings!.loggingEnabled) return;
        if (!matchWhitelist(fullPath, settings!.whitelist) && !matchWhitelist(req.path, settings!.whitelist)) return;

        const resHeaders: Record<string, any> = {};
        Object.keys(proxyRes.headers || {}).forEach((k) => {
          if (!settings!.redactHeaders.includes(k.toLowerCase()))
            resHeaders[k] = (proxyRes.headers as any)[k];
        });

        await Log.updateOne(
          { requestId: (req as any).requestId },
          { $set: { status, resHeaders, durationMs } }
        );
      },

      error: async (err, req: Request, res: Response | any) => {
        const fullPath = req.originalUrl || (req.baseUrl || "") + (req.path || "");
        console.error(`[Proxy Error] ${req.method} ${fullPath}`, err);

        await Log.create({
          requestId: (req as any).requestId || nanoid(),
          method: req.method,
          path: fullPath,
          error: (err as any).message,
          ts: new Date(),
        });

        // If you want to send a friendly response when it's an Express Response:
        if ("status" in res && typeof (res as Response).status === "function") {
          (res as Response).status(502).json({ message: "Proxy error", detail: err.message });
        }
        // If it's a raw socket, let http-proxy handle it (do nothing).
      }
    },
  });
}
