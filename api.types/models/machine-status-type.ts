import { Schema, model, Model, InferSchemaType } from 'mongoose';
import uniqueValidator from 'mongoose-unique-validator';
import { ApiWithIds } from '../common/to-api';

export const machineStatuseTypesSchema = new Schema({
  name: String,
  severity: Number,
});

machineStatuseTypesSchema.plugin(uniqueValidator);

export const Machine: Model<any> = model(
  'MachineStatusType',
  machineStatuseTypesSchema,
  'machineStatusTypes',
);

export type MachineStatusTypeData = ApiWithIds<InferSchemaType<typeof machineStatuseTypesSchema>>;
