import mongoose, { Schema, model, Model, InferSchemaType } from 'mongoose';
import type { ApiWithIds } from '../common/to-api';
import { CompanyData } from './company';
import { PartData } from './part';
import { SiteData } from './site';
import { UserData } from './user';
const AutoIncrement = require('mongoose-sequence')(mongoose);

const toolParts = new Schema({
  part: { type: 'ObjectId', ref: 'Part' },
  lastUpdated: { type: Date, default: null },
});

export const toolSchema = new Schema(
  {
    company: { type: 'ObjectId', ref: 'Company' },
    name: {
      type: String,
      required: true,
    },
    code: {
      type: String,
    },
    group: {
      type: Schema.Types.ObjectId,
      ref: 'Tool',
    },
    status: {
      type: String,
      default: 'UP',
    },
    image: { type: 'ObjectId', ref: 'File' },
    custom: Object,
    customFields: {
      type: Schema.Types.Mixed,
      default: {},
    },
    isGroup: Boolean,
    isDeleted: {
      type: Boolean,
      default: false,
    },
    zorg_id: Number,
    maintenance: { type: ['ObjectId'], ref: 'Maintenance' },
    priorityOrder: Number,
    site: { type: 'ObjectId', ref: 'Site' },
    critical: {
      type: Boolean,
      default: false,
    },
    safety: {
      type: Boolean,
      default: false,
    },
    lastUpdatedEvent: {
      type: Date,
      default: null,
    },
    parts: {
      type: [toolParts],
      default: [],
    },
    sendTo: [
      {
        type: Schema.Types.ObjectId,
        ref: 'User',
      },
    ],
    drawing: {
      type: Boolean,
      default: false,
    },
    top: Number,
    left: Number,
    height: Number,
    width: Number,
    color: {
      type: String,
      default: '#fff',
    },
    textColor: {
      type: String,
      default: '#000',
    },
    borderColor: {
      type: String,
      default: '#000',
    },
    opacity: {
      type: Number,
      default: 0.8,
    },
    transparent: {
      type: Boolean,
    },
    isTextOnTransparent: {
      type: Boolean,
    },
    hideDataInGraphs: {
      type: Boolean,
      default: false,
    },
    customTable: [
      {
        type: Schema.Types.ObjectId,
        ref: 'Menu',
      },
    ],
    rotate: {
      type: Number,
      default: 0,
    },
    updatedBy: { type: 'ObjectId', ref: 'User' },
    url: String,
    keywords: [{ type: 'ObjectId', ref: 'KeyWord' }],
    isSubSystem: Boolean,
    tool: {
      type: Schema.Types.ObjectId,
      ref: 'Tool',
    },
    qrCode: { type: 'ObjectId', ref: 'File' },
    inventoryParts: [
      {
        type: Schema.Types.ObjectId,
        ref: 'Part',
      },
    ],
    pointers: [
      {
        type: Schema.Types.ObjectId,
        ref: 'Tool',
      },
    ],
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

toolSchema.plugin(AutoIncrement, {
  inc_field: 'id_num',
  id: 'tool_seq',
});
toolSchema.index({ id_num: 1 }, { unique: true });

export type ToolData = ApiWithIds<InferSchemaType<typeof toolSchema>> & {
  company: CompanyData;
  group: ToolData;
  tool: ToolData;
  inventoryParts: [PartData];
  site: SiteData;
  updatedBy: UserData;
};
export const Tool: Model<any> = model('Tool', toolSchema);
