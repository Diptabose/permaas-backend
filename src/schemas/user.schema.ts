import { Schema, Types } from "mongoose";
import mongoose from "mongoose";

const UserSchema = new Schema(
  {
    orgId: { type: Types.ObjectId, required: true, ref: "organizations" },
    appId: { type: Types.ObjectId, required: true, ref: "applications" },
    name: { type: String, required: true },
    email: { type: String, required: true },
  },
  {
    autoCreate: true,
    lean: true,
    timestamps: true,
    versionKey: false,
  },
).index({ orgId: 1, appId: 1, name: 1 }, { unique: true });

export const UserModel = mongoose.model("users", UserSchema);
