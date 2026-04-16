import type { NextFetchEvent, NextMiddleware, NextRequest } from 'next/server';
import type { MiddlewareFactory } from '../middleware.definition';
import type { User } from '@/types';
import { NextResponse } from 'next/server';
import { APP_ROUTERS } from '@/constants';
import { checkIsAuthenticated, RouterUtil } from '@/utils';

export const withProtectedRouter: MiddlewareFactory = (
  next: NextMiddleware,
) => {
  return async (request: NextRequest, _next: NextFetchEvent) => {
    const nextUrl = request.nextUrl.pathname;
    const userAgent = request.headers.get('user-agent') || '';
    const isBrowserRequest = /Mozilla|Chrome|Safari|Firefox|Edge/.test(
      userAgent,
    );
    const nonBrowser = request.headers.get('Non-Browser');
    const isAccessibleAfterAuth = RouterUtil.checkAccessibleAfterAuth(nextUrl);
    const { isAuthenticated, personalInfo } = await checkIsAuthenticated();
    const isServerAction = request.headers.get('next-action');

    const firstLogin = personalInfo?.firstLogin;

    const userProfile: User | null = personalInfo;
    /**
     * Check the next url allowed to access after authentication such as: /login, /register
     */
    if (isAuthenticated && !isAccessibleAfterAuth) {
      const redirectUrl = new URL(
        userProfile?.role === 'ADMIN'
          ? APP_ROUTERS.ADMIN_USERS
          : userProfile?.role === 'TEACHER'
            ? APP_ROUTERS.TEACHER_LIST_CONTEST
            : APP_ROUTERS.DASHBOARD_CONTESTS,
        request.url,
      );
      return NextResponse.redirect(redirectUrl);
    }

    if (
      !isAuthenticated
      && request.nextUrl.pathname !== APP_ROUTERS.AUTH
      && request.nextUrl.pathname !== APP_ROUTERS.GOOGLE_AUTH
      && request.nextUrl.pathname !== APP_ROUTERS.FIRST_VALIDATE_OTP
      && request.nextUrl.pathname !== APP_ROUTERS.FORGOt_PASSWORD
    ) {
      console.log('Redirect');
      return NextResponse.redirect(new URL(APP_ROUTERS.AUTH, request.url));
    }

    if (firstLogin && nextUrl !== APP_ROUTERS.USER_FIRST_UPDATE) {
      return NextResponse.redirect(
        new URL(APP_ROUTERS.USER_FIRST_UPDATE, request.url),
      );
    }

    if (!firstLogin && nextUrl === APP_ROUTERS.USER_FIRST_UPDATE) {
      return NextResponse.redirect(new URL(APP_ROUTERS.AUTH, request.url));
    }

    if (
      isServerAction
      || (isBrowserRequest && !nonBrowser)
      || nextUrl.startsWith('/api')
    ) {
      return next(request, _next);
    }

    if (nonBrowser) {
      const date = new Date(nonBrowser);
      if (Number.isNaN(date.getTime())) {
        if (nextUrl.startsWith('/admin')) {
          if (userProfile && userProfile.role !== 'ADMIN') {
            return NextResponse.redirect(
              new URL(APP_ROUTERS.DASHBOARD_CHALLENGES, request.url),
            );
          } else {
            return next(request, _next);
          }
        }
        return next(request, _next);
      } else {
        const userProfileJsonStringConverted = JSON.stringify(userProfile);
        const userProfileEncoder = new TextEncoder();
        const userProfileEncoderUtf8Bytes = userProfileEncoder.encode(
          userProfileJsonStringConverted,
        );
        let userProfileBase64String = '';

        const userProfileBytes = new Uint8Array(userProfileEncoderUtf8Bytes);
        const lenOfUserProfileBytes = userProfileBytes.byteLength;
        for (let i = 0; i < lenOfUserProfileBytes; ++i) {
          userProfileBase64String += String.fromCharCode(userProfileBytes[i]);
        }
        const base64Ended = btoa(userProfileBase64String);

        const response = new NextResponse(nonBrowser, {
          status: 200,
          headers: {
            'x-user-profile': base64Ended,
            'Content-Type': 'text/plain',
          },
        });
        return response;
      }
    }

    return next(request, _next);
  };
};
