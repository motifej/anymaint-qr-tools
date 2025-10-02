import { CompanyData } from "./company";
import { UserData } from "./user";
import { CustomerData } from "./customer";
import { FileData } from "./files";

export type CustomerWaMessageData = {
  id_num: number;
  _id: string;
  company: string | CompanyData;
  user?: string | UserData;
  customer: (string | CustomerData)[];
  file: (string | FileData)[];
  isTreated: boolean;
  waNumber?: string;
  waNameOfUser?: string;
  message?: string;
  messageTime?: Date;
  hadConversationBefore: boolean;
  isDeleted: boolean;
  isLogMessage: boolean;
  isReply: boolean;
  customFields: Record<string, unknown>;
  seq?: number;
  messageId?: string;
  createdAt: Date;
  updatedAt: Date;
};

export type CustomerWaMessageEndpointMap = {
  "GET /api/customer-wa-message": { method: "GET"; response: CustomerWaMessageData[] };
};
