import { Schema, model, Model, InferSchemaType } from 'mongoose';
import uniqueValidator from 'mongoose-unique-validator';
import { ApiWithIds } from '../common/to-api';
import { CompanyData } from './company';

export const customFieldSchema = new Schema({
    company: { type: 'ObjectId', ref: 'Company' },
    table: {
        type: String,
        required: true
    },
    name: {
        type: String,
        required: true,
    },
    label: {
        type: String,
        required: true
    },
    type: {
        type: String,
        required: true,
        default: "textbox"
    },
    sectionName: {
        type: String,
    },
    fieldName: {
        type: String,
    },
    multipleSelection: {
        type: Boolean,
        default: false
    },
    required: {
        type: Boolean,
        default: false
    },
    hide: {
        type: Boolean,
        default: false
    },
    options: {
        type: Schema.Types.Mixed,
        default: {}
    },
    rules: {
        type: Schema.Types.Mixed,
        default: null
    },
    chartDataType: {
        type: String,
        default: null
    },
    dontPresentOnModal: {
        type: Boolean,
        default: false
    },
    preventEditOnModal: {
        type: Boolean,
        default: false
    },
    isRegularColumn: {
        type: Boolean,
        default: false
    },
    displayOnBothModal: {
        type: Boolean,
        default: false
    },
    sendWhatsAppTo: {
        type: Boolean,
        default: false
    },
    translationKey: String,
}, { timestamps: { createdAt: true } });
customFieldSchema.plugin(uniqueValidator);
export const CustomField: Model<any> = model('CustomField', customFieldSchema);

export type CustomFieldData = ApiWithIds<InferSchemaType<typeof customFieldSchema>> & {
    company: CompanyData;
};
