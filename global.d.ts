declare global {
  type ValueOf<T> = T[keyof T];

  type Nullable<T> = T | null;

  type MaybeAble<T> = T | undefined;

  type Callback<Args extends readonly unknown[]> = {
    (...args: Args): void;
  };

  type NullableKeys<T> = {
    [P in keyof T]: Nullable<T[P]>;
  };

  type Primitive =
    | bigint
    | boolean
    | null
    | number
    | string
    | symbol
    | undefined;

  type MetaDataResponse = {
    totalPages: number;
    page: number;
    pageSize: number;
    total?: number;
  };

  type HttpResponse<T> = {
    message: string;
    code: string;
    data: T;
    isSuccess: boolean;
  };

  type HttpPagingResponse<T> = {
    message: string;
    code: string;
    data: T;
    isSuccess: boolean;
    metaData: MetaDataResponse;
  };

  type FilterPayload = {
    pageNumber: number;
    pageSize: number;
    searchKey?: string;
  };

  type SortPayload = {
    sortBy?: {
      field?: string;
      direction?: Direction;
    };
  };

  type RequireOnlyOne<T, Keys extends keyof T = keyof T> = Pick<
    T,
    Exclude<keyof T, Keys>
  > &
  {
    [K in Keys]-?: Required<Pick<T, K>> &
      Partial<Record<Exclude<Keys, K>, undefined>>;
  }[Keys];

  type PickWithPartial<T, K extends keyof T> = { [P in K]: Partial<T[P]> };
}

export {};
