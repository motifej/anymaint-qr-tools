import type { CustomerWaMessageData, FileData } from "../models";

export type CustomerWaMessageEndpointMap = {
  "GET /api/customer-wa-message": { method: "GET"; response: CustomerWaMessageData[] };
  "PUT /api/customer-wa-message/:id": { method: "PUT"; params: { id: string }; body: Partial<CustomerWaMessageData>; response: CustomerWaMessageData };
  "DELETE /api/customer-wa-message/:id": { method: "DELETE"; params: { id: string }; response: void };
  "POST /api/customer-wa-message/get-all-messages": { method: "POST"; body: { waNumber?: string }; response: Array<Pick<CustomerWaMessageData, "waNumber" | "waNameOfUser" | "message" | "messageTime" | "file" | "user" | "isReply">> };
};
