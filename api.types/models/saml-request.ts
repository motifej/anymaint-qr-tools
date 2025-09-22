import { Schema, model, Model, InferSchemaType } from 'mongoose';
import { ApiWithIds } from '../common/to-api';
import { CompanyData } from './company';

export const samlRequestSchema = new Schema(
  {
    company: { type: 'ObjectId', ref: 'Company', required: true },
    ip: String,
  },
  { timestamps: true },
);

export const SamlRequest: Model<any> = model('SamlRequest', samlRequestSchema);
export type SamlRequestData = ApiWithIds<InferSchemaType<typeof samlRequestSchema>> & {
  company: CompanyData;
};
