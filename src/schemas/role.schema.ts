import { Schema, Types } from "mongoose";
import mongoose from "mongoose";

const RoleSchema = new Schema(
  {
    orgId: { type: Types.ObjectId, required: true, ref: "organizations" },
    appId: { type: Types.ObjectId, required: true, ref: "applications" },
    name: { type: String, required: true, unique: true },
    description: { type: String, required: false },
    rolePermissions: {
      type: Array<Types.ObjectId>,
      required: true,
      default: [],
    },
  },
  {
    autoCreate: true,
    lean: true,
    timestamps: true,
    versionKey: false,
  },
).index({ orgId: 1, appId: 1, name: 1 }, { unique: true });

export const RoleModel = mongoose.model("roles", RoleSchema);
