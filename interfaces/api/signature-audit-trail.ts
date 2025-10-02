import { CompanyData } from "./company";
import { EventData } from "./events";
import { UserData } from "./user";
import { ChecklistItemData } from "./checklist-item";
import { TaskTransactionData } from "./task-transaction";

export type SignatureAuditTrailData = {
  id_num: number;
  _id: string;
  company: string | CompanyData;
  event?: string | EventData;
  user?: string | UserData;
  signedOn?: string;
  customFields: Record<string, unknown>;
  isDeleted: boolean;
  checklistItems: Array<{
    checklistItem?: string | ChecklistItemData;
    completed?: boolean;
    value?: string | null;
    taskTransaction?: string | TaskTransactionData;
  }>;
  controlButton?: string;
  url?: string;
  seq?: number;
  createdAt: Date;
  updatedAt: Date;
};

export type SignatureAuditTrailEndpointMap = {
  "GET /api/signature-audit-trail": { method: "GET"; response: SignatureAuditTrailData[] };
};
