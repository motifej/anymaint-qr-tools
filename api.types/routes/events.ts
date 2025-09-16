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
};
