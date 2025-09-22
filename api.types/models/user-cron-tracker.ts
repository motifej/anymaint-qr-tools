import mongoose, { Schema, model, Model, InferSchemaType } from "mongoose";
import { ApiWithIds } from "../common/to-api";
import { CompanyData } from "./company";
import { UserData } from "./user";
const AutoIncrement = require("mongoose-sequence")(mongoose);

const TYPE = ["pm", "inventory", "dashboard", "report-summary", "backup", "ppt", "scheduled-report"];

export const userCronTrackerSchema = new Schema(
  {
    company: { type: "ObjectId", ref: "Company" },
    user: { type: "ObjectId", ref: "User" },
    entityId: { type: "ObjectId" },
    type: { type: String, enum: TYPE },
    runDate: Date,
    seq: Number,
    hasEmailTriggered: { type: Boolean, default: false },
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

userCronTrackerSchema.plugin(AutoIncrement, {
  inc_field: "id_num",
  id: "user_cron_tracker_seq",
});

userCronTrackerSchema.index({ id_num: 1 }, { unique: true });

export const UserCronTracker: Model<any> = model(
  "UserCronTracker",
  userCronTrackerSchema,
  "userCronTracker"
);

export type UserCronTrackerData = ApiWithIds<InferSchemaType<typeof userCronTrackerSchema>> & {
    company: CompanyData;
    user: UserData;
};
