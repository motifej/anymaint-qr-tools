import mongoose, { Schema, model, Model, FlattenMaps, InferSchemaType } from 'mongoose';
import sequence from 'mongoose-sequence';
import { ApiWithIds } from '../common/to-api';
const AutoIncrement = sequence(mongoose);

export interface IDynamicDropdown {
  toJSON(): () => FlattenMaps<unknown> | undefined;
  _id?: string;
  id?: string;
  id_num?: number;
  company?: Schema.Types.ObjectId | string;
  menu?: Schema.Types.ObjectId | string;
  name?: string;
  key?: string;
  customFields?: any;
  seq?: number;
  isDeleted?: boolean;
  createdAt?: Date;
  updatedAt?: Date;
}

export const dynamicDropdownSchema = new Schema<IDynamicDropdown>(
  {
    company: { type: Schema.Types.ObjectId, ref: 'Company' },
    menu: { type: Schema.Types.ObjectId, ref: 'Menu' },
    name: String,
    key: String,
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

(dynamicDropdownSchema as unknown as Schema).plugin(AutoIncrement as unknown as Parameters<Schema['plugin']>[0], {
  inc_field: 'id_num',
  id: 'dynamic_dropdown_seq',
});

dynamicDropdownSchema.index({ id_num: 1 }, { unique: true });

export const DynamicDropdown: Model<IDynamicDropdown> = model<IDynamicDropdown>('DynamicDropdown', dynamicDropdownSchema, 'dynamicDropdowns');
export type DynamicDropdownData = ApiWithIds<InferSchemaType<typeof dynamicDropdownSchema>>;
