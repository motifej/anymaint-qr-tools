import mongoose, { Schema, model, Model, PopulatedDoc, FlattenMaps, InferSchemaType } from 'mongoose';
import type { ApiWithIds } from '../common/to-api';
import { IMeasurement, MeasurementData, formulaSchema } from './measurement';
import { MEASUREMENT_STATUS, MEASUREMENT_TYPE } from '../constants/enums/enums';
import { IMeasurementResult, MeasurementResultData } from './measurement-result';
import { CompanyData } from './company';
import { UserData } from './user';
const AutoIncrement = require('mongoose-sequence')(mongoose);

export interface IMeasurementResultLog {
  toJSON(): () => FlattenMaps<any> | undefined;
  _id?: string;
  id?: string;
  id_num?: number;
  company?: Schema.Types.ObjectId | string;
  measurement?: Schema.Types.ObjectId | string | PopulatedDoc<IMeasurement>;
  data?: IMeasurementResult | null;
  type?: string;
  updatedBy?: Schema.Types.ObjectId | string;
  createdAt?: Date;
  updatedAt?: Date;
}

interface MeasurementResultLogModel extends Model<IMeasurementResultLog> {}

export const measurementResultLogSchema = new Schema<IMeasurementResultLog>(
  {
    id_num: Number,
    company: {
      type: Schema.Types.ObjectId,
      ref: 'Company',
      required: true,
    },
    measurement: {
      type: Schema.Types.ObjectId,
      ref: 'Measurement',
      required: true,
    },
    data: {
      id_num: Number,
      company: {
        type: Schema.Types.ObjectId,
        ref: 'Company',
      },
      tool: {
        type: Schema.Types.ObjectId,
        ref: 'Tool',
      },
      measurement: {
        type: Schema.Types.ObjectId,
        ref: 'Measurement',
      },
      time: {
        type: String,
      },
      date: {
        type: Date,
      },
      value: {
        type: Number,
      },
      measuredValue: {
        type: Number,
      },
      userAddedValue: {
        type: Number,
      },
      status: {
        type: Number,
        enum: MEASUREMENT_STATUS,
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
    type: {
      type: String,
    },
    updatedBy: {
      type: Schema.Types.ObjectId,
      ref: 'User',
    },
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

measurementResultLogSchema.plugin(AutoIncrement, {
  inc_field: 'id_num',
  id: 'measurement_result_log_seq',
});

measurementResultLogSchema.index({ id_num: 1 }, { unique: true });

export type MeasurementResultLogData = ApiWithIds<InferSchemaType<typeof measurementResultLogSchema>> & {
  company: CompanyData;
  measurement: MeasurementData;
  data: MeasurementResultData;
  updatedBy: UserData;
};
export const MeasurementResultLog = model<IMeasurementResultLog, MeasurementResultLogModel>('MeasurementResultLog', measurementResultLogSchema);
