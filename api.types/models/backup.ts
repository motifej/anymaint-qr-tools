import { Schema, InferSchemaType, SchemaTypes, Model, model } from 'mongoose';
import type { ApiWithIds } from '../common/to-api';
import { BACKUP_TYPE } from '../constants/enums/enums';
import { CompanyData } from './company';

export const backupSchema = new Schema({
    company: { type: 'ObjectId', ref: 'Company' },
    date: Date,
    comments: String,
    data: SchemaTypes.Mixed,
    s3Name: String,
    type: {
        type: Number,
        enum: BACKUP_TYPE,
        default: BACKUP_TYPE.REGULAR,
    }
}, { timestamps: true });

export type BackupData = ApiWithIds<InferSchemaType<typeof backupSchema>> & {
  company: CompanyData;
};
export const Backup: Model<any> = model('Backup', backupSchema);
