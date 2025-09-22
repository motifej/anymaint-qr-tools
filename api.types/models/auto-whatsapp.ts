import { Schema, InferSchemaType, Model, model } from 'mongoose';
import type { ApiWithIds } from '../common/to-api';
import { CompanyData } from './company';

export const autoWhatsAppSchema = new Schema({
  company: { type: "ObjectId", ref: "Company" },
  number: {
    type: String,
    required: true
  },
  value: {
    type: Schema.Types.Mixed,
    default: null
  }
}, { timestamps: true });

export type AutoWhatsAppData = ApiWithIds<InferSchemaType<typeof autoWhatsAppSchema>> & {
  company: CompanyData;
};
export const AutoWhatsApp: Model<any> = model('AutoWhatsApp', autoWhatsAppSchema);
