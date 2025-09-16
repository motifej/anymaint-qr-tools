import type { CustomerData } from "../models";

export type CustomerEndpointMap = {
  "GET /api/customers": { method: "GET"; response: CustomerData[] };
  "GET /api/customers/last-customer-import": { method: "GET"; response: { value?: string | Date } | null };
  "POST /api/customers": { method: "POST"; body: Partial<CustomerData>; response: CustomerData };
  "PUT /api/customers/:id": { method: "PUT"; params: { id: string }; body: Partial<CustomerData>; response: CustomerData };
  "DELETE /api/customers/:id": { method: "DELETE"; params: { id: string }; response: void };
  "PATCH /api/customers/import-customers": { method: "PATCH"; body: unknown; response: { table: string; big: number } };
};
