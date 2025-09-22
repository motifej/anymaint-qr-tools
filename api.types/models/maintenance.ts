import mongoose, { Schema, model, Model, InferSchemaType } from 'mongoose';
import uniqueValidator from 'mongoose-unique-validator';
import { ApiWithIds } from '../common/to-api';
import { CompanyData } from './company';
import { ToolData } from './tool';
import { MaintenanceTypeData } from './maintenance-type';
import { UserData } from './user';
import { DepartmentData } from './department';
const AutoIncrement = require('mongoose-sequence')(mongoose);

export const maintenanceSchema = new Schema(
  {
    company: { type: Schema.Types.ObjectId, ref: 'Company', required: true },
    name: String,
    tool: { type: Schema.Types.ObjectId, ref: 'Tool', required: true },
    type: { type: Schema.Types.ObjectId, ref: 'MaintenanceType', required: true },
    period: { type: Number, default: 0 },
    grayLine: Number,
    redLine: Number,
    notifyBefore: Number,
    worker: { type: Schema.Types.ObjectId, ref: 'User' },
    workerDepartment: { type: Schema.Types.ObjectId, ref: 'Department' },
    file: [
      {
        type: Schema.Types.ObjectId,
        ref: 'File',
      },
    ],
    description: String,
    isDeleted: { type: Boolean, default: false },
    isCompleted: { type: Boolean, default: false },
    dueDate: Date,
    nextPM: Date,
    oldNextPM: Date,
    lastPM: Date,
    isFreeze: { type: Boolean, default: false },
    isAutomaticNextPM: { type: Boolean, default: false },
    automaticNextPMDay: { type: Number, default: 1 },
    customFields: {
      type: Schema.Types.Mixed,
      default: {},
    },
    checklistItems: {
      type: [{ type: Schema.Types.ObjectId, ref: 'ChecklistItem' }],
      default: [],
    },
    procedures: {
      type: [{ type: Schema.Types.ObjectId, ref: 'Procedure' }],
      default: [],
    },
    seq: Number,
    department: { type: Schema.Types.ObjectId, ref: 'Department' },
    maintenanceTime: String,
    isGrayLine: { type: Boolean, default: false },
    isRedLine: { type: Boolean, default: false },
    isPMCalender: { type: Boolean, default: false },
    taskProcedure: { type: Schema.Types.ObjectId, ref: 'Procedure' },
    updatedBy: { type: Schema.Types.ObjectId, ref: 'User' },
    url: String,
    closeAfter: Number,
    isLogNeeded: { type: Boolean, default: false },
    inventoryParts: [
      {
        type: Schema.Types.ObjectId,
        ref: 'Part',
      },
    ],
    measurements: [
      {
        type: Schema.Types.ObjectId,
        ref: 'Measurement',
      },
    ],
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

maintenanceSchema.plugin(uniqueValidator);
maintenanceSchema.plugin(AutoIncrement, {
  inc_field: 'id_num',
  id: 'maintenance_seq',
});
maintenanceSchema.index({ id_num: 1 }, { unique: true });

export const Maintenance: Model<any> = model('Maintenance', maintenanceSchema);
export type MaintenanceData = ApiWithIds<InferSchemaType<typeof maintenanceSchema>>  & {
  company: CompanyData;
  tool: ToolData;
  type: MaintenanceTypeData;
  worker: UserData;
  workerDepartment: DepartmentData;
};
