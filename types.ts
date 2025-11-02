export interface QueryOptions {
  entities: string[];
  mode: string;
  type: string;
}

export interface Query {
  id: string;
  options: QueryOptions;
  result: string | null;
  isLoading: boolean;
}
