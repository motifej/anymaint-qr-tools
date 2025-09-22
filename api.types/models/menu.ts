import mongoose, { Schema, model, Model, InferSchemaType } from 'mongoose';
import { ApiWithIds } from '../common/to-api';
import { UserData } from './user';
import { CompanyData } from './company';
const AutoIncrement = require('mongoose-sequence')(mongoose);

export const menuSchema = new Schema(
  {
    company: { type: 'ObjectId', ref: 'Company' },
    createdBy: { type: 'ObjectId', ref: 'User' },
    name: String,
    key: String,
    seq: Number,
    type: { type: Number, default: 1 },
    isDeleted: { type: Boolean, default: false },
  },
  {
    timestamps: true,
    toJSON: {
      virtuals: false,
      transform(doc, ret) {
        // FIX: Cast ret to any to delete virtual id property.
        delete (ret as any).id;
      },
    },
    toObject: { virtuals: true },
  },
);

menuSchema.plugin(AutoIncrement, {
  inc_field: 'id_num',
  id: 'menu_seq',
});

menuSchema.index({ id_num: 1 }, { unique: true });
menuSchema.index({ company: 1, name: 1 }, { unique: true });

export const Menu: Model<any> = model('Menu', menuSchema);
export type MenuData = ApiWithIds<InferSchemaType<typeof menuSchema>> & {
  company: CompanyData;
  createdBy: UserData;
};
