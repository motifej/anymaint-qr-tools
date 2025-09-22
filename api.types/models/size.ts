import { Schema, model, Model, InferSchemaType } from "mongoose";
import { ApiWithIds } from "../common/to-api";
import { CompanyData } from "./company";

export const sizeSchema = new Schema(
  {
    company: { type: "ObjectId", ref: "Company" },
    backup: { type: Number, default: 0 },
    backupSize: { type: Number, default: 0 },
    users: { type: Number, default: 0 },
    usersSize: { type: Number, default: 0 },
    files: { type: Number, default: 0 },
    mongoSize: { type: Number, default: 0 },
    s3Size: { type: Number, default: 0 },
    totalRequests: { type: Number, default: 0 },
  },
  {
    timestamps: true,
    toJSON: {
      virtuals: false,
      transform(doc, ret) {
        // FIX: Cast ret to any to delete virtual id property.
        delete (ret as any).id;
      },
    },
    toObject: { virtuals: true },
  }
);

sizeSchema.index({ company: 1 }, { unique: true });

export const Size: Model<any> = model("Size", sizeSchema);
export type SizeData = ApiWithIds<InferSchemaType<typeof sizeSchema>> & {
  company: CompanyData;
};
