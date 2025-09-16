import type { WhatsAppNumberData } from "../models";

export type WhatsAppNumberEndpointMap = {
  "GET /api/whatsapp-numbers": { method: "GET"; response: WhatsAppNumberData[] };
};
