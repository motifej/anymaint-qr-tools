import { Schema, model, Model, FlattenMaps, InferSchemaType } from 'mongoose';
import type { ApiWithIds } from '../common/to-api';
import { CompanyData } from './company';
import { ToolData } from './tool';
import { UserData } from './user';

export interface IToolPointer {
  toJSON(): () => FlattenMaps<any> | undefined;
  _id?: string;
  id?: string;
  company?: Schema.Types.ObjectId | string;
  tools?: Array<Schema.Types.ObjectId | string>;
  updatedBy?: Schema.Types.ObjectId | string;
  createdAt?: Date;
  updatedAt?: Date;
}

interface ToolPointerModel extends Model<IToolPointer> {}

export const toolPointerSchema = new Schema<IToolPointer>(
  {
    company: { type: Schema.Types.ObjectId, ref: 'Company' },
    tools: [{ type: Schema.Types.ObjectId, ref: 'Tool' }],
    updatedBy: { type: Schema.Types.ObjectId, ref: 'User' },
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
  },
);

toolPointerSchema.index({ company: 1 }, { unique: true });

export type ToolPointerData = ApiWithIds<InferSchemaType<typeof toolPointerSchema>> & {
  company: CompanyData;
  tools: [ToolData];
  updatedBy: UserData;
};
export const ToolPointer = model<IToolPointer, ToolPointerModel>('ToolPointer', toolPointerSchema);
