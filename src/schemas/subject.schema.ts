import mongoose, { Schema, Types } from "mongoose";

const SubjectSchema = new Schema(
  {
    orgId: { type: Types.ObjectId, required: true, ref: "organizations" },
    appId: { type: Types.ObjectId, required: true, ref: "applications" },
    name: { type: String, required: true },
    description: { type: String, required: false },
  },
  {
    autoCreate: true,
    lean: true,
    timestamps: true,
    versionKey: false,
  },
).index({ orgId: 1, appId: 1, name: 1 }, { unique: true });

export const SubjectModel = mongoose.model("subjects", SubjectSchema);
