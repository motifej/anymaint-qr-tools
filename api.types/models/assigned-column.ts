import { InferSchemaType, Schema, Model, model } from "mongoose";
import type { ApiWithIds } from "../common/to-api";

export const assignedColumnSchema = new Schema({
  company: { type: Schema.Types.ObjectId, ref: "Company" },
  downtimeWorkHoursFm: String,
  downtimeWorkHoursPm: String,
}, { timestamps: true });

export type AssignedColumnData = ApiWithIds<InferSchemaType<typeof assignedColumnSchema>>;
export const AssignedColumn: Model<any> = model('AssignedColumn', assignedColumnSchema);

