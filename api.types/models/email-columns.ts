import { Schema, model, Model, InferSchemaType } from "mongoose";
import { ApiWithIds } from "../common/to-api";
import { FileData } from "./file";
import { CompanyData } from "./company";

const customFields = new Schema({
  events: [{
    field: { type: String, default: null },
    value: { type: Boolean, default: null },
  }],
  maintenances: [{
    field: { type: String, default: null },
    value: { type: Boolean, default: null },
  }],
  pmCalendars: [{
    field: { type: String, default: null },
    value: { type: Boolean, default: null },
  }],
}, { _id: false })

const filter = new Schema({
  tool: [{ type: "ObjectId", ref: "Tool" }],
  group: [{ type: "ObjectId", ref: "Tool" }],
  responsible: [{ type: "ObjectId" }],
  site: [{ type: "ObjectId", ref: "Site" }],
  eventKind: { type: String, default: "" },
  displayDoneEvents: { type: Boolean, default: true },
  displayUnscheduledEvents: { type: Boolean, default: true },
  type: [{ type: "ObjectId" }],
  customFields: customFields
});

const header = new Schema({
  primary: String,
  secondary: String,
  groupBy: String,
  sortBy: String,
}, { _id: false })

export const emailColumnsSchema = new Schema(
  {
    company: { type: "ObjectId", ref: "Company" },
    logo: { type: "ObjectId", ref: "File" },
    name: String,
    message: {
      type: String,
      default: "Here is the Calendar list that you have to follow.\r\n\r\nPlease see the attached file.",
    },
    events: { type: [String], default: [] },
    eventHeader: header,
    maintenances: { type: [String], default: [] },
    maintenanceHeader: header,
    pmCalendars: { type: [String], default: [] },
    pmCalendarHeader: header,
    sendReport: { type: Boolean, default: true },
    sendTo: String,
    emailFrequency: {
      type: String,
      default: 'weekly'
    },
    weekDay: {
      type: String,
      default: 'Sunday'
    },
    monthDay: {
      type: Schema.Types.Mixed,
      default: 1
    },
    deliveryTime: {
      type: String,
      default: '06:00'
    },
    sendToAllUsers: { type: Boolean, default: false },
    sendToAllWorkers: { type: Boolean, default: false },
    sendToAllUsersOfDepartments: [{ type: String }],
    filter: {
      type: filter,
    },
    range: String,
    timeRange: {
      start: Date,
      end: Date,
    },
    isDeleted: { type: Boolean, default: false },
    pdf: { type: Boolean, default: true },
    xlsx: { type: Boolean, default: true },
    emailTable: { type: Boolean, default: false },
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

export const EmailColumn: Model<any> = model(
  "EmailColumn",
  emailColumnsSchema
);

export type EmailColumnData = ApiWithIds<InferSchemaType<typeof emailColumnsSchema>> & {
  company: CompanyData;
  logo: FileData;
};
