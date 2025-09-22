import mongoose, { Schema, Model, FlattenMaps, InferSchemaType, model } from 'mongoose';
import type { ApiWithIds } from "../common/to-api";
import { CompanyData } from './company';
import { UserData } from './user';
const AutoIncrement = require('mongoose-sequence')(mongoose);

export interface IAdminEmail {
  toJSON(): () => FlattenMaps<any> | undefined;
  id?: number;
  _id?: string;
  id_num?: number;
  company?: Schema.Types.ObjectId | string;
  username?: string;
  user?: Schema.Types.ObjectId | string;
  email?: string;
  otp?: string;
  isDeleted?: boolean;
  createdAt?: Date;
  updatedAt?: Date;
}

interface AdminEmailModel extends Model<IAdminEmail> {}

export const adminEmailSchema = new Schema<IAdminEmail>(
  {
    id_num: Number,
    company: {
      type: Schema.Types.ObjectId,
      ref: 'Company',
      required: true,
    },
    username: {
      type: String,
      lowercase: true,
      required: true,
    },
    user: {
      type: Schema.Types.ObjectId,
      ref: 'User',
    },
    email: {
      type: String,
      required: true,
    },
    otp: {
      type: String,
      required: true,
    },
    isDeleted: { type: Boolean, default: false },
  },
  {
    timestamps: true,
    toJSON: {
      virtuals: false,
    },
    versionKey: false,
    toObject: { virtuals: true },
  },
);

adminEmailSchema.plugin(AutoIncrement, {
  inc_field: 'id_num',
  id: 'admin_email_seq',
});

adminEmailSchema.index({ id_num: 1 }, { unique: true });

export type AdminEmailData = ApiWithIds<InferSchemaType<typeof adminEmailSchema>> & {
  company: CompanyData;
  user: UserData;
};
export const AdminEmail = model<IAdminEmail, AdminEmailModel>('AdminEmail', adminEmailSchema);
