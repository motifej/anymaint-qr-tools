export const DEFAULT_LIMIT = 1000;
export const DEFAULT_SKIP = 0;

export interface PaginationQuery {
  limit?: string;
  skip?: string;
}

export interface PaginatedResponse<T> {
  data: T[];
  total: number;
  limit: number;
  skip: number;
  hasMore: boolean;
}
