import type { ReactNode } from 'react';
import React from 'react';
import { ServerIntlProvider } from '@/components/basics/ServerIntlProvider';
import { DashboardHeader } from '@/components/layout/header';
import { getIntl } from '@/lib/intl';
// import background from "@/assets/images/background.png";

type Props = {
  params: Promise<{ locale: string }>;
  children: ReactNode;
};

async function HistoryLayout({ children, params }: Props) {
  const { locale } = await params;
  const dir = await getIntl(locale);

  return (
    <ServerIntlProvider locale={dir.locale} messages={dir.messages}>
      <div className="flex size-full flex-col">
        <DashboardHeader />
        {children}
      </div>
    </ServerIntlProvider>
  );
}

export default HistoryLayout;
