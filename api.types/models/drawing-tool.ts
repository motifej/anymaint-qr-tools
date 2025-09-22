import { Schema, InferSchemaType, Model, FlattenMaps, model } from 'mongoose';
import type { ApiWithIds } from '../common/to-api';
import { CompanyData } from './company';
import { ToolData } from './tool';

export interface IDrawingTool {
  toJSON(): () => FlattenMaps<any> | undefined;
  _id?: string;
  id?: string;
  company?: Schema.Types.ObjectId | string;
  group?: Schema.Types.ObjectId | string;
  tool?: Schema.Types.ObjectId | string;
  top?: number;
  left?: number;
  height?: number;
  width?: number;
  color?: string;
  textColor?: string;
  borderColor?: string;
  opacity?: number;
  transparent?: boolean;
  isTextOnTransparent?: boolean;
  createdAt?: Date;
  updatedAt?: Date;
}

interface DrawingToolModel extends Model<IDrawingTool> {}

export const drawingToolSchema = new Schema<IDrawingTool>(
  {
    company: { type: Schema.Types.ObjectId, ref: 'Company' },
    group: { type: Schema.Types.ObjectId, ref: 'Tool' },
    tool: { type: Schema.Types.ObjectId, ref: 'Tool' },
    top: Number,
    left: Number,
    height: Number,
    width: Number,
    color: {
      type: String,
      default: '#fff',
    },
    textColor: {
      type: String,
      default: '#000',
    },
    borderColor: {
      type: String,
      default: '#000',
    },
    opacity: {
      type: Number,
      default: 0.8,
    },
    transparent: {
      type: Boolean,
    },
    isTextOnTransparent: {
      type: Boolean,
    },
  },
  {
    timestamps: true,
    toJSON: {
      virtuals: false,
      transform(doc, ret) {
        delete ret.id;
      },
    },
    toObject: { virtuals: true },
  },
);

export type DrawingToolData = ApiWithIds<InferSchemaType<typeof drawingToolSchema>> & {
  company: CompanyData;
  group: ToolData;
  tool: ToolData;
};
export const DrawingTool = model<IDrawingTool, DrawingToolModel>('DrawingTool', drawingToolSchema);
