import { Types } from 'mongoose';

type MongooseObjectId = Types.ObjectId;
type MongooseDate = Date;

export type ToApi<T> = {
  [K in keyof T]: T[K] extends MongooseObjectId
    ? string
    : T[K] extends MongooseDate
    ? string
    : T[K] extends (infer U)[]
    ? U extends MongooseObjectId
      ? string[]
      : U extends MongooseDate
      ? string[]
      : ToApi<U>[]
    : T[K] extends object
    ? ToApi<T[K]>
    : T[K];
};

export type ApiWithIds<T> = ToApi<T> & { _id: string; id_num?: number };
