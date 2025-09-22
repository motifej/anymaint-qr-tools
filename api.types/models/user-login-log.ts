import mongoose, { Schema, model, Model, InferSchemaType } from "mongoose";
import { ApiWithIds } from "../common/to-api";
const AutoIncrement = require("mongoose-sequence")(mongoose);

export const userLoginLogSchema = new Schema(
  {
    companyName: String,
    username: String,
    ip: String,
    browser: String,
    location: String,
    success: {
      type: Boolean,
      default: false,
    },
    error: String,
  },
  {
    timestamps: {
      createdAt: true
    },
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

userLoginLogSchema.plugin(AutoIncrement, {
  inc_field: "id_num",
  id: "user_login_logs_seq",
});

userLoginLogSchema.index({ id_num: 1 }, { unique: true });

export const UserLoginLogs: Model<any> = model(
  "UserLoginLogs",
  userLoginLogSchema,
  "userLoginLogs"
);
export type UserLoginLogData = ApiWithIds<InferSchemaType<typeof userLoginLogSchema>>;
