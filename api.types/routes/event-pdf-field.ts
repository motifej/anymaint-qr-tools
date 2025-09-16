import type { EventPdfFieldData, FileData } from "../models";

export type EventPdfFieldEndpointMap = {
  "GET /api/event-pdf-fields/:type": { method: "GET"; params: { type: string }; response: EventPdfFieldData | null };
};
