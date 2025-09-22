import mongoose, { Schema, model, Model, InferSchemaType } from "mongoose";
import { ApiWithIds } from "../common/to-api";
import { CompanyData } from "./company";
import { UserData } from "./user";
const AutoIncrement = require("mongoose-sequence")(mongoose);

export const userLogsSchema = new Schema(
  {
    company: { type: "ObjectId", ref: "Company" },
    user: { type: "ObjectId", ref: "User" },
    login: {
      type: Date,
      default: Date.now,
    },
    logout: {
      type: Date,
      default: null,
    },
    ip: String,
    browser: String,
    location: String,
    loginType: Number,
    logoutType: Number,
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

userLogsSchema.plugin(AutoIncrement, {
  inc_field: "id_num",
  id: "user_logs_seq",
});

userLogsSchema.index({ id_num: 1 }, { unique: true });

export const UserLogs: Model<any> = model(
  "UserLogs",
  userLogsSchema,
  "userLogs"
);
export type UserLogsData = ApiWithIds<InferSchemaType<typeof userLogsSchema>> & {
    company: CompanyData;
    user: UserData;
};
