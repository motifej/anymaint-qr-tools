import mongoose, { Schema, model, Model, InferSchemaType } from "mongoose";
import { ApiWithIds } from "../common/to-api";
import { CompanyData } from "./company";
import { UserData } from "./user";
const AutoIncrement = require("mongoose-sequence")(mongoose);

const tasklist = new Schema({
  checklistItem: { type: "ObjectId", ref: "ChecklistItem" },
  sequence: { type: Number, default: null },
  addedBy: { type: "ObjectId", ref: "User" },
});

export const ProcedureSchema = new Schema(
  {
    company: { type: "ObjectId", ref: "Company" },
    name: String,
    kind: String,
    tasks: {
      type: [tasklist],
      default: [],
    },
    customFields: {
      type: Schema.Types.Mixed,
      default: {},
    },
    isDeleted: {
      type: Boolean,
      default: false,
    },
    seq: Number,
    createdBy: { type: "ObjectId", ref: "User" },
    updatedBy: { type: "ObjectId", ref: "User" },
    url: String,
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

ProcedureSchema.plugin(AutoIncrement, {
  inc_field: "id_num",
  id: "procedure_seq",
});
ProcedureSchema.index({ id_num: 1 }, { unique: true });

export const Procedure: Model<any> = model("Procedure", ProcedureSchema);
export type ProcedureData = ApiWithIds<InferSchemaType<typeof ProcedureSchema>> & {
  company: CompanyData;
  createdBy: UserData;
  updatedBy: UserData;
};
