import type { NextMiddleware } from 'next/server';
import type { MiddlewareFactory } from '../middleware.definition';
import { NextResponse } from 'next/server';

export function combineMiddleware(functions: MiddlewareFactory[] = [], index = 0): NextMiddleware {
  const current = functions[index];

  if (current) {
    const next = combineMiddleware(functions, index + 1);

    return current(next);
  }

  return () => NextResponse.next();
}
