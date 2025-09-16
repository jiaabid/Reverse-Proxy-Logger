import express from "express";
import cookieParser from "cookie-parser";
import cors from "cors";
import helmet from "helmet";
import { connectDB } from "./db";
import { config } from "./config";
import { buildProxy } from "./middleware/proxy";
import { auth } from "./routes/auth";
import { logs } from "./routes/logs";
import { settings } from "./routes/settings";
import { requireAuth } from "./middleware/auth";

async function main() {
  await connectDB();
  const app = express();
  app.use(helmet());
  app.use(cors({ origin: config.corsOrigin, credentials: true }));
  app.use(express.json({ limit: "1mb" }));
  app.use(cookieParser());

  app.use("/api", auth);
  app.use("/api", logs);
  app.use("/api", settings);
  app.use("/api/users", requireAuth);
  app.use("/api", await buildProxy());

  app.listen(config.port, () => {
    console.log(`server on http://localhost:${config.port}`);
  });
}
main().catch((e) => { console.error(e); process.exit(1); });
