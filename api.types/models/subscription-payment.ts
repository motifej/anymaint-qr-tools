import {Schema, model, Model, InferSchemaType} from 'mongoose';
import type { ApiWithIds } from '../common/to-api';
import { CompanyData } from './company';

export const subscriptionPaymentSchema = new Schema({
    company: {type: 'ObjectId', ref: 'Company'},
    plan: String,
    period: String,
    startDate: Date,
    paymentDate: Date,
    nextPaymentDate: Date,
    lastPaymentDate: Date,
    endDate: Date,
    regularUsers: Number,
    failureReportUsers: Number,
    amount: Number,
    comments: String,
    details: String,
    paypalSubscriptionId: String,
    paypalSubscriptionStatus: {
        type: String,
        default: ""
    },
    previousPaypalSubscriptionId: {
        type: Array,
        default: []
    }
});

export type SubscriptionPaymentData = ApiWithIds<InferSchemaType<typeof subscriptionPaymentSchema>> & {
  company: CompanyData;
};
export const SubscriptionPayment: Model<any> = model('SubscriptionPayment', subscriptionPaymentSchema);
