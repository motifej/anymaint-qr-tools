import mongoose, { Schema, model, Model, InferSchemaType } from 'mongoose';
import { ApiWithIds } from '../common/to-api';
import { CompanyData } from './company';
import { UserData } from './user';
const AutoIncrement = require('mongoose-sequence')(mongoose);

export const fileSchema = new Schema(
  {
    company: { type: 'ObjectId', ref: 'Company' },
    entity: String,
    entityId: { type: 'ObjectID' },
    name: String,
    file: { type: 'ObjectID' },
    deleted: { type: Boolean, default: false },
    isS3: { type: Boolean, default: false },
    s3Name: String,
    isManualUpdated: { type: Boolean, default: false },
    usedForAi: { type: Boolean, default: false },
    comment: String,
    worker: {
      type: 'ObjectId',
      ref: 'User',
    },
    customFields: {
      type: Schema.Types.Mixed,
      default: {},
    },
    seq: Number,
    pinned: { type: Boolean, default: false },
    isQr: Boolean,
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

fileSchema.plugin(AutoIncrement, {
  inc_field: 'id_num',
  id: 'file_seq',
});
fileSchema.index({ id_num: 1 }, { unique: true });

export const File: Model<any> = model('File', fileSchema);
export type FileData = ApiWithIds<InferSchemaType<typeof fileSchema>> & {
  company: CompanyData;
  worker: UserData;
};
