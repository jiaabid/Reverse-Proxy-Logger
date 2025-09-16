import { Schema, model } from "mongoose";

const LogSchema = new Schema(
  {
    method: { type: String, index: true },
    path: { type: String, index: true },
    status: { type: Number, index: true },
    requestId: { type: String, index: true },
    durationMs: { type: Number, index: true },
    ts: { type: Date, default: Date.now, index: true },
    query: Schema.Types.Mixed,
    reqHeaders: Schema.Types.Mixed,
    resHeaders: Schema.Types.Mixed,
    bytesSent: Number,
    bytesReceived: Number,
    error: String,
  },
  { timestamps: true }
);

LogSchema.index({ method: 1, path: 1, ts: -1 });

export const Log = model("Log", LogSchema);
