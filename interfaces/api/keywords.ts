export type KeywordData = {
  id_num: number;
  _id: string;
  name?: string;
  examples?: string;
  default?: boolean;
  seq?: number;
  isDeleted: boolean;
  createdAt: Date;
  updatedAt: Date;
};

export type KeywordsEndpointMap = {
  "GET /api/keywords": { method: "GET"; response: KeywordData[] };
};
