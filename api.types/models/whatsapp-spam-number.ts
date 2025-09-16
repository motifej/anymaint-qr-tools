import mongoose, { Schema, model, Model, FlattenMaps, InferSchemaType } from 'mongoose';
import type { ApiWithIds } from '../common/to-api';
const AutoIncrement = require('mongoose-sequence')(mongoose);

export interface IWhatsAppSpamNumber {
  toJSON(): () => FlattenMaps<any> | undefined;
  id_num?: number;
  company?: Schema.Types.ObjectId | string;
  number?: string;
  updatedBy?: Schema.Types.ObjectId | string;
  isDeleted?: boolean;
  createdAt?: Date;
  updatedAt?: Date;
}

interface WhatsAppSpamNumberModel extends Model<IWhatsAppSpamNumber> {}

export const whatsAppSpamNumberSchema = new Schema<IWhatsAppSpamNumber>(
  {
    id_num: Number,
    company: {
      type: Schema.Types.ObjectId,
      ref: 'Company',
      required: true,
    },
    number: {
      type: String,
      required: true,
    },
    isDeleted: { type: Boolean, default: false },
    updatedBy: { type: Schema.Types.ObjectId, ref: 'User' },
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

whatsAppSpamNumberSchema.plugin(AutoIncrement, {
  inc_field: 'id_num',
  id: 'whatsapp_spam_number_seq',
});

whatsAppSpamNumberSchema.index({ id_num: 1 }, { unique: true });

export type WhatsAppSpamNumberData = ApiWithIds<InferSchemaType<typeof whatsAppSpamNumberSchema>>;
export const WhatsAppSpamNumber = model<IWhatsAppSpamNumber, WhatsAppSpamNumberModel>(
  'WhatsAppSpamNumber',
  whatsAppSpamNumberSchema,
);
