import type { Locale } from '../../i18n-config';
import { createIntl } from '@formatjs/intl';

export async function getIntl(locale: Locale) {
  if (!['en', 'vi'].includes(locale)) {
    locale = 'en';
  }

  return createIntl({
    locale,
    messages: (await import(`../lang/${locale}.json`)).default,
  });
}

export function getDirection(locale: Locale) {
  switch (locale) {
    case 'en':
    case 'vi':
      return 'ltr';
  }
}
