import type { I18nConfig } from 'i18n-config';
import type { NextRequest } from 'next/server';
import type { MiddlewareFactory } from '../middleware.definition';
import { match } from '@formatjs/intl-localematcher';

import { i18n } from 'i18n-config';
import Negotiator from 'negotiator';

import { NextResponse } from 'next/server';

const PUBLIC_FILE = /\..*$/;

function getLocale(request: NextRequest, i18nConfig: I18nConfig): string {
  const { locales, defaultLocale } = i18nConfig;

  const negotiatorHeaders: Record<string, string> = {};
  request.headers.forEach((value, key) => (negotiatorHeaders[key] = value));

  const languages = new Negotiator({ headers: negotiatorHeaders }).languages(
    locales,
  );

  return match(languages, locales, defaultLocale);
}

export const withTranslation: MiddlewareFactory = () => {
  return async (request: NextRequest) => {
    let response: NextResponse | undefined;
    let nextLocale: string | undefined;

    if (
      request.nextUrl.pathname.startsWith('/_next')
      || request.nextUrl.pathname.includes('/api/')
      || PUBLIC_FILE.test(request.nextUrl.pathname)
    ) {
      return;
    }

    const { locales, defaultLocale } = i18n;
    const { basePath, pathname } = request.nextUrl;

    const pathLocale = locales.find(
      locale =>
        pathname.startsWith(`/${locale}/`) || pathname === `/${locale}`,
    );

    if (pathLocale) {
      const isDefaultLocale = pathLocale === defaultLocale;
      if (isDefaultLocale) {
        let pathWithoutLocale = pathname.slice(`/${pathLocale}`.length) || '/';
        if (request.nextUrl.search) {
          pathWithoutLocale += request.nextUrl.search;
        }

        const url = basePath + pathWithoutLocale;
        response = NextResponse.redirect(new URL(url, request.url));
      }

      nextLocale = pathLocale;
    } else {
      const isFirstVisit = !request.cookies.has('NEXT_LOCALE');

      const locale = isFirstVisit ? getLocale(request, i18n) : defaultLocale;

      let newPath = `/${locale}${pathname}`;
      if (request.nextUrl.search) {
        newPath += request.nextUrl.search;
      }

      const url = basePath + newPath;

      response
        = locale === defaultLocale
          ? NextResponse.rewrite(new URL(url, request.url))
          : NextResponse.redirect(new URL(url, request.url));

      nextLocale = locale;
    }

    if (!response) {
      response = NextResponse.next();
    }

    if (nextLocale) {
      response.cookies.set('NEXT_LOCALE', nextLocale);
    }

    return response;
  };
};
