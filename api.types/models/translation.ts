import mongoose, { Schema, model, Model, InferSchemaType } from 'mongoose';
import { ApiWithIds } from '../common/to-api';
import { CompanyData } from './company';
const AutoIncrement = require('mongoose-sequence')(mongoose);

export const translationSchema = new Schema(
  {
    company: { type: 'ObjectId', ref: 'Company' },
    name: String,
    rtl: Boolean,
    comments: String,
    data: {
      type: 'Mixed',
      default: {},
    },
    seq: Number,
  },
  { timestamps: true, toJSON: { virtuals: true }, toObject: { virtuals: true } },
);

translationSchema.plugin(AutoIncrement, {
  inc_field: 'id_num',
  id: 'translation_seq',
});
translationSchema.index({ id_num: 1 }, { unique: true });
translationSchema.index({ company: 1, name:1 }, { unique: true });

export const Translation: Model<any> = model('Translation', translationSchema);
export type TranslationData = ApiWithIds<InferSchemaType<typeof translationSchema>> & {
    company: CompanyData;
};
