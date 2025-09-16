import type { CustomerData } from "../models";

export type CustomerEndpointMap = {
  "GET /api/customers": { method: "GET"; response: CustomerData[] };
  "GET /api/customers/last-customer-import": { method: "GET"; response: { value?: string | Date } | null };
};
