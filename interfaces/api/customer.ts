import { CompanyData } from "./company";

export type CustomerData = {
  id_num: number;
  _id: string;
  company: string | CompanyData;
  name: string;
  phones: string;
  customerId?: number;
  smsNumber1?: string;
  smsNumber2?: string;
  customFields: Record<string, unknown>;
  isDeleted: boolean;
  createdAt: Date;
  updatedAt: Date;
};

export type CustomerEndpointMap = {
  "GET /api/customers": { method: "GET"; response: CustomerData[] };
  "GET /api/customers/last-customer-import": { method: "GET"; response: { value?: string | Date } | null };
};
