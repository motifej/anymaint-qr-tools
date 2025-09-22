import mongoose, { Schema, model, Model, PopulatedDoc, FlattenMaps, InferSchemaType } from 'mongoose';
import type { ApiWithIds } from '../common/to-api';
import { IMeasurement, IMeasurementFormula, MeasurementData, formulaSchema } from './measurement';
import { MEASUREMENT_STATUS, MEASUREMENT_TYPE } from '../constants/enums/enums';
import { IPart } from './part';
import { IUnit } from './unit';
import { CompanyData } from './company';
import { ToolData } from './tool';
import { UserData } from './user';
const AutoIncrement = require('mongoose-sequence')(mongoose);

export interface IMeasurementResult {
  toJSON(): () => FlattenMaps<any> | undefined;
  _id?: string;
  id?: string;
  id_num?: number;
  company?: Schema.Types.ObjectId | string;
  tool?: Schema.Types.ObjectId | string;
  measurement?: Schema.Types.ObjectId | string | PopulatedDoc<IMeasurement>;
  time?: string;
  date?: Date;
  measuredValue?: number;
  value?: number;
  userAddedValue?: number;
  status?: MEASUREMENT_STATUS;
  user?: Schema.Types.ObjectId | string | null;
  comment?: string;
  type?: MEASUREMENT_TYPE;
  isResponseRequired?: boolean;
  childMeasurementResult?: Schema.Types.ObjectId | string | PopulatedDoc<IMeasurementResult>;
  parentMeasurementResult?: Schema.Types.ObjectId | string | PopulatedDoc<IMeasurementResult>;
  material?: {
    part?: Schema.Types.ObjectId | string | PopulatedDoc<IPart>;
    name?: string;
    amount?: number;
    batch?: string;
    result?: number;
    formulaType?: number;
  } | null;
  formula?: IMeasurementFormula[];
  measuredFormula?: IMeasurementFormula[];
  reMeasurementType?: number;
  isOutOfLclUcl?: boolean;
  event?: Schema.Types.ObjectId | string | null;
  actionUnit?: Schema.Types.ObjectId | string | PopulatedDoc<IUnit> | null;
  isDeleted?: boolean;
  createdAt?: Date;
  updatedAt?: Date;
}

interface MeasurementResultModel extends Model<IMeasurementResult> {}

export const measurementResultSchema = new Schema<IMeasurementResult>(
  {
    id_num: Number,
    company: {
      type: Schema.Types.ObjectId,
      ref: 'Company',
      required: true,
    },
    tool: {
      type: Schema.Types.ObjectId,
      ref: 'Tool',
      required: true,
    },
    measurement: {
      type: Schema.Types.ObjectId,
      ref: 'Measurement',
      required: true,
    },
    time: {
      type: String,
      required: true,
    },
    date: {
      type: Date,
      required: true,
    },
    value: {
      type: Number,
    },
    measuredValue: {
      type: Number,
    },
    userAddedValue: Number,
    status: {
      type: Number,
      enum: MEASUREMENT_STATUS,
      required: true,
    },
    user: {
      type: Schema.Types.ObjectId,
      ref: 'User',
    },
    comment: {
      type: String,
    },
    type: {
      type: String,
      enum: MEASUREMENT_TYPE,
      default: MEASUREMENT_TYPE.AUTO_SCHEDULED,
    },
    isResponseRequired: {
      type: Boolean,
      default: false,
    },
    childMeasurementResult: {
      type: Schema.Types.ObjectId,
      ref: 'MeasurementResult',
    },
    parentMeasurementResult: {
      type: Schema.Types.ObjectId,
      ref: 'MeasurementResult',
    },
    material: {
      part: {
        type: Schema.Types.ObjectId,
        ref: 'Part',
      },
      name: {
        type: String,
      },
      amount: {
        type: Number,
      },
      batch: {
        type: String,
      },
      result: {
        type: Number,
      },
      formulaType: {
        type: Number,
      },
    },
    formula: {
      type: [formulaSchema],
      default: [],
    },
    measuredFormula: {
      type: [formulaSchema],
      default: [],
    },
    reMeasurementType: {
      type: Number,
    },
    isOutOfLclUcl: {
      type: Boolean,
      default: false,
    },
    event: {
      type: Schema.Types.ObjectId,
      ref: 'Event',
    },
    actionUnit: {
      type: Schema.Types.ObjectId,
      ref: 'Unit',
    },
    isDeleted: { type: Boolean, default: false },
  },
  {
    timestamps: true,
    toJSON: {
      virtuals: false,
    },
    versionKey: false,
    toObject: { virtuals: true },
  },
);

measurementResultSchema.plugin(AutoIncrement, {
  inc_field: 'id_num',
  id: 'measurement_result_seq',
});

measurementResultSchema.index({ id_num: 1 }, { unique: true });

export type MeasurementResultData = ApiWithIds<InferSchemaType<typeof measurementResultSchema>>  & {
  company: CompanyData;
  tool: ToolData;
  measurement: MeasurementData;
  user: UserData;
};
export const MeasurementResult = model<IMeasurementResult, MeasurementResultModel>('MeasurementResult', measurementResultSchema);
