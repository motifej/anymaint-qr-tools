import { CompanyData } from "./company";

export type EventPdfFieldData = {
  _id: string;
  company: string | CompanyData;
  type?: string;
  fields: string[];
  partFields: string[];
  headerImage?: string;
  approverFields: string[];
  qaApproverFields: string[];
  displayPartsUnit: boolean;
  displayApprovers: boolean;
  createdAt: Date;
  updatedAt: Date;
};

export type EventPdfFieldEndpointMap = {
  "GET /api/event-pdf-fields/:type": { method: "GET"; params: { type: string }; response: EventPdfFieldData | null };
};
