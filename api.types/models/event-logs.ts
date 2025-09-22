import { Schema, model, Model, InferSchemaType } from "mongoose";
import { EVENT_STATUS } from "../constants/enums/enums";
import { ApiWithIds } from "../common/to-api";
import { CompanyData } from "./company";
import { ToolData } from "./tool";
import { EventData } from "./event";
import { MachineStatusData } from "./machine-status";
import { MaintenanceTypeData } from "./maintenance-type";
import { UserData } from "./user";
import { DepartmentData } from "./department";
import { FileData } from "./file";
import { MaintenanceData } from "./maintenance";
import { ProcedureData } from "./procedure";
import { PartData } from "./part";
import { ChecklistItemData } from "./checklist-item";

const eventParts = new Schema({
  part: { type: "ObjectId", ref: "Part" },
  quantity: { type: Number, default: 0 },
});

const eventChecklist = new Schema({
  checklistItem: { type: "ObjectId", ref: "ChecklistItem" },
  completed: { type: Boolean, default: false },
  value: { type: String, default: null },
});

export const eventLogsSchema = new Schema(
  {
    company: { type: "ObjectId", ref: "Company" },
    tool: { type: "ObjectId", ref: "Tool" },
    event: { type: "ObjectId", ref: "Event" },
    changedData: {
      type: Schema.Types.Mixed,
      default: {},
    },
    currentData: {
      company: { type: "ObjectId", ref: "Company" },
      tool: { type: "ObjectId", ref: "Tool" },
      machineStatus: { type: "ObjectId", ref: "MachineStatus" },
      maintenanceType: { type: "ObjectId", ref: "MaintenanceType" },
      start: {
        type: Date,
        default: Date.now,
      },
      finish: Date,
      problemDesc: String,
      solutionDesc: String,
      partsReplaced: String,
      checklist: Object,
      worker: { type: "ObjectId", ref: "User" },
      responsiblePerson: { type: "ObjectId", ref: "User" },
      responsibleDepartment: { type: "ObjectId", ref: "Department" },
      file: [
        {
          type: Schema.Types.ObjectId,
          ref: "File",
        },
      ],
      maintenance: { type: "ObjectId", ref: "Maintenance" },
      oldMaintenance: { type: "ObjectId", ref: "Maintenance" },
      done: { type: Boolean, default: false },
      isDeleted: { type: Boolean, default: false },
      department: { type: "ObjectId", ref: "Department" },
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
      createdBy: { type: "ObjectId", ref: "User" },
      updatedBy: { type: "ObjectId", ref: "User" },
      firstChangedBy: { type: "ObjectId", ref: "User" },
      firstChangedAt: Date,
      signaturePerson: { type: "ObjectId", ref: "User" },
      checklistItems: {
        type: [eventChecklist],
        default: [],
      },
      scheduleWork: Date,
      firstSignaturePerson: { type: "ObjectId", ref: "User" },
      secondSignaturePerson: { type: "ObjectId", ref: "User" },
      isWaPmCreated: { type: Boolean, default: false },
      hideDataInGraphs: { type: Boolean, default: false },
      taskProcedure: { type: "ObjectId", ref: "Procedure" },
      status: {
        type: String,
        enum: EVENT_STATUS,
        default: EVENT_STATUS.ACTIVE,
      },
      downtime: Number,
      qaApproval: { type: "ObjectId", ref: "User" },
      qaApprovalTime: Date,
    },
    type: String,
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
  }
);

export const EventLogs: Model<any> = model(
  "EventLog",
  eventLogsSchema,
  "eventLogs"
);

export type EventLogsData = ApiWithIds<InferSchemaType<typeof eventLogsSchema>> & {
  company?: CompanyData;
  tool?: ToolData;
  event?: EventData;
  currentData?: {
    company?: CompanyData;
    tool?: ToolData;
    machineStatus?: MachineStatusData;
    maintenanceType?: MaintenanceTypeData;
    worker?: UserData;
    responsiblePerson?: UserData;
    responsibleDepartment?: DepartmentData;
    file?: FileData[];
    maintenance?: MaintenanceData;
    oldMaintenance?: MaintenanceData;
    department?: DepartmentData;
    createdBy?: UserData;
    updatedBy?: UserData;
    firstChangedBy?: UserData;
    signaturePerson?: UserData;
    firstSignaturePerson?: UserData;
    secondSignaturePerson?: UserData;
    taskProcedure?: ProcedureData;
    qaApproval?: UserData;
    parts?: Array<{
      part?: PartData;
      quantity?: number;
    }>;
    checklistItems?: Array<{
      checklistItem?: ChecklistItemData;
      completed?: boolean;
      value?: string | null;
    }>;
  }
};
