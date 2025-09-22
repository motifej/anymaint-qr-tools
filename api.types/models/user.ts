import * as bcrypt from 'bcrypt-nodejs';
// FIX: import model from mongoose
import mongoose, { Schema, Model, InferSchemaType, CallbackError, model } from 'mongoose';
import type { ApiWithIds } from "../common/to-api";
import validator from 'validator';
import { CompanyData } from './company';
const AutoIncrement = require('mongoose-sequence')(mongoose);

export const userSchema = new Schema(
  {
    company: { type: 'ObjectId', ref: 'Company' },
    username: {
      type: String,
      lowercase: true,
      required: true,
      trim: true,
    },
    email: {
      type: String,
      required: true,
      validate: {
        // FIX: Wrap validator.isEmail in a function to satisfy Mongoose's validator signature type.
        validator: (value: string) => validator.isEmail(value),
        message: 'Please provide a valid email address',
      },
      trim: true,
    },
    remember: String,
    password: {
      type: String,
      required: true,
    },
    firstName: {
      type: String,
      trim: true,
    },
    lastName: {
      type: String,
      trim: true,
    },
    phone: {
      type: String,
      trim: true,
    },
    picture: String,
    passwordResetToken: String,
    passwordResetExpires: Date,
    noEmailNotification: Boolean,
    dontAssignEvents: {
      type: Boolean,
      default: false,
    },
    roles: [String],
    customFields: {
      type: Schema.Types.Mixed,
      default: {},
    },
    isTemporaryPassword: {
      type: Boolean,
      default: false,
    },
    landingPage: {
      type: String,
      default: 'maintenance',
    },
    dashboard: {
      type: Schema.Types.Mixed,
      default: {
        kpis: [],
        charts: [],
      },
    },
    seq: Number,
    language: String,
    image: { type: 'ObjectId', ref: 'File' },
    department: [
      {
        type: Schema.Types.ObjectId,
        ref: 'Department',
      },
    ],
    dashboardTimePicker: {
      type: Schema.Types.Mixed,
      default: null,
    },
    activeEventTimePicker: {
      type: Schema.Types.Mixed,
      default: null,
    },
    isDeleted: { type: Boolean, default: false },
    isWorker: { type: Boolean, default: false },
    site: [
      {
        type: Schema.Types.ObjectId,
        ref: 'Site',
      },
    ],
    otp: String,
    suspendMessageLogout: { type: Boolean, default: false },
    suspendMessageWorkingHours: { type: Boolean, default: false },
    isLoggedOut: { type: Boolean, default: false },
    columnStates: {
      type: Schema.Types.Mixed,
      default: {},
    },
    updatedBy: { type: 'ObjectId', ref: 'User' },
    url: String,
    blockedForWhatsapp: { type: Boolean, default: false },
    lastLoggedout: Date,
    workShift: String,
  },
  { timestamps: true, toObject: { virtuals: true } },
);

/**
 * Password hash middleware.
 */
userSchema.pre('save', function save(next) {
  // eslint-disable-next-line @typescript-eslint/no-this-alias
  const user = this;
  if (!user.isModified('password')) {
    return next();
  }
  bcrypt.genSalt(10, (err, salt) => {
    if (err) {
      return next(err as CallbackError);
    }
    bcrypt.hash(
      user.get('password').trim(),
      salt,
      () => {},
      (err, hash) => {
        if (err) {
          return next(err as CallbackError);
        }
        user.set('password', hash);
        next();
      },
    );
  });
});

userSchema.plugin(AutoIncrement, {
  inc_field: 'id_num',
  id: 'user_seq',
});

/**
 * Helper method for validating user's password.
 */
userSchema.methods.comparePassword = function comparePassword(
  candidatePassword: string,
  cb: (err: Error, isMatch: boolean) => void,
) {
  bcrypt.compare(candidatePassword, this.password, (err, isMatch) => {
    cb(err, isMatch);
  });
};

userSchema.index({ username: 1 });

userSchema.virtual('displayName').get(function () {
  return `${this.firstName || ''} ${this.lastName || ''} (${this.username})`;
});

userSchema.set('toJSON', {
  virtuals: true,
  transform: (doc: any, obj: any) => {
    delete obj.password;
    delete obj.id;
    return obj;
  },
});
userSchema.index({ id_num: 1 }, { unique: true });

export type UserData = ApiWithIds<InferSchemaType<typeof userSchema>> & {
    company: CompanyData;
    updatedBy: UserData;
};
export const User: Model<any> = model('User', userSchema);
