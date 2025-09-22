import mongoose, { Schema, Model, PopulatedDoc, InferSchemaType, model } from "mongoose";
import type { ApiWithIds } from "../common/to-api";
const AutoIncrement = require("mongoose-sequence")(mongoose);
import { ICompany } from "../interfaces/company";
import { IUser } from "../interfaces/user";
import { CompanyData } from "./company";

export interface IBackupS3 {
  _id?: Schema.Types.ObjectId | string;
  id?: string;
  id_num?: number;
  company?: Schema.Types.ObjectId | string | PopulatedDoc<ICompany>;
  user?: Schema.Types.ObjectId | string | PopulatedDoc<IUser>;
  otp?: string,
  isDownloaded?: boolean;
  downloadedAt?: Date;
  filePath?: string;
  createdAt?: Date;
  updatedAt?: Date;
}

interface BackupS3Model extends Model<IBackupS3> { }

export const backupS3Schema = new Schema<IBackupS3>(
  {
    id_num: Number,
    company: { type: Schema.Types.ObjectId, ref: "Company" },
    user: { type: Schema.Types.ObjectId, ref: "User" },
    otp: String,
    isDownloaded: Boolean,
    downloadedAt: Date,
    filePath: String,
  },
  { timestamps: true }
);

backupS3Schema.plugin(AutoIncrement, {
  inc_field: "id_num",
  id: "backup_s3_seq",
});
backupS3Schema.index({ id_num: 1 }, { unique: true });

export type BackupS3Data = ApiWithIds<InferSchemaType<typeof backupS3Schema>> & {
  company: CompanyData;
};
export const BackupS3 = model<IBackupS3, BackupS3Model>("BackupS3", backupS3Schema);
