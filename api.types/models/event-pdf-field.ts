import { type Model, Schema, InferSchemaType, model } from 'mongoose';
import type { ApiWithIds } from '../common/to-api';
import { Company, CompanyData } from './company';

export enum IEventPdfType {
  FM = 'fm',
  PM = 'pm',
}

interface IEventPdfField {
  company?: string | Schema.Types.ObjectId;
  type?: IEventPdfType;
  fields?: string[];
  partFields?: string[];
  createdAt?: Date;
  updatedAt?: Date;
  headerImage?: string;
  approverFields?: string[];
  qaApproverFields?: string[];
  displayPartsUnit?: boolean;
  displayApprovers?: boolean;
}

interface EventPdfFieldModel extends Model<IEventPdfField> {}

/**
 * Schema of event pdf field
 */
export const eventPdfFieldSchema = new Schema<IEventPdfField>(
  {
    company: { type: Schema.Types.ObjectId, ref: Company },
    type: { type: String, enum: IEventPdfType },
    fields: { type: [String], default: [] },
    partFields: { type: [String], default: [] },
    headerImage: { type: String },
    approverFields: { type: [String], default: [] },
    qaApproverFields: { type: [String], default: [] },
    displayPartsUnit: { type: Boolean, default: true },
    displayApprovers: { type: Boolean, default: true },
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
    versionKey: false,
  },
);

export type EventPdfFieldData = ApiWithIds<InferSchemaType<typeof eventPdfFieldSchema>> & {
  company: CompanyData;
};
export const EventPdfField = model<IEventPdfField, EventPdfFieldModel>('EventPdfField', eventPdfFieldSchema);
