import type { ReactNode } from 'react';
import React from 'react';
import { ServerIntlProvider } from '@/components/basics/ServerIntlProvider';
import { getIntl } from '@/lib/intl';

type Props = {
  params: Promise<{ locale: string }>;
  children: ReactNode;
};

async function ReviewLayout({ children, params }: Props) {
  const { locale } = await params;
  const dir = await getIntl(locale);

  return (
    <ServerIntlProvider locale={dir.locale} messages={dir.messages}>
      <div className="flex w-full flex-col gap-28">{children}</div>
    </ServerIntlProvider>
  );
}

export default ReviewLayout;
