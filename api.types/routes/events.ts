import type { EventData, EventAuditTrailData } from "../models";
import type { PaginationQuery } from "../common/pagination";
import type { SortingQuery } from "../common/sorting";

export interface EventIdParams { id: string; }
export interface EventToolParams { tool: string; }
export interface EventIdWithToolParams { id: string; eventId: string; }

export type EventsListQuery = PaginationQuery & SortingQuery;

export type EventsHistoryQuery = PaginationQuery;

export type CreateEventBody = Partial<EventData>;
export type UpdateEventBody = Partial<EventData>;

export interface UpdateMultipleEventsBody { events: Partial<EventData>[]; }
export interface UpdateBulkEventsBody { events: Partial<EventData>[]; }
export interface DeleteBulkBody { ids: string[]; }

export type EventEndpointMap = {
  "GET /api/events/count": { method: "GET"; response: { count: number } };
  "GET /api/events/last-month-count": { method: "GET"; response: { count: number } };
  "POST /api/events/push": { method: "POST"; response: { success: boolean } };
  "GET /api/events/events-count/:tool": { method: "GET"; params: EventToolParams; response: { events: number } };
  "GET /api/events/active-events": { method: "GET"; response: EventData[] };
  "GET /api/events/search/:search": { method: "GET"; params: { search: string }; response: EventData[] };
  "GET /api/events/audit-trail/:id": { method: "GET"; params: EventIdParams; response: EventAuditTrailData[] };
  "GET /api/events/history/:id?": { method: "GET"; params?: EventIdParams; query?: EventsHistoryQuery; response: EventAuditTrailData[] };
  "GET /api/events/events-history": { method: "GET"; query?: EventsHistoryQuery; response: EventAuditTrailData[] };
  "GET /api/events/events-history-for-calendar": { method: "GET"; query?: EventsHistoryQuery; response: EventAuditTrailData[] };
  "GET /api/events/:id?": { method: "GET"; params?: EventIdParams; query?: EventsListQuery; response: EventData[] };
  "GET /api/events/get-history/:id": { method: "GET"; params: EventIdParams; response: EventAuditTrailData[] };
  "GET /api/events/get/:id": { method: "GET"; params: EventIdParams; response: EventData | null };
  "POST /api/events": { method: "POST"; body: CreateEventBody; response: EventData };
  "POST /api/events/api-call": { method: "POST"; body: CreateEventBody; response: EventData };
  "PATCH /api/events/import-add-big-events": { method: "PATCH"; body: unknown; response: { success: boolean } };
  "PATCH /api/events/import-big-events": { method: "PATCH"; body: unknown; response: { success: boolean } };
  "PUT /api/events/:eventId": { method: "PUT"; params: { eventId: string }; body: UpdateEventBody; response: EventData };
  "DELETE /api/events/:id/:eventId": { method: "DELETE"; params: EventIdWithToolParams; response: { success: boolean } };
  "POST /api/events/global-search": { method: "POST"; body: { search: string }; response: EventData[] };
  "POST /api/events/:id/upload": { method: "POST"; params: EventIdParams; body: unknown; response: { success: boolean; fileId?: string } };
  "POST /api/events/send-email": { method: "POST"; body: { emailPersons: string[]; eventId: string; event: Record<string, string | number | boolean | string[]>; files?: string[] }; response: void };
  "POST /api/events/search-problem-description": { method: "POST"; body: { q: string }; response: EventData[] };
  "POST /api/events/update-bulk": { method: "POST"; body: UpdateBulkEventsBody; response: EventData[] };
  "POST /api/events/update-multiple": { method: "POST"; body: UpdateMultipleEventsBody; response: EventData[] };
  "POST /api/events/delete-bulk": { method: "POST"; body: DeleteBulkBody; response: EventData[] };
  "POST /api/events/generate-pdf/:id": { method: "POST"; params: EventIdParams; response: { pdf: { base64: string; name: string } } };
};
