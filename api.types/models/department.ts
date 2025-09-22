import mongoose, { Schema, model, Model, InferSchemaType } from "mongoose";
import { ApiWithIds } from "../common/to-api";
import { CompanyData } from "./company";
const AutoIncrement = require("mongoose-sequence")(mongoose);

export const departmentSchema = new Schema(
  {
    company: { type: "ObjectId", ref: "Company" },
    name: {
      type: String,
      required: true,
    },
    dontAssignEvents: {
      type: Boolean,
      default: false,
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

departmentSchema.virtual("displayName").get(function () {
  //@ts-ignore
  return this.name;
});

departmentSchema.plugin(AutoIncrement, {
  inc_field: "id_num",
  id: "department_seq",
});
departmentSchema.index({ company: 1, name: 1 }, { unique: true });
departmentSchema.index({ id_num: 1 }, { unique: true });

export const Department: Model<any> = model("Department", departmentSchema);
export type DepartmentData = ApiWithIds<InferSchemaType<typeof departmentSchema>> & {
  company: CompanyData;
};
