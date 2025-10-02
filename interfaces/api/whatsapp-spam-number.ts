import { CompanyData } from "./company";
import { UserData } from "./user";

export type WhatsAppSpamNumberData = {
  id_num: number;
  _id: string;
  company: string | CompanyData;
  number: string;
  isDeleted: boolean;
  updatedBy?: string | UserData;
  createdAt: Date;
  updatedAt: Date;
};

export type WhatsAppSpamNumberEndpointMap = {
  "GET /api/whatsapp-spam-numbers": { method: "GET"; response: WhatsAppSpamNumberData[] };
};
