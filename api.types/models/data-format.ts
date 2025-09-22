import mongoose, { Schema, FlattenMaps, InferSchemaType, Model, model } from 'mongoose';
import type { ApiWithIds } from '../common/to-api';
import { CompanyData } from './company';
import { UserData } from './user';
const AutoIncrement = require('mongoose-sequence')(mongoose);

export interface IDataFormat {
  toJSON(): () => FlattenMaps<any> | undefined;
  id_num?: number;
  company?: Schema.Types.ObjectId | string;
  formatText?: string;
  updatedBy?: Schema.Types.ObjectId | string;
  isDeleted?: boolean;
  createdAt?: Date;
  updatedAt?: Date;
}

interface DataFormatModel extends Model<IDataFormat> {}

export const dataFormatSchema = new Schema<IDataFormat>(
  {
    id_num: Number,
    company: {
      type: Schema.Types.ObjectId,
      ref: 'Company',
      required: true,
    },
    formatText: {
      type: String,
      required: true,
    },
    isDeleted: { type: Boolean, default: false },
    updatedBy: { type: Schema.Types.ObjectId, ref: 'User' },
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

dataFormatSchema.plugin(AutoIncrement, {
  inc_field: 'id_num',
  id: 'data_format_seq',
});

dataFormatSchema.index({ id_num: 1 }, { unique: true });

export type DataFormatData = ApiWithIds<InferSchemaType<typeof dataFormatSchema>>  & {
  company: CompanyData;
  updatedBy: UserData;
};
export const DataFormat = model<IDataFormat, DataFormatModel>('DataFormat', dataFormatSchema);
