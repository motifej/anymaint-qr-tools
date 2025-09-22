import mongoose, { Schema, model, Model, FlattenMaps, InferSchemaType } from 'mongoose';
import type { ApiWithIds } from '../common/to-api';
import { CompanyData } from './company';
const AutoIncrement = require('mongoose-sequence')(mongoose);

export interface IUnit {
  toJSON(): () => FlattenMaps<any> | undefined;
  _id?: string;
  id?: string;
  id_num?: number;
  company?: Schema.Types.ObjectId | string;
  name?: string;
  category?: string;
  toUnit?: string;
  ratio?: number;
  updatedBy?: Schema.Types.ObjectId | string;
  isDeleted?: boolean;
  createdAt?: Date;
  updatedAt?: Date;
}

interface UnitModel extends Model<IUnit> {}

export const unitSchema = new Schema<IUnit>(
  {
    id_num: Number,
    company: {
      type: Schema.Types.ObjectId,
      ref: 'Company',
      required: true,
    },
    name: {
      type: String,
      required: true,
    },
    category: {
      type: String,
      required: true,
    },
    toUnit: String,
    ratio: Number,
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

unitSchema.plugin(AutoIncrement, {
  inc_field: 'id_num',
  id: 'unit_seq',
});

unitSchema.index({ id_num: 1 }, { unique: true });

export type UnitData = ApiWithIds<InferSchemaType<typeof unitSchema>> & {
    company: CompanyData;
};
export const Unit = model<IUnit, UnitModel>('Unit', unitSchema);
