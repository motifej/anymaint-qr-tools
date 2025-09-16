import { Schema, model, Model, InferSchemaType } from 'mongoose';
import { ApiWithIds } from '../common/to-api';

export const optionalFieldsSchema = new Schema({
  table: {
    type: String,
    required: true
  },
  name: {
    type: String,
    required: true,
  },
  type: {
    type: String,
    required: true,
    default: "numeric"
  },
});

export const OptionalField: Model<any> = model('OptionalField', optionalFieldsSchema);
export type OptionalFieldData = ApiWithIds<InferSchemaType<typeof optionalFieldsSchema>>;
