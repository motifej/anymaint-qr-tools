import type { KeywordData } from "../models";

export type KeywordsEndpointMap = {
  "GET /api/keywords": { method: "GET"; response: KeywordData[] };
};
