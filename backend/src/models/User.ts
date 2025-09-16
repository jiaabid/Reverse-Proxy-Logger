import { Schema, model } from "mongoose";

const UserSchema = new Schema({
  email: { type: String, unique: true, index: true },
  passwordHash: { type: String },
  role: { type: String, enum: ["admin"], default: "admin" },
});

export const User = model("User", UserSchema);
