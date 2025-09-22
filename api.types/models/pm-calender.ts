import mongoose, { Schema, model, Model, InferSchemaType } from "mongoose";
import { ApiWithIds } from "../common/to-api";
import { CompanyData } from "./company";
import { ToolData } from "./tool";
import { MaintenanceData } from "./maintenance";
import { EventData } from "./event";
import { UserData } from "./user";
const AutoIncrement = require("mongoose-sequence")(mongoose);

export const pmCalenderSchema = new Schema(
  {
    company: { type: "ObjectId", ref: "Company" },
    tool: { type: "ObjectId", ref: "Tool" },
    maintenance: { type: "ObjectId", ref: "Maintenance" },
    dueDate: Date,
    actualDate: Date,
    event: { type: "ObjectId", ref: "Event" },
    tempEvent: { type: "ObjectId", ref: "Event" },
    worker: { type: "ObjectId", ref: "User" },
    seq: Number,
    status: String,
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

pmCalenderSchema.plugin(AutoIncrement, {
  inc_field: "id_num",
  id: "pm_calender_seq",
});

pmCalenderSchema.index({ id_num: 1 }, { unique: true });

export const PmCalender: Model<any> = model(
  "PmCalender",
  pmCalenderSchema,
  "pmCalenders"
);

export type PmCalenderData = ApiWithIds<InferSchemaType<typeof pmCalenderSchema>> & {
  company: CompanyData;
  tool: ToolData;
  maintenance: MaintenanceData;
  event: EventData;
  tempEvent: EventData;
  worker: UserData;
};
