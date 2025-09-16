import { Schema, model } from "mongoose";

const SettingSchema = new Schema({
  loggingEnabled: { type: Boolean, default: true },
  whitelist: { type: [String], default: ["/api/users"] },
  redactHeaders: { type: [String], default: ["authorization", "cookie"] },
  maxBodyBytes: { type: Number, default: 0 },
});

export const Setting = model("Setting", SettingSchema);
