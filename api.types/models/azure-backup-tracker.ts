import mongoose, { Schema, InferSchemaType, Model, FlattenMaps, model } from 'mongoose';
import type { ApiWithIds } from '../common/to-api';
import { AZURE_BACKUP_TYPE } from '../constants/enums/enums';
import { CompanyData } from './company';
const AutoIncrement = require('mongoose-sequence')(mongoose);

export interface IAzureBackupTracker {
  toJSON(): () => FlattenMaps<any> | undefined;
  id?: number;
  _id?: string;
  id_num?: number;
  company?: Schema.Types.ObjectId | string;
  azureBackup?: Schema.Types.ObjectId | string;
  succeeded?: boolean;
  failed?: boolean;
  message?: string;
  mailSent?: boolean;
  emails?: string;
  fileName?: string;
  type?: AZURE_BACKUP_TYPE;
  createdAt?: Date;
  updatedAt?: Date;
}

interface AzureBackupTrackerModel extends Model<IAzureBackupTracker> {}

export const azureBackupTrackerSchema = new Schema<IAzureBackupTracker>(
  {
    id_num: Number,
    company: {
      type: Schema.Types.ObjectId,
      ref: 'Company',
      required: true,
    },
    azureBackup: {
      type: Schema.Types.ObjectId,
      ref: 'AzureBackup',
      required: true,
    },
    succeeded: { type: Boolean, default: false },
    failed: { type: Boolean, default: false },
    message: { type: String },
    mailSent: { type: Boolean, default: false },
    emails: { type: String },
    fileName: { type: String },
    type: {
      type: String,
      enum: AZURE_BACKUP_TYPE,
    },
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

azureBackupTrackerSchema.plugin(AutoIncrement, {
  inc_field: 'id_num',
  id: 'azure_backup_tracker_seq',
});

azureBackupTrackerSchema.index({ id_num: 1 }, { unique: true });

export type AzureBackupTrackerData = ApiWithIds<InferSchemaType<typeof azureBackupTrackerSchema>>& {
  company: CompanyData;
};
export const AzureBackupTracker = model<IAzureBackupTracker, AzureBackupTrackerModel>(
  'AzureBackupTracker',
  azureBackupTrackerSchema,
);
