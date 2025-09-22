import mongoose, { Schema, model, Model, PopulatedDoc, Document, FlattenMaps } from 'mongoose';
import type { InferSchemaType } from 'mongoose';
import type { ApiWithIds } from '../common/to-api';
import { CompanyData } from './company';
import { UnitData } from './unit';
import { WarehouseData } from './warehouse';
import { UserData } from './user';
const AutoIncrement = require('mongoose-sequence')(mongoose);

export interface IPart {
  toJSON(): () => FlattenMaps<any> | undefined;
  setNext(type: string): Document<unknown, any, IPart> & Omit<IPart & Required<{ _id: string }>, never>;
  _id?: string;
  id?: string;
  company?: Schema.Types.ObjectId | string;
  id_num?: number;
  catalogNumber?: string;
  name?: string;
  stockQuantity?: number;
  changeStockQuantity?: number;
  oldStockQuantity?: number;
  updatedOn?: Date;
  updatedBy?: Schema.Types.ObjectId | string;
  minimalQuantity?: number;
  unit?: Schema.Types.ObjectId | string | PopulatedDoc<any & Document> | null;
  moveKind?: string;
  warehouseName?: string;
  warehouse?: Schema.Types.ObjectId | string | PopulatedDoc<any & Document> | null;
  shelf?: string;
  fatherId?: string;
  fatherName?: string;
  expiration?: Date;
  image?: Schema.Types.ObjectId | string;
  batchNumber?: string;
  customFields?: any;
  seq?: number;
  isDeleted?: boolean;
  createdAt?: Date;
  updatedAt?: Date;
}

interface PartModel extends Model<IPart> {}

export const partSchema = new Schema<IPart>(
  {
    company: { type: Schema.Types.ObjectId, ref: 'Company' },
    catalogNumber: {
      type: String,
      trim: true,
    },
    name: {
      type: String,
      trim: true,
    },
    stockQuantity: {
      type: Number,
      default: 0,
    },
    changeStockQuantity: {
      type: Number,
      default: 0,
    },
    updatedOn: Date,
    updatedBy: { type: Schema.Types.ObjectId, ref: 'User' },
    minimalQuantity: Number,
    unit: { type: 'ObjectId', ref: 'Unit' },
    moveKind: String,
    warehouseName: String,
    warehouse: { type: 'ObjectId', ref: 'Warehouse' },
    shelf: String,
    fatherId: String,
    fatherName: String,
    expiration: Date,
    image: { type: Schema.Types.ObjectId, ref: 'File' },
    batchNumber: String,
    customFields: {
      type: Schema.Types.Mixed,
      default: {},
    },
    seq: Number,
    isDeleted: { type: Boolean, default: false },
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

partSchema.plugin(AutoIncrement, {
  inc_field: 'id_num',
  id: 'part_seq',
});

partSchema.index({ id_num: 1 }, { unique: true });

partSchema.virtual('oldStockQuantity').get(function () {
  return (this.stockQuantity || 0) - (this.changeStockQuantity || 0);
});

export type PartData = ApiWithIds<InferSchemaType<typeof partSchema>>  & {
  company: CompanyData;
  unit: UnitData;
  warehouse: WarehouseData;
  updatedBy: UserData;
};
export const Part = model<IPart, PartModel>('Part', partSchema);
