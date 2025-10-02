import { CompanyData } from "./company";
import { ToolData } from "./tools";
import { UnitData } from "./unit";
import { DataFormatData } from "./data-format";
import { PartData } from "./part";
import { UserData } from "./user";

export type MeasurementData = {
  id_num: number;
  _id: string;
  company: string | CompanyData;
  tool?: string | ToolData;
  name?: string;
  target?: number;
  frequency?: number;
  lslKind: string;
  lsl: number;
  uslKind: string;
  usl: number;
  lclKind: string;
  lcl: number;
  uclKind: string;
  ucl: number;
  unit?: string | UnitData;
  format?: string | DataFormatData;
  comment?: string;
  editHours?: string;
  mandatory?: boolean;
  type?: string;
  formula?: Array<{
    text?: string | null;
    function?: string | null;
    measurement?: string | null;
  }>;
  secondFormula?: Array<{
    text?: string | null;
    function?: string | null;
    measurement?: string | null;
  }>;
  measuredFormula?: Array<{
    text?: string | null;
    function?: string | null;
    measurement?: string | null;
  }>;
  isReMeasurementRequiredOnOutOfTarget?: boolean;
  isReMeasurementRequiredOnOutOfSpec?: boolean;
  isOpenEventFmOnOutOfSpec?: boolean;
  isResponseRequired?: boolean;
  inventoryForFirstActionWithMaterial?: string | PartData;
  inventoryForSecondActionWithMaterial?: string | PartData;
  firstActionUnit?: string | UnitData;
  secondActionUnit?: string | UnitData;
  numberOfSamples?: number;
  hasNotificationForHighRisk?: boolean;
  numberOfSubGroupsForAverage?: number;
  numberOfSubGroupsForRange?: number;
  editType?: string;
  showInCalendar?: boolean;
  isTimeStampedByDefault?: boolean;
  isAdjustedAfterReactionsOOS?: boolean;
  seq?: number;
  isDeleted?: boolean;
  updatedBy?: string | UserData;
  createdAt: Date;
  updatedAt: Date;
};

export type MeasurementEndpointMap = {
  "GET /api/measurements": { method: "GET"; response: MeasurementData[] };
  "GET /api/measurements/options": { method: "GET"; response: Array<Pick<MeasurementData, "_id" | "id_num" | "name">> };
  "GET /api/measurements/options-by-tool/:id": { method: "GET"; params: { id: string }; response: Array<Pick<MeasurementData, "_id" | "name">> };
  "GET /api/measurements/manual-measurements/:id": { method: "GET"; params: { id: string }; response: Array<Pick<MeasurementData, "_id" | "name" | "lslKind" | "lsl" | "uslKind" | "usl" | "lclKind" | "lcl" | "uclKind" | "ucl" | "format" | "target" | "editHours" | "comment">> };
  "GET /api/measurements/:id": { method: "GET"; params: { id: string }; response: Pick<MeasurementData, "firstActionUnit" | "secondActionUnit"> };
};
