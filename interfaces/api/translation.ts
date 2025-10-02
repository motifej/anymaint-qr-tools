import { CompanyData } from "./company";

export type TranslationData = {
  id_num: number;
  _id: string;
  company: string | CompanyData;
  name?: string;
  rtl?: boolean;
  comments?: string;
  data: Record<string, unknown>;
  seq?: number;
  createdAt: Date;
  updatedAt: Date;
};


export type TranslationEndpointMap = {
  "GET /api/translations/": { method: "GET"; query?: { show?: string; company?: string }; response: TranslationData[] };
  "GET /api/translations/list-languages": { method: "GET"; response: Pick<TranslationData, "_id" | "name">[] };
  "GET /api/translations/language/:name": { method: "GET"; params: { name: string }; response: TranslationData[] };
  "GET /api/translations/:id": { method: "GET"; params: { id: string }; response: TranslationData | null };
};
