import {Schema, model, Model, InferSchemaType} from 'mongoose';
import { ApiWithIds } from '../common/to-api';
import { CompanyData } from './company';
import { SubscriptionPaymentData } from './subscription-payment';

export const paypalPaymentschema = new Schema({
    company: {type: 'ObjectId', ref: 'Company'},
    subscriptionPayment: {type: 'ObjectId', ref: 'SubscriptionPayment'},
    orderId: String,
    status: String,

});

export const PaypalPayment: Model<any> = model('PaypalPayment', paypalPaymentschema);
export type PaypalPaymentData = ApiWithIds<InferSchemaType<typeof paypalPaymentschema>>  & {
  company: CompanyData;
  subscriptionPayment: SubscriptionPaymentData
};
