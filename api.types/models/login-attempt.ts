import { Schema, model, Model, InferSchemaType } from "mongoose";
import { ApiWithIds } from "../common/to-api";

export const loginAttemptSchema = new Schema(
  {
    ip: {
      type: String,
      required: true,
    },
    failedAttempt: Number,
    firstFail: Date,
  },
  {
    timestamps: true,
    toJSON: {
      virtuals: false,
      transform(doc, ret) {
        delete ret.id;
      },
    },
    toObject: { virtuals: true },
  }
);

export const LoginAttempt: Model<any> = model(
  "LoginAttempt",
  loginAttemptSchema,
  "loginAttempts"
);

export type LoginAttemptData = ApiWithIds<InferSchemaType<typeof loginAttemptSchema>>;
