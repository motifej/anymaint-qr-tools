import { model, type Model, Schema, InferSchemaType } from 'mongoose';
import type { ApiWithIds } from '../common/to-api';

interface IWhatsAppLog {
  contentSid?: string;
  contentVariables?: string;
  functionName?: string;
  smsId?: string;
  createdAt?: Date;
}

interface WhatsAppLogModel extends Model<IWhatsAppLog> {}

/**
 * Schema of attempt log
 */
export const whatsAppLogSchema = new Schema<IWhatsAppLog>(
  {
    contentSid: String,
    contentVariables: String,
    functionName: String,
    smsId: String,
  },
  {
    timestamps: { createdAt: true, updatedAt: false },
    toJSON: {
      virtuals: false,
      transform(doc, ret) {
        // FIX: Cast ret to any to delete virtual id property.
        delete (ret as any).id;
      },
    },
    toObject: { virtuals: true },
    versionKey: false,
  },
);

export type WhatsAppLogData = ApiWithIds<InferSchemaType<typeof whatsAppLogSchema>>;
export const WhatsAppLog = model<IWhatsAppLog, WhatsAppLogModel>('WhatsAppLog', whatsAppLogSchema);
