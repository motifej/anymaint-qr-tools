import mongoose, { Schema, model, Model, InferSchemaType } from 'mongoose';
import { ApiWithIds } from '../common/to-api';
import { CompanyData } from './company';
import { ChecklistItemData } from './checklist-item';
import { ToolData } from './tool';
import { EventData } from './event';
import { UserData } from './user';
const AutoIncrement = require('mongoose-sequence')(mongoose);

export const taskTransactionSchema = new Schema(
  {
    company: { type: 'ObjectId', ref: 'Company' },
    task: { type: 'ObjectId', ref: 'ChecklistItem' },
    tool: { type: 'ObjectId', ref: 'Tool' },
    event: { type: 'ObjectId', ref: 'Event' },
    seq: Number,
    worker: { type: 'ObjectId', ref: 'User' },
    user: { type: 'ObjectId', ref: 'User' },
    transactionValue: { type: String, default: null },
    isCompleted: { type: Boolean, default: false },
    comment: String,
    attachments: [{ type: 'ObjectId', ref: 'File' }],
    completedAt: Date,
  },
  { timestamps: true },
);

taskTransactionSchema.plugin(AutoIncrement, {
  inc_field: 'id_num',
  id: 'task_transaction_seq',
});
taskTransactionSchema.index({ id_num: 1 }, { unique: true });

export const TaskTransaction: Model<any> = model('TaskTransaction', taskTransactionSchema, 'taskTransactions');
export type TaskTransactionData = ApiWithIds<InferSchemaType<typeof taskTransactionSchema>> & {
  company: CompanyData;
  task: ChecklistItemData;
  tool: ToolData;
  event: EventData;
  worker: UserData;
  user: UserData;
};
