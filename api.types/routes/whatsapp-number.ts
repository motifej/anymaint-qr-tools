import type { WhatsAppNumberData } from "../models";

export type WhatsAppNumberEndpointMap = {
  "GET /api/whatsapp-numbers": { method: "GET"; response: WhatsAppNumberData[] };
  "POST /api/whatsapp-numbers": { method: "POST"; body: Partial<WhatsAppNumberData>; response: WhatsAppNumberData };
  "PUT /api/whatsapp-numbers/:id": { method: "PUT"; params: { id: string }; body: Partial<WhatsAppNumberData>; response: WhatsAppNumberData };
  "DELETE /api/whatsapp-numbers/:id": { method: "DELETE"; params: { id: string }; response: void };
  "POST /api/whatsapp-numbers/check-wp-number": { method: "POST"; body: { numbers: string[]; type: "to" | "from" }; response: { message?: unknown[] } | void };
};
