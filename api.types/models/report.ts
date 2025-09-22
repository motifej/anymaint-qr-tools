import mongoose, { Schema, model, Model, InferSchemaType } from "mongoose";
import { ApiWithIds } from "../common/to-api";
import { CompanyData } from "./company";
import { UserData } from "./user";
import { MenuData } from "./menu";
const AutoIncrement = require("mongoose-sequence")(mongoose);

export const reportSchema = new Schema(
  {
    company: { type: "ObjectId", ref: "Company" },
    createdBy: { type: "ObjectId", ref: "User" },
    menu: { type: "ObjectId", ref: "Menu" },
    name: String,
    key: String,
    reportType: String,
    qry: String,
    criteria: Object,
    seq: Number,
    isDeleted: { type: Boolean, default: false },
    specialReportType: { type: Number, default: 0 },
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

reportSchema.plugin(AutoIncrement, {
  inc_field: "id_num",
  id: "report_seq",
});

reportSchema.index({ id_num: 1 }, { unique: true });
reportSchema.index({ company: 1, name: 1 }, { unique: true });

export const Report: Model<any> = model("Report", reportSchema);
export type ReportData = ApiWithIds<InferSchemaType<typeof reportSchema>> & {
  company: CompanyData;
  createdBy: UserData;
  menu: MenuData;
};
