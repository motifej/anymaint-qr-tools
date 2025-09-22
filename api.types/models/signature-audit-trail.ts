import mongoose, { Schema, model, Model, InferSchemaType } from "mongoose";
import { ApiWithIds } from "../common/to-api";
import { CompanyData } from "./company";
import { EventData } from "./event";
import { UserData } from "./user";
const AutoIncrement = require("mongoose-sequence")(mongoose);

const eventChecklist = new Schema({
  checklistItem: { type: "ObjectId", ref: "ChecklistItem" },
  completed: { type: Boolean, default: false },
  value: { type: String, default: null },
  taskTransaction: { type: "ObjectId", ref: "TaskTransaction" },
});

export const signatureAuditTrailSchema = new Schema(
  {
    company: { type: "ObjectId", ref: "Company" },
    event: { type: "ObjectID", ref: "Event" },
    user: { type: "ObjectID", ref: "User" },
    signedOn: String,
    customFields: {
      type: Schema.Types.Mixed,
      default: {},
    },
    isDeleted: {
      type: Boolean,
      default: false,
    },
    checklistItems: {
      type: [eventChecklist],
      default: [],
    },
    controlButton: String,
    url: String,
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

signatureAuditTrailSchema.plugin(AutoIncrement, {
  inc_field: "id_num",
  id: "signature_audit_trail_seq",
});
signatureAuditTrailSchema.index({ id_num: 1 }, { unique: true });

export const SignatureAuditTrail: Model<any> = model(
  "SignatureAuditTrail",
  signatureAuditTrailSchema,
  "signatureAuditTrails"
);

export type SignatureAuditTrailData = ApiWithIds<InferSchemaType<typeof signatureAuditTrailSchema>> & {
  company: CompanyData;
  event: EventData;
  user: UserData;
};
