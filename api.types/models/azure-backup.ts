import mongoose, { Schema, InferSchemaType, Model, PopulatedDoc, FlattenMaps, model } from 'mongoose';
import type { ApiWithIds } from '../common/to-api';
import { ICompany } from '../interfaces/company';
import { CompanyData } from './company';
const AutoIncrement = require('mongoose-sequence')(mongoose);

export interface IAzureBackup {
  toJSON(): () => FlattenMaps<any> | undefined;
  id?: number;
  _id?: string;
  id_num?: number;
  company?: Schema.Types.ObjectId | string | PopulatedDoc<ICompany>;
  fallbackEmail?: string;
  backupTime?: string;
  isProcessInProgress?: boolean;
  accountName?: string;
  accountKey?: string;
  shareName?: string;
  isDeleted?: boolean;
  updatedBy?: Schema.Types.ObjectId | string;
  createdAt?: Date;
  updatedAt?: Date;
}

interface AzureBackupModel extends Model<IAzureBackup> {}

export const azureBackupSchema = new Schema<IAzureBackup>(
  {
    id_num: Number,
    company: {
      type: Schema.Types.ObjectId,
      ref: 'Company',
      required: true,
    },
    fallbackEmail: { type: String },
    backupTime: { type: String },
    isProcessInProgress: { type: Boolean, default: false },
    accountName: { type: String},
    accountKey: { type: String},
    shareName: { type: String },
    updatedBy: { type: Schema.Types.ObjectId, ref: 'User' },
    isDeleted: { type: Boolean, default: false },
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

azureBackupSchema.plugin(AutoIncrement, {
  inc_field: 'id_num',
  id: 'azure_backup_seq',
});

azureBackupSchema.index({ id_num: 1 }, { unique: true });

export type AzureBackupData = ApiWithIds<InferSchemaType<typeof azureBackupSchema>> & {
  company: CompanyData;
};
export const AzureBackup = model<IAzureBackup, AzureBackupModel>('AzureBackup', azureBackupSchema);
