import { Schema, model, Model, InferSchemaType } from "mongoose";
import { ApiWithIds } from "../common/to-api";
import { CompanyData } from "./company";

export const fineTuneSchema = new Schema(
  {
    company: { type: "ObjectId", ref: "Company" },
    fileId: String,
    tuneId: String,
    model: String,
    isDeleted: { type: Boolean, default: false },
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

fineTuneSchema.index({ fileId: 1 }, { unique: true });

export const FineTune: Model<any> = model("FineTune", fineTuneSchema);
export type FineTuneData = ApiWithIds<InferSchemaType<typeof fineTuneSchema>> & {
  company: CompanyData;
};
