import type { HttpStatusCode } from 'axios';

import type { SEVER_ACTION_KIND } from '@/constants';

export type ServerActionKind = ValueOf<typeof SEVER_ACTION_KIND>;

export type ServerActionResponse<Data = unknown> = {
  data: Data | null;
  statusCode: HttpStatusCode;
  message?: string | null;
  errorResponse?: unknown;
  kind: ServerActionKind;
};
