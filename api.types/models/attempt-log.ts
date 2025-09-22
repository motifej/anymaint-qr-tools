import { InferSchemaType, type Model, Schema, model } from 'mongoose';
import type { ApiWithIds } from '../common/to-api';

interface IAttemptLog {
  request?: any;
  api?: string;
  ip?: string;
  response?: {
    code?: number;
    message?: string;
  };
  createdAt?: Date;
}

interface AttemptLogModel extends Model<IAttemptLog> {}

/**
 * Schema of attempt log
 */
export const attemptLogSchema = new Schema<IAttemptLog>(
  {
    request: Schema.Types.Mixed,
    api: String,
    ip: String,
    response: {
      code: Number,
      message: String,
    },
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

export type AttemptLogData = ApiWithIds<InferSchemaType<typeof attemptLogSchema>>;
export const AttemptLog = model<IAttemptLog, AttemptLogModel>('AttemptLog', attemptLogSchema);
