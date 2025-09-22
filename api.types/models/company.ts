import mongoose, { Schema, InferSchemaType, Model, model } from 'mongoose';
import type { ApiWithIds } from "../common/to-api";
import {
  CHART_TYPE,
  DASHBOARD_CHART,
  KPI,
  MONTH_PERIOD,
  REPORT_CHART,
  WEEK_PERIOD,
  YEAR_PERIOD,
  AUTO_COMPLETE_TOOl,
  REPORT_FREQUENCY,
} from '../constants/enums/enums';
import { FileData } from './file';
import { ToolData } from './tool';
import { UserData } from './user';
import { MachineStatusData } from './machine-status';

const AutoIncrement = require('mongoose-sequence')(mongoose);

const tablesPresentationSchema = new Schema(
  {
    section: String,
    records: String || Number,
    column: String,
    sort: String,
  },
  { _id: false },
);

const whatsAppBySite = new Schema(
  {
    site: { type: 'ObjectId', ref: 'Site' },
    number: { type: String },
  },
  { _id: false },
);

const apiCredentialSchema: Schema = new Schema({
  nameKey: { type: String, required: true },
  secretKey: { type: String, required: true },
  accessKey: { type: String, required: true },
  defaultUser: { type: String },
  defaultStatus: { type: String },
});

export const companySchema = new Schema(
  {
    name: {
      type: String,
      required: true,
      unique: true,
      uniqueCaseInsensitive: true,
    },
    companyId: Number,
    blocked: Boolean,
    eulaAccepted: Boolean,
    eulaAcceptedAt: Date,
    active: Boolean,
    verificationCode: String,
    verified: Boolean,
    backupSchedule: {
      type: Number,
      default: 3,
    },
    landingPage: {
      type: String,
      default: 'maintenance',
    },
    defaultLanguage: {
      type: String,
      default: 'English',
    },
    templatesLanguage: {
      type: String,
      default: 'English',
    },
    image: { type: 'ObjectId', ref: 'File' },
    eula: { type: 'ObjectId', ref: 'File' },
    share: Boolean,
    dailyWorkHours: {
      start: String,
      end: String,
    },
    daysOff: [],
    timeFormat: String,
    timezone: String,
    shortDateFormat: String,
    longDateFormat: String,
    whatsAppMessageOn: [],
    whatsAppMessageFormat: [],
    onboardingWizard: [],
    whatsAppGroupId: String,
    dayLight: Boolean,
    dayLightManual: String,
    whatsAppFrom: String,
    wpDefaultTool: { type: 'ObjectId', ref: 'Tool', default: null },
    wpDefaultUser: { type: 'ObjectId', ref: 'User', default: null },
    whatsAppTriggerStartWord: String,
    whatsAppTriggerFinishWord: String,
    whatsAppUserField: {
      type: String,
      default: 'solutionDesc',
    },
    whatsAppWorkerField: {
      type: String,
      default: 'problemDesc',
    },
    defaultMachineStatus: { type: 'ObjectId', ref: 'MachineStatus', default: null },
    skipUpgradeBlocker: {
      type: Boolean,
      default: false,
    },
    openEventsFromWhatsApp: {
      type: Boolean,
      default: true,
    },
    sendToAssignedWorker: {
      type: Boolean,
      default: false,
    },
    sendToAssignedWorkerByEmail: {
      type: Boolean,
      default: false,
    },
    isEventReporterNumber: {
      type: Boolean,
      default: true,
    },
    autoHelper: {
      type: Boolean,
      default: false,
    },
    sendAllReportsToManagement: {
      type: Boolean,
      default: true,
    },
    rejectUnknownWhatsAppNumber: {
      type: Boolean,
      default: false,
    },
    slaTime: String,
    autoReplyTime: { type: String, default: '01:00' },
    defaultWorkerPassword: String,
    autoSignoutAfterMinutes: {
      type: Number,
      default: 960,
    },
    autoSignOut: {
      type: Boolean,
      default: true,
    },
    showRecentlyDoneEventInHours: { type: Number, default: 12 },
    freemiumPermissions: {
      signature: {
        type: Boolean,
        default: false,
      },
      whatsApp: {
        type: Boolean,
        default: false,
      },
      sla: {
        type: Boolean,
        default: false,
      },
      auditTrail: {
        type: Boolean,
        default: false,
      },
      otp: {
        type: Boolean,
        default: false,
      },
      otpByWhatsApp: {
        type: Boolean,
        default: false,
      },
      otpByEmail: {
        type: Boolean,
        default: false,
      },
      proceduresAndTasks: {
        type: Boolean,
        default: true,
      },
      inventory: {
        type: Boolean,
        default: true,
      },
      smartSchedule: {
        type: Boolean,
        default: false,
      },
      api: {
        type: Boolean,
        default: false,
      },
      automaticAssistant: {
        type: Boolean,
        default: false,
      },
      pmCalender: {
        type: Boolean,
        default: false,
      },
      drawingMode: {
        type: Boolean,
        default: false,
      },
      allowSignAllTasks: {
        type: Boolean,
        default: false,
      },
      hideDataInGraphs: {
        type: Boolean,
        default: false,
      },
      hideDataInGraphsDefault: {
        type: Boolean,
        default: false,
      },
      autoAdjustStartTimeBasedOnEstimation: {
        type: Boolean,
        default: false,
      },
      allowSmartAnswering: {
        type: Boolean,
        default: false,
      },
      moderator: {
        type: Boolean,
        default: false,
      },
      hideChecklistPreview: {
        type: Boolean,
        default: false,
      },
      hideTasksFromFm: {
        type: Boolean,
        default: false,
      },
      saveEventAsOpen: {
        type: Boolean,
        default: false,
      },
      quantityWaQuery: {
        type: Boolean,
        default: false,
      },
      calendar: {
        type: Boolean,
        default: false,
      },
      qaSignature: {
        type: Boolean,
        default: false,
      },
      fmEventQa: {
        type: Boolean,
        default: true,
      },
      pmEventQa: {
        type: Boolean,
        default: true,
      },
      safetySignature: {
        type: Boolean,
        default: false,
      },
      fmEventSafety: {
        type: Boolean,
        default: true,
      },
      pmEventSafety: {
        type: Boolean,
        default: true,
      },
      openEventFromTask: {
        type: Boolean,
        default: false,
      },
      openEventType: Number,
      openEventId: String,
      eventTypeQa: [String],
      eventTypeSafety: [String],
      subSystems: {
        type: Boolean,
        default: false,
      },
      connectedEvents: {
        type: Boolean,
        default: false,
      },
      useToolAsWarehouse: {
        type: Boolean,
        default: false,
      },
      measurements: {
        type: Boolean,
        default: false,
      },
      groupPmUpdate: {
        type: Boolean,
        default: false,
      },
      translateAlwaysToggle: {
        type: Boolean,
        default: false,
      },
      allowCollaboardativeMaintenance: {
        type: Boolean,
        default: false,
      },
      msTeams: {
        type: Boolean,
        default: false,
      },
    },
    signatureCriticalText: String,
    accessKey: String,
    secretKey: String,
    nominalProductionTime: { type: Number, default: 1 },
    shiftsInDay: { type: Number, default: 1 },
    timeStep: { type: Number, default: 30 },
    shifts: [
      {
        start: String,
        end: String,
      },
    ],
    defaultApiUser: { type: 'ObjectId', ref: 'User', default: null },
    updatedBy: { type: 'ObjectId', ref: 'User' },
    url: String,
    defaultAutoCompleteTool: {
      type: String,
      enum: AUTO_COMPLETE_TOOl,
      default: AUTO_COMPLETE_TOOl.JS,
    },
    prefixOnePrompt: {
      type: String,
      default: 'Provide the list of 7 technical solutions for',
    },
    prefixTwoPrompt: {
      type: String,
    },
    suffixPrompt: {
      type: String,
    },
    aiPrefixPrompt: {
      type: String,
    },
    customCharts: [
      {
        x: String,
        y: String,
        type: { type: String, default: CHART_TYPE.BAR },
      },
    ],
    pptxTemplate: { type: 'ObjectId', ref: 'File' },
    pptxTextColor: { type: 'String', default: '#ffffff' },
    joinWhatsAppMessageByTime: { type: Number, default: 60 },
    autoReplyMessage: {
      type: String,
      default: 'שלום, קיבלנו את הודעתך - נענה בהקדם.',
    },
    isWhatsAppBySite: Boolean,
    whatsAppBySite: {
      type: [whatsAppBySite],
      default: [],
    },
    termAndCondition: {
      username: String,
      ip: String,
    },
    reports: {
      dashboardSendTo: {
        type: String,
      },
      dashboardReportName: {
        type: String,
        default: 'Dashboard Report',
      },
      dashboardEmailFrequency: {
        type: String,
        default: 'weekly',
      },
      dashboardDeliveryTime: {
        type: String,
        default: '06:00',
      },
      dashboardWeekDay: {
        type: String,
        default: 'Sunday',
      },
      dashboardWeekPeriod: {
        type: String,
        enum: WEEK_PERIOD,
        default: WEEK_PERIOD.PREVIOUS_WEEK,
      },
      dashboardMonthPeriod: {
        type: String,
        enum: MONTH_PERIOD,
        default: MONTH_PERIOD.PREVIOUS_MONTH,
      },
      showLogo: {
        type: Boolean,
        default: true,
      },
      showReportName: {
        type: Boolean,
        default: true,
      },
      showPageNumber: {
        type: Boolean,
        default: true,
      },
      showGeneratedDate: {
        type: Boolean,
        default: true,
      },
      kpis: {
        type: [String],
        default: [KPI.FAILURES, KPI.IDLE, KPI.PM, KPI.FM_LAST_MONTH, KPI.PM_LAST_MONTH, KPI.DOWN_TIME_HOURS],
      },
      charts: {
        type: [String],
        default: [
          DASHBOARD_CHART.MTBF,
          DASHBOARD_CHART.MTTR,
          DASHBOARD_CHART.PM,
          DASHBOARD_CHART.FM,
          DASHBOARD_CHART.SLA,
          DASHBOARD_CHART.DOWN_TIME,
          DASHBOARD_CHART.DOWN_TIME_HOURS,
        ],
      },
      reportSummaryCharts: {
        type: [String],
        default: [REPORT_CHART.MONTHLY_DOWNTIME, REPORT_CHART.PLANNED_VS_ACTUAL_PM, REPORT_CHART.PM_FM_WORK_HOURS],
      },
      showLatestEvents: {
        type: Boolean,
        default: false,
      },
      attachXlsx: {
        type: Boolean,
        default: false,
      },
      dashboardFilter: {
        type: String,
        default: '',
      },
      dashboardMonthDay: {
        type: Schema.Types.Mixed,
        default: 1,
      },
      reportSummaryMonthPeriod: {
        type: String,
        enum: YEAR_PERIOD,
        default: YEAR_PERIOD.PREVIOUS_YEAR,
      },
      showTableReportSummary: {
        type: Boolean,
        default: false,
      },
      customReportName: {
        type: String,
        default: 'Custom Report',
      },
      customReportSendTo: {
        type: String,
      },
      customReportMonthDay: {
        type: Schema.Types.Mixed,
        default: 1,
      },
      repeatingFailuresSendTo: {
        type: String,
      },
      repeatingFailuresEmailFrequency: {
        type: String,
        enum: Object.values(REPORT_FREQUENCY),
        default: REPORT_FREQUENCY.QUARTERLY,
      },
    },
    isActiveDirectory: {
      type: Boolean,
      default: false,
    },
    activeDirectory: {
      clientId: String,
      authority: String,
      policy: String,
      tenant: String,
    },
    isSaml: {
      type: Boolean,
      default: false,
    },
    saml: {
      entryPoint: String,
      issuer: String,
      cert: String,
    },
    tooltips: {
      events: [String],
      maintenances: [String],
      pmCalendars: [String],
    },
    emailSettings: {
      mailLanguage: {
        type: String,
        default: 'English',
      },
      dontSendOnHoliday: {
        type: Boolean,
        default: true,
      },
      pmSendTo: {
        type: String,
      },
      inventorySendTo: {
        type: String,
      },
      pmEmailFrequency: {
        type: String,
        default: 'daily',
      },
      inventoryEmailFrequency: {
        type: String,
        default: 'weekly',
      },
      pmDeliveryTime: {
        type: String,
        default: '06:00',
      },
      inventoryDeliveryTime: {
        type: String,
        default: '06:00',
      },
      dontSendMessageonBlankPM: {
        type: Boolean,
        default: true,
      },
      dontSendMessageonBlankInventory: {
        type: Boolean,
        default: true,
      },
      pmWeekDay: {
        type: String,
        default: 'Sunday',
      },
      inventoryWeekDay: {
        type: String,
        default: 'Sunday',
      },
    },
    firstDayOfWeek: {
      type: Number,
      default: 0,
    },
    defaultPhoneCode: {
      type: String,
      default: '972',
    },
    tablesPresentation: {
      type: [tablesPresentationSchema],
      default: [],
    },
    chartTargetValue: {
      mttf: { type: Number, default: 0 },
      overallMttr: { type: Number, default: 0 },
    },
    aiMaintenanceAssistant: {
      pm: {
        start: {
          type: String,
          default:
            'You are an assistant that extracts Preventive Maintenance Procedures from manufacturing equipment manuals.',
        },
        rule: {
          type: String,
          default:
            'I give you the document with the manufacturing equipment manuals. Please extract and organize the information.\nExtract Preventive Maintenance Procedures. Use the keywords like "Preventive Maintenance," "PM," and "Maintenance Schedule" or frequency keywords, like “Weekly”, “Monthly”, “Annual” or others. If you don’t find the frequency of the Preventive maintenance, this is not Preventive maintenance, do not extract it!\nPut the procedures without frequency in the Troubleshooting section. Separate the PM tasks by their frequency (e.g., Weekly, Monthly, Annually). Format each PM procedure separately under its respective frequency category. Use the following structure for each procedure:\nPM Name: [Frequency]\nProcedure:\n[Step 1]\n[Step 2]',
        },
        finish: {
          type: String,
          default: 'Please help me find the file result.',
        },
      },
      troubleShooting: {
        start: {
          type: String,
          default:
            'You are an assistant that extracts Troubleshooting Procedures from manufacturing equipment manuals.',
        },
        rule: {
          type: String,
          default:
            'Use the keywords like "Troubleshooting", "Common issues", "Repair procedures" etc. Identify the common issues described, the possible causes, and the recommended corrective actions. Use the following structure for each procedure:\n[Tool name] [Description of the issue] [Description of the possible cause]\n[Step 1]\n[Step 2]\n...\nExample:\nTool name: Mixer\nDescription of the issue: Noise\nDescription of the possible cause: Lack of grease\na. Turn off the machine.\nb. Apply food-grade grease to the agitator bearings.\nc. Wipe off any excess grease.',
        },
        finish: {
          type: String,
        },
      },
      spareParts: {
        start: {
          type: String,
          default: 'You are an assistant that extracts Spare parts list from manufacturing equipment manuals.',
        },
        rule: {
          type: String,
          default:
            'Extract the Recommended Spare Parts List. Use keywords like "Recommended Spare parts", "Parts", "Parts list", and "Inventory" as markdown-formatted table without numbering:\nTool Name:\n[Catalog number] [Description] [Quantity]\n[Catalog number] [Description] [Quantity]',
        },
        finish: {
          type: String,
        },
      },
    },
    apiCredentials: { type: [apiCredentialSchema], default: [] },
    msTeams: {
      messageOn: [String],
      messageFormat: [String],
      incomingWebhook: String,
    },
  },
  { timestamps: true },
);

companySchema.plugin(AutoIncrement, {
  inc_field: 'id_num',
  id: 'company_seq',
  start_seq: '11500',
});
companySchema.index({ id_num: 1 }, { unique: true });

export type CompanyData = ApiWithIds<InferSchemaType<typeof companySchema>> & {
  image: FileData;
  eula: FileData;
  pptxTemplate: FileData;
  pptxTemplateObject: FileData;
  wpDefaultTool: ToolData;
  wpDefaultUser: UserData;
  defaultMachineStatus: MachineStatusData;
  defaultApiUser: UserData;
  updtedBy: UserData;
};
export const Company: Model<any> = model('Company', companySchema);
