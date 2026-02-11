import { Schema, Types } from "mongoose";
import mongoose from "mongoose";

const ApplicationSchema = new Schema(
  {
    orgId: { type: Types.ObjectId, required: true, ref: "organizations" },
    name: { type: String, required: true },
    description: { type: String, required: false },
    remoteUrl: { type: String, required: false },
  },
  {
    autoCreate: true,
    lean: true,
    timestamps: true,
    versionKey: false,
  },
).index({ orgId: 1, name: 1 }, { unique: true });

export const ApplicationModel = mongoose.model(
  "applications",
  ApplicationSchema,
);
