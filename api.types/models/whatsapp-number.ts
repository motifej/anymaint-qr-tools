import mongoose, { Schema, model, Model, InferSchemaType } from "mongoose";
import { ApiWithIds } from "../common/to-api";
const AutoIncrement = require("mongoose-sequence")(mongoose);

export const whatsAppNumberSchema = new Schema(
  {
    customerId: {
      type: String,
    },
    customerName: {
      type: String,
    },
    whatsappNumber: {
      type: String,
      required: true,
    },
    seq: Number,
    isDeleted: { type: Boolean, default: false },
    testTo: { type: Boolean, default: false },
    testFrom: { type: Boolean, default: false },
    customFields: {
      type: Schema.Types.Mixed,
      default: {},
    },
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

whatsAppNumberSchema.plugin(AutoIncrement, {
  inc_field: "id_num",
  id: "whatsappnumber_seq",
});
whatsAppNumberSchema.index({ id_num: 1 }, { unique: true });

export const WhatsAppNumber: Model<any> = model(
  "WhatsAppNumber",
  whatsAppNumberSchema
);
export type WhatsAppNumberData = ApiWithIds<InferSchemaType<typeof whatsAppNumberSchema>>;
