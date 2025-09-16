import type { KeywordData } from "../models";

export type KeywordsEndpointMap = {
  "GET /api/keywords": { method: "GET"; response: KeywordData[] };
  "POST /api/keywords": { method: "POST"; body: Partial<KeywordData>; response: KeywordData };
  "PUT /api/keywords/:id": { method: "PUT"; params: { id: string }; body: Partial<KeywordData>; response: KeywordData };
  "DELETE /api/keywords/:id": { method: "DELETE"; params: { id: string }; response: void };
  "PATCH /api/keywords/import-keywords": { method: "PATCH"; body: unknown; response: { table: string; big: number } };
};
