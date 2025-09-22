import mongoose, { Schema, model, Model, InferSchemaType } from 'mongoose';
import { ApiWithIds } from '../common/to-api';
import { CompanyData } from './company';
import { PartData } from './part';
import { ToolData } from './tool';
import { EventData } from './event';
import { MeasurementResultData } from './measurement-result';
import { UserData } from './user';
const AutoIncrement = require('mongoose-sequence')(mongoose);


export const transactionSchema = new Schema({
    company: { type: 'ObjectId', ref: 'Company' },
    part: { type: 'ObjectId', ref: 'Part' },
    tool: { type: 'ObjectId', ref: 'Tool' },
    event: { type: 'ObjectId', ref: 'Event' },
    measurementResult: { type: 'ObjectId', ref: 'MeasurementResult' },
    partId: String,
    catalogNumber: String,
    name: String,
    stockQuantity: Number,
    oldStockQuantity: Number,
    changeStockQuantity: Number,
    updatedOn: Date,
    updatedBy: { type: 'ObjectId', ref: 'User' },
    minimalQuantity: Number,
    units: String,
    moveKind: String,
    warehouseName: String,
    shelf: String,
    fatherId: String,
    fatherName: String,
    customFields: {
        type: Schema.Types.Mixed,
        default: {}
    }, transactionId: Number,

}, { timestamps: true });

transactionSchema.plugin(AutoIncrement, {
    inc_field: 'id_num',
    id: 'transaction_seq',
});
transactionSchema.index({ id_num: 1 }, { unique: true });

export const Transaction: Model<any> = model('Transaction', transactionSchema);
export type TransactionData = ApiWithIds<InferSchemaType<typeof transactionSchema>> & {
    company: CompanyData;
    part: PartData;
    tool: ToolData;
    event: EventData;
    measurementResult: MeasurementResultData;
    updatedBy: UserData;
};
