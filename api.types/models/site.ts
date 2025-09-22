import mongoose, { Schema, model, Model, InferSchemaType } from "mongoose";
import { ApiWithIds } from "../common/to-api";
import { CompanyData } from "./company";
const AutoIncrement = require("mongoose-sequence")(mongoose);

export const siteSchema = new Schema(
  {
    company: { type: "ObjectId", ref: "Company" },
    name: {
      type: String,
      required: true,
    },
    seq: Number,
    customFields: {
      type: Schema.Types.Mixed,
      default: {},
    },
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

siteSchema.plugin(AutoIncrement, {
  inc_field: "id_num",
  id: "site_seq",
});
siteSchema.index({ company: 1, name: 1 }, { unique: true });
siteSchema.index({ id_num: 1 }, { unique: true });

export const Site: Model<any> = model("Site", siteSchema);
export type SiteData = ApiWithIds<InferSchemaType<typeof siteSchema>> & {
  company: CompanyData;
};
