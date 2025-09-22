import mongoose, { Schema, Model, InferSchemaType, model } from "mongoose";
import type { ApiWithIds } from "../common/to-api";
import { ToolData } from "./tool";
import { CompanyData } from "./company";
const AutoIncrement = require("mongoose-sequence")(mongoose);

export const warehouseSchema = new Schema(
  {
    company: { type: Schema.Types.ObjectId, ref: "Company" },
    name: {
      type: String,
      required: true,
    },
    tool: { type: Schema.Types.ObjectId, ref: "Tool" },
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

warehouseSchema.plugin(AutoIncrement, {
  inc_field: "id_num",
  id: "warehouse_seq",
});
warehouseSchema.index({ id_num: 1 }, { unique: true });

export type WarehouseData = ApiWithIds<InferSchemaType<typeof warehouseSchema>> & {
    company: CompanyData;
    tool: ToolData;
};;
export const Warehouse: Model<any> = model("Warehouse", warehouseSchema);
