import { Schema } from "mongoose";
import mongoose from "mongoose";

const OrganizationSchema = new Schema(
  {
    name: { type: String, required: true, unique: true },
    size: { type: Number, required: false },
    domain: { type: String, required: true },
    website: { type: String, required: true },
    slug: { type: String, required: true, unique: true },
  },
  {
    autoCreate: true,
    lean: true,
    timestamps: true,
    versionKey: false,
  },
);

export const OrganizationModel = mongoose.model(
  "organizations",
  OrganizationSchema,
);
