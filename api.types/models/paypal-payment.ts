import {Schema, model, Model, InferSchemaType} from 'mongoose';
import { ApiWithIds } from '../common/to-api';

export const paypalPaymentschema = new Schema({
    company: {type: 'ObjectId', ref: 'Company'},
    subscriptionPayment: {type: 'ObjectId', ref: 'SubscriptionPayment'},
    orderId: String,
    status: String,

});

export const PaypalPayment: Model<any> = model('PaypalPayment', paypalPaymentschema);
export type PaypalPaymentData = ApiWithIds<InferSchemaType<typeof paypalPaymentschema>>;

