import mongoose, { Schema, model, Model, InferSchemaType } from 'mongoose';
import { EVENT_STATUS } from '../constants/enums/enums';
import { ApiWithIds } from '../common/to-api';
import { ToolData } from './tool';
import { DepartmentData, FileData, MachineStatusData, MaintenanceTypeData, UserData } from '.';
const AutoIncrement = require('mongoose-sequence')(mongoose);

const eventParts = new Schema({
  part: { type: 'ObjectId', ref: 'Part' },
  quantity: { type: Number, default: 0 },
});

const eventChecklist = new Schema({
  checklistItem: { type: 'ObjectId', ref: 'ChecklistItem' },
  completed: { type: Boolean, default: false },
  toolChecked: { type: Boolean, default: false },
  eventChecked: { type: Boolean, default: false },
  value: { type: String, default: null },
  comment: { type: String, default: null },
  attachments: [{ type: 'ObjectId', ref: 'File' }],
  signature: { type: 'ObjectId', ref: 'User' },
});

export const eventSchema = new Schema(
  {
    company: { type: 'ObjectId', ref: 'Company' },
    tool: { type: 'ObjectId', ref: 'Tool' },
    tempPmCalendar: { type: 'ObjectId', ref: 'PmCalendar' },
    machineStatus: { type: 'ObjectId', ref: 'MachineStatus' },
    maintenanceType: { type: 'ObjectId', ref: 'MaintenanceType' },
    start: {
      type: Date,
      default: Date.now,
    },
    finish: Date,
    problemDesc: String,
    solutionDesc: String,
    partsReplaced: String,
    checklist: Object,
    worker: { type: 'ObjectId', ref: 'User' },
    responsiblePerson: { type: 'ObjectId', ref: 'User' },
    responsibleDepartment: { type: 'ObjectId', ref: 'Department' },
    file: [
      {
        type: Schema.Types.ObjectId,
        ref: 'File',
      },
    ],
    maintenance: { type: 'ObjectId', ref: 'Maintenance' },
    oldMaintenance: { type: 'ObjectId', ref: 'Maintenance' },
    done: { type: Boolean, default: false },
    isDeleted: { type: Boolean, default: false },
    department: { type: 'ObjectId', ref: 'Department' },
    custom: Object,
    customFields: {
      type: Schema.Types.Mixed,
      default: {},
    },
    pmCustomFields: {
      type: Schema.Types.Mixed,
      default: {},
    },
    parts: {
      type: [eventParts],
      default: [],
    },
    zorg_id: Number,
    isWaReporter: { type: Boolean, default: false },
    waReporterNumber: String,
    createdBy: { type: 'ObjectId', ref: 'User' },
    updatedBy: { type: 'ObjectId', ref: 'User' },
    firstChangedBy: { type: 'ObjectId', ref: 'User' },
    firstChangedAt: Date,
    signaturePerson: { type: 'ObjectId', ref: 'User' },
    checklistItems: {
      type: [eventChecklist],
      default: [],
    },
    scheduleWork: Date,
    firstSignaturePerson: { type: 'ObjectId', ref: 'User' },
    secondSignaturePerson: { type: 'ObjectId', ref: 'User' },
    isWaPmCreated: { type: Boolean, default: false },
    hideDataInGraphs: { type: Boolean, default: false },
    taskProcedure: { type: 'ObjectId', ref: 'Procedure' },
    status: {
      type: String,
      enum: EVENT_STATUS,
      default: EVENT_STATUS.ACTIVE,
    },
    downtime: Number,
    qaApproval: { type: 'ObjectId', ref: 'User' },
    qaApprovalTime: Date,
    smsId: {
      type: [String],
      default: [],
    },
    customTable: { type: 'ObjectId', ref: 'DynamicDropdown' },
    childEvents: {
      type: [{ type: 'ObjectId', ref: 'Event' }],
      default: [],
    },
    parentEvent: { type: 'ObjectId', ref: 'Event' },
    finishedBy: { type: 'ObjectId', ref: 'User' },
  },
  {
    timestamps: true,
    toJSON: {
      virtuals: false,
      transform(doc, ret) {
        // FIX: Cast ret to any to delete virtual id property.
        delete (ret as any).id;
      },
    },
    toObject: { virtuals: true },
  },
);

eventSchema.plugin(AutoIncrement, {
  inc_field: 'id_num',
  id: 'event_seq',
});

eventSchema.index({ id_num: 1 }, { unique: true });

export const Event: Model<any> = model('Event', eventSchema);
type NewType = UserData;

export type EventData = ApiWithIds<InferSchemaType<typeof eventSchema>> & {
  tool?: ToolData;
  machineStatus?: MachineStatusData;
  maintenanceType?: MaintenanceTypeData;
  worker?: UserData;
  responsiblePerson?: NewType;
  responsibleDepartment?: DepartmentData;
  department?: DepartmentData;
  file?: FileData[];
};
