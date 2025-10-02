import { CompanyData } from "./company";
import { ToolData } from "./tools";
import { MeasurementData } from "./measurement";
import { UserData } from "./user";
import { PartData } from "./part";
import { UnitData } from "./unit";

export type MeasurementResultData = {
  id_num: number;
  _id: string;
  company: string | CompanyData;
  tool?: string | ToolData;
  measurement?: string | MeasurementData;
  time?: string;
  date?: Date;
  measuredValue?: number;
  value?: number;
  userAddedValue?: number;
  status?: number;
  user?: string | UserData;
  comment?: string;
  type?: string;
  isResponseRequired?: boolean;
  childMeasurementResult?: string | MeasurementResultData;
  parentMeasurementResult?: string | MeasurementResultData;
  material?: {
    part?: string | PartData;
    name?: string;
    amount?: number;
    batch?: string;
    result?: number;
    formulaType?: number;
  };
  formula?: Array<{
    text?: string | null;
    function?: string | null;
    measurement?: string | null;
  }>;
  measuredFormula?: Array<{
    text?: string | null;
    function?: string | null;
    measurement?: string | null;
  }>;
  reMeasurementType?: number;
  isOutOfLclUcl?: boolean;
  event?: string;
  actionUnit?: string | UnitData;
  isDeleted?: boolean;
  createdAt: Date;
  updatedAt: Date;
};

export type MeasurementResultEndpointMap = {
  "GET /api/measurement-results": { method: "GET"; response: MeasurementResultData[] };
  "GET /api/measurement-results/manual/:id": { method: "GET"; params: { id: string }; response: MeasurementResultData[] };
  "GET /api/measurement-results/:id": { method: "GET"; params: { id: string }; response: MeasurementResultData[] };
  "GET /api/measurement-results/related-inventory/:id": { method: "GET"; params: { id: string }; response: Array<{ name: string; catalogNumber: string; batchNumber?: string; stockQuantity: number; unit?: string }> };
  "GET /api/measurement-results/results-by-event/:id": { method: "GET"; params: { id: string }; response: MeasurementResultData[] };
};
