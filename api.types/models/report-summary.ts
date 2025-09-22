import mongoose, { Schema, model, Model, InferSchemaType } from "mongoose";
import { ApiWithIds } from "../common/to-api";
import { CompanyData } from "./company";
const AutoIncrement = require("mongoose-sequence")(mongoose);

export const reportSummarySchema = new Schema(
  {
    company: { type: "ObjectId", ref: "Company" },
    monthDate: String,
    date: Date,
    pm: Number,
    down: Number,
    up: Number,
    pmPercent: Number,
    downPercent: Number,
    upPercent: Number,
    plannedPmCalendar: Number,
    performedPmCalendar: Number,
    plannedPm: Number,
    performedPm: Number,
    plannedPmWorkHours: Number,
    actualPmWorkHours: Number,
    downtimeWorkHoursFm: Number,
    downtimeWorkHoursPm: Number,
    downtimeEvents: Number,
    downtimeTools: Number,
    customFields: {
      type: Schema.Types.Mixed,
      default: {},
    },
    seq: Number,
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

reportSummarySchema.plugin(AutoIncrement, {
  inc_field: "id_num",
  id: "report_summary_seq",
});
reportSummarySchema.index({ id_num: 1 }, { unique: true });
reportSummarySchema.index({ company: 1, monthDate: 1 }, { unique: true });

export const ReportSummary: Model<any> = model(
  "ReportSummary",
  reportSummarySchema,
);

export type ReportSummaryData = ApiWithIds<InferSchemaType<typeof reportSummarySchema>> & {
  company: CompanyData;
};
