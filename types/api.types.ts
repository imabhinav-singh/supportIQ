/** Generic paginated API response envelope. */
export interface Paginated<T> {
  data: T[];
  page: number;
  pageSize: number;
  total: number;
}

/** Standard error shape returned by API routes. */
export interface ApiErrorResponse {
  message: string;
  code?: string;
  fieldErrors?: Record<string, string[]>;
}
