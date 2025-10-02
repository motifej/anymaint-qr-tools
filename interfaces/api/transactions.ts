import { CompanyData } from "./company";
import { PartData } from "./part";
import { ToolData } from "./tools";
import { EventData } from "./events";
import { MeasurementResultData } from "./measurement-result";
import { UserData } from "./user";

export type TransactionData = {
  id_num: number;
  _id: string;
  company: string | CompanyData;
  part?: string | PartData;
  tool?: string | ToolData;
  event?: string | EventData;
  measurementResult?: string | MeasurementResultData;
  partId?: string;
  catalogNumber?: string;
  name?: string;
  stockQuantity?: number;
  oldStockQuantity?: number;
  changeStockQuantity?: number;
  updatedOn?: Date;
  updatedBy?: string | UserData;
  minimalQuantity?: number;
  units?: string;
  moveKind?: string;
  warehouseName?: string;
  shelf?: string;
  fatherId?: string;
  fatherName?: string;
  customFields: Record<string, unknown>;
  transactionId?: number;
  createdAt: Date;
  updatedAt: Date;
};

export type TransactionsEndpointMap = {
  "GET /api/transactions": { method: "GET"; query?: { time?: string }; response: TransactionData[] };
  "GET /api/transactions/tool-list": { method: "GET"; response: TransactionData[] };
};
