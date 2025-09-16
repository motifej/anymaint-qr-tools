import mongoose, { Schema, model, Model, InferSchemaType } from 'mongoose';
import { ApiWithIds } from '../common/to-api';
const AutoIncrement = require('mongoose-sequence')(mongoose)

export const translationCorrectionSchema = new Schema({
  input: String,
  translation: String,
  isDeleted: { type: Boolean, default: false },
  seq: Number,
}, { timestamps: true, toJSON: { virtuals: true }, toObject: { virtuals: true } });

translationCorrectionSchema.plugin(AutoIncrement, {
  inc_field: 'id_num',
  id: 'translation_correction_seq',
});
translationCorrectionSchema.index({ id_num: 1 }, { unique: true });

export const TranslationCorrection: Model<any> = model('TranslationCorrection', translationCorrectionSchema);
export type TranslationCorrectionData = ApiWithIds<InferSchemaType<typeof translationCorrectionSchema>>;
