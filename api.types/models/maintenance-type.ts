import mongoose, { Schema, model, Model, InferSchemaType } from 'mongoose';
import { ApiWithIds } from '../common/to-api';
import { CompanyData } from './company';
const AutoIncrement = require('mongoose-sequence')(mongoose);

export const maintenanceTypeSchema = new Schema(
  {
    company: { type: 'ObjectId', ref: 'Company' },
    name: {
      type: String,
      required: true,
    },
    period: {
      type: Number,
      default: 0,
    },
    grayLine: {
      type: Number,
      default: 0,
    },
    redLine: {
      type: Number,
      default: 0,
    },
    pmKind: {
      type: String,
      default: 'Maintenance',
    },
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
        // FIX: Cast ret to any to delete virtual id property.
        delete (ret as any).id;
      },
    },
    toObject: { virtuals: true },
  },
);

maintenanceTypeSchema.plugin(AutoIncrement, {
  inc_field: 'id_num',
  id: 'maintenancetype_seq',
});

maintenanceTypeSchema.index({ id_num: 1 }, { unique: true });

export const MaintenanceType: Model<any> = model('MaintenanceType', maintenanceTypeSchema);
export type MaintenanceTypeData = ApiWithIds<InferSchemaType<typeof maintenanceTypeSchema>> & {
  company: CompanyData;
};
