import { Schema, FlattenMaps, InferSchemaType, model, Model } from 'mongoose';
import type { ApiWithIds } from '../common/to-api';
import { CompanyData } from './company';

export interface IAIAssistant {
  toJSON(): () => FlattenMaps<any> | undefined;
  _id?: string;
  id?: string;
  company?: Schema.Types.ObjectId | string;
  assistantId: string;
  createdAt?: Date;
  updatedAt?: Date;
}

interface AIAssistantModel extends Model<IAIAssistant> {}

export const aIAssistantSchema = new Schema<IAIAssistant>(
  {
    company: {
      type: Schema.Types.ObjectId,
      ref: 'Company',
      required: true,
    },
    assistantId: {
      type: String,
      required: true,
    },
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

export type AIAssistantData = ApiWithIds<InferSchemaType<typeof aIAssistantSchema>> & {
  company: CompanyData;
};
export const AIAssistant = model<IAIAssistant, AIAssistantModel>('AIAssistant', aIAssistantSchema);
