'use client';

import type { ComponentType, ReactNode } from 'react';
import type { MessageFormatElement } from 'react-intl';

import { flatten } from 'flat';
import { IntlProvider as OriginalIntlProvider } from 'react-intl';

const IntlProvider = OriginalIntlProvider as ComponentType<any>;

type ServerIntlProviderProps = {
  messages:
    | Record<string, string>
    | Record<string, MessageFormatElement[]>
    | undefined;
  locale: string;
  children: ReactNode;
};

function ServerIntlProvider({
  messages,
  locale,
  children,
}: ServerIntlProviderProps) {
  return (
    <IntlProvider messages={flatten(messages)} locale={locale}>
      {children}
    </IntlProvider>
  );
}

export { ServerIntlProvider };
