export type SortOrder = "asc" | "desc";

export interface SortingQuery {
  sortBy?: string;
  order?: SortOrder;
}

