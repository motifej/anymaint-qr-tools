import { Schema, model, Model, InferSchemaType } from "mongoose";
import { ApiWithIds } from "../common/to-api";

export const otpAttemptSchema = new Schema(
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

export const OtpAttempt: Model<any> = model(
  "otpAttempt",
  otpAttemptSchema,
  "otpAttempts"
);

export type OtpAttemptData = ApiWithIds<InferSchemaType<typeof otpAttemptSchema>>;
