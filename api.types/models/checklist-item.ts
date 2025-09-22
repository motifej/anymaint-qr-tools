import mongoose, { Schema, InferSchemaType, Model, model } from 'mongoose';
import type { ApiWithIds } from '../common/to-api';
import { CHECKLIST_TYPE } from '../constants/enums/enums';
import { CompanyData } from './company';
import { ToolData } from './tool';
const AutoIncrement = require('mongoose-sequence')(mongoose);

export const checklistItemSchema = new Schema(
  {
    company: { type: 'ObjectId', ref: 'Company' },
    name: {
      type: String,
      required: true,
    },
    description: String,
    image: { type: 'ObjectId', ref: 'File' },
    link: String,
    procedure: {
      type: [{ type: 'ObjectId', ref: 'Procedure' }],
      default: [],
      isNullable: false,
    },
    procedureName: String,
    tool: { type: 'ObjectId', ref: 'Tool' },
    group: { type: 'ObjectId', ref: 'Tool' },
    taskKind: String,
    taskType: {
      type: String,
      enum: [...Object.values(CHECKLIST_TYPE), null],
      default: CHECKLIST_TYPE.CHECKLIST,
    },
    taskTypeValue: String,
    must: {
      type: Boolean,
      default: false,
    },
    seq: Number,
    workTime: Number,
    isDeleted: { type: Boolean, default: false },
    openOnItself: { type: Boolean, default: false },
    twoSignature: {
      type: Boolean,
      default: false,
    },
    chapter: { type: 'ObjectId', ref: 'ChecklistItem' },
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

checklistItemSchema.plugin(AutoIncrement, {
  inc_field: 'id_num',
  id: 'checklistItem_seq',
});

checklistItemSchema.index({ id_num: 1 }, { unique: true });

export type ChecklistItemData = ApiWithIds<InferSchemaType<typeof checklistItemSchema>> & {
  company: CompanyData;
  tool: ToolData;
  group: ToolData;
};
export const ChecklistItem: Model<any> = model('ChecklistItem', checklistItemSchema);
