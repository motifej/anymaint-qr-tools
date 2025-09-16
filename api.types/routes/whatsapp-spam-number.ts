import type { WhatsAppSpamNumberData } from "../models";

export type WhatsAppSpamNumberEndpointMap = {
  "GET /api/whatsapp-spam-numbers": { method: "GET"; response: WhatsAppSpamNumberData[] };
};
