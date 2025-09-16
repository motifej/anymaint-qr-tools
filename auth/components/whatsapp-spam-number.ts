import type { WhatsAppSpamNumberData } from "../models";

export type WhatsAppSpamNumberEndpointMap = {
  "GET /api/whatsapp-spam-numbers": { method: "GET"; response: WhatsAppSpamNumberData[] };
  "POST /api/whatsapp-spam-numbers": { method: "POST"; body: Partial<WhatsAppSpamNumberData>; response: WhatsAppSpamNumberData };
  "PUT /api/whatsapp-spam-numbers/:id": { method: "PUT"; params: { id: string }; body: Partial<WhatsAppSpamNumberData>; response: WhatsAppSpamNumberData };
  "DELETE /api/whatsapp-spam-numbers/:id": { method: "DELETE"; params: { id: string }; response: void };
};
