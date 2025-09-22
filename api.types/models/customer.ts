import mongoose, { Schema, model, Model, InferSchemaType } from "mongoose";
import { ApiWithIds } from "../common/to-api";
import { CompanyData } from "./company";
const AutoIncrement = require("mongoose-sequence")(mongoose);

export const customerSchema = new Schema(
  {
    company: { type: "ObjectId", ref: "Company" },
    name: {
      type: String,
      required: true,
    },
    phones: {
      type: String,
      required: true,
    },
    customerId: Number,
    smsNumber1: String,
    smsNumber2: String,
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

customerSchema.plugin(AutoIncrement, {
  inc_field: "id_num",
  id: "customer_seq",
});

customerSchema.index({ id_num: 1 }, { unique: true });

export const Customer: Model<any> = model("Customer", customerSchema);
export type CustomerData = ApiWithIds<InferSchemaType<typeof customerSchema>> & {
  company: CompanyData;
};
