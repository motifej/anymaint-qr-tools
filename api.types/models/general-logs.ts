import { Schema, model, Model, InferSchemaType } from 'mongoose';
import { ApiWithIds } from '../common/to-api';
import { CompanyData } from './company';
import { UserData } from './user';
import { MaintenanceData } from './maintenance';
import { ToolData } from './tool';
import { MeasurementData } from './measurement';
import { FileData } from './file';

export const generalLogs = new Schema(
  {
    company: { type: 'ObjectId', ref: 'Company' },
    user: { type: 'ObjectId', ref: 'User' },
    maintenance: { type: 'ObjectId', ref: 'Maintenance' },
    maintenances: [{ type: 'ObjectId', ref: 'Maintenance' }],
    maintenanceIds: [Number],
    tool: { type: 'ObjectId', ref: 'Tool' },
    measurement: { type: 'ObjectId', ref: 'Measurement' },
    oldFile: { type: 'ObjectId', ref: 'File' },
    file: { type: 'ObjectId', ref: 'File' },
    procedure: { type: 'ObjectId', ref: 'Procedure' },
    section: String,
    oldValues: {
      type: Schema.Types.Mixed,
      default: {},
    },
    newValues: {
      type: Schema.Types.Mixed,
      default: {},
    },
    type: String,
    url: String,
    updatedBy: { type: 'ObjectId', ref: 'User' },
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

export const generalLogsSchema = generalLogs;
export const GeneralLogs: Model<any> = model('GeneralLogs', generalLogsSchema, 'generalLogs');
export type GeneralLogsData = ApiWithIds<InferSchemaType<typeof generalLogsSchema>> & {
  company: CompanyData;
  user: UserData;
  maintenance: MaintenanceData;
  tool: ToolData;
  measurement: MeasurementData;
  oldFile: FileData;
  file: FileData;
};
