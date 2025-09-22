import mongoose, { Schema, model, Model, InferSchemaType } from "mongoose";
import { ApiWithIds } from "../common/to-api";
import { CompanyData } from "./company";
import { EventData } from "./event";
const AutoIncrement = require("mongoose-sequence")(mongoose);

export const eventAuditTrailSchema = new Schema(
  {
    company: { type: "ObjectId", ref: "Company" },
    event: { type: "ObjectID", ref: "Event" },
    type: Number,
    isMaintenance: Boolean,
    isSignaturePerson: Boolean,
    data: {
      type: Schema.Types.Mixed,
      default: {},
    },
    seq: Number,
  },
  {
    timestamps: true,
    toJSON: {
      virtuals: false,
      transform(doc, ret) {},
    },
    toObject: { virtuals: true },
  }
);

eventAuditTrailSchema.plugin(AutoIncrement, {
  inc_field: "id_num",
  id: "event_audit_trail_seq",
});
eventAuditTrailSchema.index({ id_num: 1 }, { unique: true });

export const EventAuditTrail: Model<any> = model(
  "EventAuditTrail",
  eventAuditTrailSchema,
  "eventAuditTrails"
);

export type EventAuditTrailData = ApiWithIds<InferSchemaType<typeof eventAuditTrailSchema>> & {
  company: CompanyData;
  event: EventData;
};
