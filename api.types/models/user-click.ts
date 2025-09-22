import mongoose, { Schema, model, Model, InferSchemaType } from "mongoose";
import { ApiWithIds } from "../common/to-api";
import { CompanyData } from "./company";
import { UserData } from "./user";
const AutoIncrement = require("mongoose-sequence")(mongoose);

export const userClickSchema = new Schema(
  {
    company: { type: "ObjectId", ref: "Company" },
    user: { type: "ObjectId", ref: "User" },
    url: String,
    isMobile: Boolean,
    browser: String,
    seq: Number,
  },
  {
    timestamps: { createdAt: true, updatedAt: false },
    toJSON: {
      virtuals: false,
      transform(doc, ret) {
        // FIX: Cast ret to any to delete virtual id property.
        delete (ret as any).id;
      },
    },
    toObject: { virtuals: true },
    versionKey: false,
  }
);

userClickSchema.plugin(AutoIncrement, {
  inc_field: "id_num",
  id: "user_click_seq",
});

userClickSchema.index({ id_num: 1 }, { unique: true });

export const UserClick: Model<any> = model(
  "UserClick",
  userClickSchema,
  "userClicks"
);
export type UserClickData = ApiWithIds<InferSchemaType<typeof userClickSchema>> & {
    company: CompanyData;
    user: UserData;
};
