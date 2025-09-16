import mongoose, { Schema, model, Model, FlattenMaps, InferSchemaType } from "mongoose";
import sequence from "mongoose-sequence";
import { ApiWithIds } from "../common/to-api";
const AutoIncrement = sequence(mongoose);

export interface IKeyword {
  toJSON(): () => FlattenMaps<unknown> | undefined;
  _id?: string;
  id?: string;
  id_num?: number;
  name?: string;
  examples?: string;
  default?: boolean;
  seq?: number;
  isDeleted?: boolean;
  createdAt?: Date;
  updatedAt?: Date;
}

export const keywordSchema = new Schema<IKeyword>(
  {
    name: String,
    examples: String,
    default: Boolean,
    seq: Number,
    isDeleted: { type: Boolean, default: false },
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
  }
);

keywordSchema.plugin(AutoIncrement, {
  inc_field: "id_num",
  id: "keyswords_seq",
});
keywordSchema.index({ id_num: 1 }, { unique: true });

export const KeyWord: Model<IKeyword> = model<IKeyword>("KeyWord", keywordSchema);
export type KeywordData = ApiWithIds<InferSchemaType<typeof keywordSchema>>;
