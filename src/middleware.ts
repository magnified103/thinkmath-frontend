import {
  combineMiddleware,
  withProtectedRouter,
  withTranslation,
} from './middlewares';

export default combineMiddleware([withProtectedRouter, withTranslation]);

// export const config = {
//   matcher: '/((?!api|static|.*\\..*|_next).*)',
// };

export const config = {
  matcher: [
    /*
     * Apply middleware only to these paths:
     * - all routes except /api, /_next, /static, and file requests
     */
    '/((?!api|_next/static|_next/image|favicon.ico|static|.*\\..*).*)',
  ],
};
