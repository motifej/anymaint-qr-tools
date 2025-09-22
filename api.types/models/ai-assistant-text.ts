import { Schema, model, Model, InferSchemaType, FlattenMaps } from 'mongoose';
import type { ApiWithIds } from '../common/to-api';
import { CompanyData } from './company';
import { UserData } from './user';

export interface IAIAssistantText {
  toJSON(): () => FlattenMaps<any> | undefined;
  _id?: string;
  id?: string;
  company?: Schema.Types.ObjectId | string;
  user?: Schema.Types.ObjectId | string;
  text?: string;
  createdAt?: Date;
  updatedAt?: Date;
}

interface AIAssistantTextModel extends Model<IAIAssistantText> {}

export const aIAssistantTextSchema = new Schema<IAIAssistantText>(
  {
    company: {
      type: Schema.Types.ObjectId,
      ref: 'Company',
      required: true,
    },
    user: {
      type: Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    text: {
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

export type AIAssistantTextData = ApiWithIds<InferSchemaType<typeof aIAssistantTextSchema>> & {
  company: CompanyData;
  user: UserData;
};
export const AIAssistantText = model<IAIAssistantText, AIAssistantTextModel>('AIAssistantText', aIAssistantTextSchema);
