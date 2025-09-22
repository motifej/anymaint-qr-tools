import mongoose, { Schema, model, Model, InferSchemaType } from 'mongoose';
import { ApiWithIds } from '../common/to-api';
import { CompanyData } from './company';
import { UserData } from './user';
import { ToolData } from './tool';
import { DepartmentData } from './department';
const AutoIncrement = require('mongoose-sequence')(mongoose);

export const machineStatusesSchema = new Schema(
  {
    name: {
      type: String,
      required: true,
    },
    title: {
      type: String,
      required: true,
    },
    customFields: {
      type: Schema.Types.Mixed,
      default: {},
    },
    company: { type: Schema.Types.ObjectId, ref: 'Company' },
    createdBy: { type: Schema.Types.ObjectId, ref: 'User' },
    severity: {
      type: Number,
      required: true,
    },
    tool: [{ type: Schema.Types.ObjectId, ref: 'Tool' }],
    group: [{ type: Schema.Types.ObjectId, ref: 'Tool' }],
    worker: { type: Schema.Types.ObjectId, ref: 'User' },
    workerDepartment: { type: Schema.Types.ObjectId, ref: 'Department' },
    seq: Number,
    frequency: { type: Number, default: 0 },
    mesTitle: String,
    translationKey: String,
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

machineStatusesSchema.plugin(AutoIncrement, {
  inc_field: 'id_num',
  id: 'machineStatus_seq',
});
machineStatusesSchema.index({ id_num: 1 }, { unique: true });

export const MachineStatus: Model<any> = model('MachineStatus', machineStatusesSchema, 'machineStatuses');
export type MachineStatusData = ApiWithIds<InferSchemaType<typeof machineStatusesSchema>>  & {
  company: CompanyData;
  createdBy: UserData;
  tool: ToolData;
  group: ToolData;
  worker: UserData;
  workerDepartment: DepartmentData;
};
