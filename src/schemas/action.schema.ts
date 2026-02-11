import mongoose, { Schema, Types } from "mongoose";

const ActionSchema = new Schema(
  {
    orgId: { type: Types.ObjectId, required: true, ref: "organizations" },
    appId: { type: Types.ObjectId, required: true, ref: "applications" },
    subjectId: { type: Types.ObjectId, required: true, ref: "subjects" },
    name: { type: String, required: true },
    description: { type: String, required: false },
  },
  {
    autoCreate: true,
    lean: true,
    timestamps: true,
    versionKey: false,
  },
)
  .index({ orgId: 1, appId: 1, subjectId: 1, name: 1 }, { unique: true })
  .post("deleteOne", (doc, next) => {
    console.log(doc);
  });

export const ActionModel = mongoose.model("actions", ActionSchema);
