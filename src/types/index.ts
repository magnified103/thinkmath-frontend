export * from './lecture';
export * from './notification';
export * from './problem';
export * from './questions';
export * from './server-actions';
export * from './user';

export type PageResponse<T> = {
  content: T[];
  totalPages: number;
  totalElements: number;

  empty: boolean;
  first: boolean;
  size: number;
  last: boolean;
  number: number;
  numberOfElements: number;
};
