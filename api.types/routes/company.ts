import type { CompanyData, FileData, EmailColumnData, SizeData } from "../models";

export type CompanyEndpointMap = {
  "GET /api/companies/": { method: "GET"; response: CompanyData[] };
  "GET /api/companies/email-columns": { method: "GET"; response: EmailColumnData | null };
  "GET /api/companies/scheduled-reports": { method: "GET"; response: EmailColumnData[] };
  "GET /api/companies/:id": { method: "GET"; params: { id: string }; response: CompanyData & { size: SizeData | null } };
};
