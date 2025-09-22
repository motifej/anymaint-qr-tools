import mongoose, { Schema, model, Model, PopulatedDoc, FlattenMaps, InferSchemaType } from 'mongoose';
import type { ApiWithIds } from '../common/to-api';
import { DataFormatData, IDataFormat } from './data-format';
import {
  FORMULA_MEASUREMENT_TYPE,
  FUNCTION_TYPE,
  LSL_KIND,
  MEASUREMENT_EDIT_TYPE,
  MEASUREMENT_TYPE,
  USL_KIND,
} from '../constants/enums/enums';
import { IUnit, UnitData } from './unit';
import { IPart } from './part';
import { CompanyData } from './company';
import { ToolData } from './tool';
import { UserData } from './user';
const AutoIncrement = require('mongoose-sequence')(mongoose);

export const measurementFrequencies = [30, 60, 90, 120, 150, 180, 210, 240, 480, 1440, 2880, 7200, 10080, 20160];

export interface IMeasurementFormula {
  text?: string | null;
  function?: FUNCTION_TYPE | null;
  measurement?: FORMULA_MEASUREMENT_TYPE | null;
}

export interface IMeasurement {
  toJSON(): () => FlattenMaps<any> | undefined;
  _id?: string;
  id_num?: number;
  company?: Schema.Types.ObjectId | string;
  tool?: Schema.Types.ObjectId | string;
  name?: string;
  target?: number;
  frequency?: number;
  lslKind: LSL_KIND;
  lsl: number;
  uslKind: USL_KIND;
  usl: number;
  lclKind: LSL_KIND;
  lcl: number;
  uclKind: USL_KIND;
  ucl: number;
  unit?: Schema.Types.ObjectId | string | PopulatedDoc<IUnit> | null;
  format?: Schema.Types.ObjectId | string | PopulatedDoc<IDataFormat> | null;
  comment?: string;
  editHours?: string;
  mandatory?: boolean;
  type?: MEASUREMENT_TYPE;
  formula?: IMeasurementFormula[];
  secondFormula?: IMeasurementFormula[];
  measuredFormula?: IMeasurementFormula[];
  isReMeasurementRequiredOnOutOfTarget?: boolean;
  isReMeasurementRequiredOnOutOfSpec?: boolean;
  isOpenEventFmOnOutOfSpec?: boolean;
  isResponseRequired?: boolean;
  inventoryForFirstActionWithMaterial?: Schema.Types.ObjectId | string | PopulatedDoc<IPart> | null;
  inventoryForSecondActionWithMaterial?: Schema.Types.ObjectId | string | PopulatedDoc<IPart> | null;
  firstActionUnit?: Schema.Types.ObjectId | string | PopulatedDoc<IUnit> | null;
  secondActionUnit?: Schema.Types.ObjectId | string | PopulatedDoc<IUnit> | null;
  updatedBy?: Schema.Types.ObjectId | string;
  isDeleted?: boolean;
  createdAt?: Date;
  updatedAt?: Date;
}

interface MeasurementModel extends Model<IMeasurement> {}

export const formulaSchema = new Schema(
  {
    text: String,
    function: {
      type: String,
      enum: [...Object.values(FUNCTION_TYPE), null],
      isNullable: true,
    },
    measurement: {
      type: String,
      enum: [...Object.values(FORMULA_MEASUREMENT_TYPE), null],
      isNullable: true,
    },
  },
  { _id: false },
);

export const measurementSchema = new Schema<IMeasurement>(
  {
    id_num: Number,
    company: {
      type: Schema.Types.ObjectId,
      ref: 'Company',
      required: true,
    },
    name: {
      type: String,
      default: 'pH',
    },
    tool: {
      type: Schema.Types.ObjectId,
      ref: 'Tool',
      required: true,
    },
    target: {
      type: Number,
    },
    frequency: {
      type: Number,
      enum: measurementFrequencies,
    },
    lslKind: {
      type: String,
      enum: [LSL_KIND.GREATER, LSL_KIND.GREATER_EQUAL, null],
    },
    lsl: {
      type: Number,
    },
    uslKind: {
      type: String,
      enum: [USL_KIND.LESSER, USL_KIND.LESSER_EQUAL, null],
    },
    usl: {
      type: Number,
    },
    lclKind: {
      type: String,
      enum: [LSL_KIND.GREATER, LSL_KIND.GREATER_EQUAL, null],
    },
    lcl: {
      type: Number,
    },
    uclKind: {
      type: String,
      enum: [USL_KIND.LESSER, USL_KIND.LESSER_EQUAL, null],
    },
    ucl: {
      type: Number,
    },
    unit: {
      type: Schema.Types.ObjectId,
      ref: 'Unit',
    },
    format: {
      type: Schema.Types.ObjectId,
      ref: 'DataFormat',
    },
    comment: {
      type: String,
    },
    editHours: {
      type: String,
      default: MEASUREMENT_EDIT_TYPE.NO_LIMIT,
    },
    mandatory: {
      type: Boolean,
      default: false,
    },
    type: {
      type: String,
      enum: MEASUREMENT_TYPE,
      default: MEASUREMENT_TYPE.AUTO_SCHEDULED,
    },
    formula: {
      type: [formulaSchema],
      default: [],
    },
    secondFormula: {
      type: [formulaSchema],
      default: [],
    },
    measuredFormula: {
      type: [formulaSchema],
      default: [],
    },
    isReMeasurementRequiredOnOutOfTarget: {
      type: Boolean,
      default: false,
    },
    isReMeasurementRequiredOnOutOfSpec: {
      type: Boolean,
      default: false,
    },
    isOpenEventFmOnOutOfSpec: {
      type: Boolean,
      default: false,
    },
    isResponseRequired: {
      type: Boolean,
      default: false,
    },
    inventoryForFirstActionWithMaterial: {
      type: Schema.Types.ObjectId,
      ref: 'Part',
    },
    inventoryForSecondActionWithMaterial: {
      type: Schema.Types.ObjectId,
      ref: 'Part',
    },
    firstActionUnit: {
      type: Schema.Types.ObjectId,
      ref: 'Unit',
    },
    secondActionUnit: {
      type: Schema.Types.ObjectId,
      ref: 'Unit',
    },
    isDeleted: { type: Boolean, default: false },
    updatedBy: { type: Schema.Types.ObjectId, ref: 'User' },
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

measurementSchema.plugin(AutoIncrement, {
  inc_field: 'id_num',
  id: 'measurement_seq',
});

measurementSchema.index({ id_num: 1 }, { unique: true });

export type MeasurementData = ApiWithIds<InferSchemaType<typeof measurementSchema>> & {
  company: CompanyData;
  tool: ToolData;
  unit: UnitData;
  format: DataFormatData;
  updatedBy: UserData;
};
export const Measurement = model<IMeasurement, MeasurementModel>('Measurement', measurementSchema);
