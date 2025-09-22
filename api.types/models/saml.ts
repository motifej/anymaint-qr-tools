import { Schema, model, Model, InferSchemaType } from "mongoose";
import { ApiWithIds } from "../common/to-api";
import { CompanyData } from "./company";

export const samlSchema = new Schema(
  {
    company: { type: "ObjectId", ref: "Company" },
    value: String,
    timestamp: Number,
  },
  { timestamps: true }
);

export const Saml: Model<any> = model("Saml", samlSchema);
export type SamlData = ApiWithIds<InferSchemaType<typeof samlSchema>> & {
  company: CompanyData;
};
