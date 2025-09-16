import type { CompanyData, FileData, EmailColumnData, SizeData } from "../models";

export type CompanyEndpointMap = {
  "GET /api/companies/": { method: "GET"; response: CompanyData[] };
  "POST /api/companies/request/close": { method: "POST"; response: void };
  "POST /api/companies/request/delete": { method: "POST"; response: void };
  "POST /api/companies/request/receipt": { method: "POST"; response: void };
  "POST /api/companies/request/share": { method: "POST"; response: void };
  "POST /api/companies/request/unshare": { method: "POST"; response: void };
  "POST /api/companies/generate-ppt": { method: "POST"; response: void };
  "POST /api/companies/download-ppt": { method: "POST"; response: { base64: string; name: string } };
  "POST /api/companies/generate-keys": { method: "POST"; response: CompanyData };
  "PUT /api/companies/:id": { method: "PUT"; params: { id: string }; body: Partial<CompanyData>; response: CompanyData };
  "PUT /api/companies/email-settings/:id": { method: "PUT"; params: { id: string }; body: Partial<CompanyData>; response: CompanyData };
  "POST /api/companies/generate-qr-code/:id": { method: "POST"; params: { id: string }; response: void };
  "POST /api/companies/uploadPicture": { method: "POST"; response: FileData };
  "GET /api/companies/email-columns": { method: "GET"; response: EmailColumnData | null };
  "GET /api/companies/scheduled-reports": { method: "GET"; response: EmailColumnData[] };
  "POST /api/companies/scheduled-reports/duplicate/:id": { method: "POST"; params: { id: string }; response: EmailColumnData };
  "POST /api/companies/scheduled-reports": { method: "POST"; response: EmailColumnData };
  "PUT /api/companies/scheduled-reports/:id": { method: "PUT"; params: { id: string }; response: EmailColumnData };
  "DELETE /api/companies/scheduled-reports/:id": { method: "DELETE"; params: { id: string }; response: void };
  "DELETE /api/companies/:id": { method: "DELETE"; params: { id: string }; response: void };
  "POST /api/companies/:id/uploadEula": { method: "POST"; params: { id: string }; response: CompanyData };
  "GET /api/companies/:id": { method: "GET"; params: { id: string }; response: CompanyData & { size: SizeData | null } };
};
