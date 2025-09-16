import type { TranslationData } from "../models";

export type TranslationEndpointMap = {
  "GET /api/translations/": { method: "GET"; query?: { show?: string; company?: string }; response: TranslationData[] };
  "POST /api/translations/generate-custom-fields": { method: "POST"; response: { success?: boolean } };
  "POST /api/translations/force-update-to-all-companies": { method: "POST"; response: { success?: boolean } };
  "GET /api/translations/list-languages": { method: "GET"; response: Pick<TranslationData, "_id" | "name">[] };
  "GET /api/translations/language/:name": { method: "GET"; params: { name: string }; response: TranslationData[] };
  "GET /api/translations/:id": { method: "GET"; params: { id: string }; response: TranslationData | null };
  "POST /api/translations/": { method: "POST"; body: Partial<TranslationData>; response: TranslationData };
  "POST /api/translations/translate-to-native": { method: "POST"; body: { language: string; text: string }; response: { translation: string } };
  "PUT /api/translations/:id": { method: "PUT"; params: { id: string }; body: Partial<TranslationData>; response: TranslationData };
  "DELETE /api/translations/:id": { method: "DELETE"; params: { id: string }; response: void };
  "PATCH /api/translations/import-big-translations": { method: "PATCH"; body: FormData; response: { table: string; big: number } };
};
