import { Schema, model, Model, InferSchemaType } from 'mongoose';
import { ApiWithIds } from '../common/to-api';
import { CompanyData } from './company';

export const settingSchema = new Schema(
  {
    company: { type: 'ObjectId', ref: 'Company' },
    name: {
      type: String,
      required: true,
    },
    value: {
      type: Schema.Types.Mixed,
      default: null,
      trim: true,
    },
  },
  { timestamps: true },
);

export const Setting: Model<any> = model('Setting', settingSchema);
export type SettingData = ApiWithIds<InferSchemaType<typeof settingSchema>> & {
  company: CompanyData;
};
