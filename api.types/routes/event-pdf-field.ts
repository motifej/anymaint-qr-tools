import type { EventPdfFieldData, FileData } from "../models";

export type EventPdfFieldEndpointMap = {
  "GET /api/event-pdf-fields/:type": { method: "GET"; params: { type: string }; response: EventPdfFieldData | null };
  "POST /api/event-pdf-fields/:type/upload-image": { method: "POST"; params: { type: string }; body: unknown; response: string };
  "POST /api/event-pdf-fields": { method: "POST"; body: Partial<EventPdfFieldData>; response: EventPdfFieldData };
};
