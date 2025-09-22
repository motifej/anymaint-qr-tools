import mongoose, { Schema, model, Model, InferSchemaType } from "mongoose";
import { ApiWithIds } from "../common/to-api";
import { UserData } from "./user";
import { CustomerData } from "./customer";
import { CompanyData } from "./company";
import { FileData } from "./file";
const AutoIncrement = require("mongoose-sequence")(mongoose);

export const customerWaMessageSchema = new Schema(
  {
    company: { type: "ObjectId", ref: "Company" },
    user: { type: "ObjectId", ref: "User" },
    customer: [{ type: "ObjectId", ref: "Customer" }],
    file: [{ type: "ObjectId", ref: "File" }],
    isTreated: { type: Boolean, default: false },
    waNumber: String,
    waNameOfUser: String,
    message: String,
    messageTime: Date,
    hadConversationBefore: { type: Boolean, default: false },
    isDeleted: { type: Boolean, default: false },
    isLogMessage: { type: Boolean, default: false },
    isReply: { type: Boolean, default: false },
    customFields: {
      type: Schema.Types.Mixed,
      default: {},
    },
    seq: Number,
    messageId: String,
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

customerWaMessageSchema.plugin(AutoIncrement, {
  inc_field: "id_num",
  id: "customer_wa_message_seq",
});

customerWaMessageSchema.index({ id_num: 1 }, { unique: true });
customerWaMessageSchema.index({ waNumber: 1 });

export type CustomerWaMessageData = ApiWithIds<InferSchemaType<typeof customerWaMessageSchema>> & {
  user: UserData;
  customer: CustomerData;
  company: CompanyData;
  file: FileData;
};
export const CustomerWaMessage: Model<any> = model(
  "CustomerWaMessage",
  customerWaMessageSchema
);
