import mongoose, { Schema, model, Model, FlattenMaps, InferSchemaType } from 'mongoose';
import type { ApiWithIds } from '../common/to-api';
import { CompanyData } from './company';
import { UserData } from './user';
const AutoIncrement = require('mongoose-sequence')(mongoose);

export interface IUserEmail {
  toJSON(): () => FlattenMaps<any> | undefined;
  _id?: string;
  id?: string;
  id_num?: number;
  company?: Schema.Types.ObjectId | string;
  user?: Schema.Types.ObjectId | string;
  email?: string;
  createdAt?: Date;
}

interface UserEmailModel extends Model<IUserEmail> {}

export const userEmailSchema = new Schema<IUserEmail>(
  {
    id_num: Number,
    company: {
      type: Schema.Types.ObjectId,
      ref: 'Company',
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
  },
  {
    timestamps: {
      createdAt: true,
    },
    toJSON: {
      virtuals: false,
    },
    versionKey: false,
    toObject: { virtuals: true },
  },
);

userEmailSchema.plugin(AutoIncrement, {
  inc_field: 'id_num',
  id: 'user_email_seq',
});

userEmailSchema.index({ id_num: 1 }, { unique: true });

export type UserEmailData = ApiWithIds<InferSchemaType<typeof userEmailSchema>> & {
    company: CompanyData;
    user: UserData;
};
export const UserEmail = model<IUserEmail, UserEmailModel>('UserEmail', userEmailSchema);
