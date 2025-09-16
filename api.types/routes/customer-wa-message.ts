import type { CustomerWaMessageData, FileData } from "../models";

export type CustomerWaMessageEndpointMap = {
  "GET /api/customer-wa-message": { method: "GET"; response: CustomerWaMessageData[] };
};
