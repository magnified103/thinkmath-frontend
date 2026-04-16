import type { ReactNode } from 'react';
import React from 'react';
import { Dashboard } from '@/components/basics/Layout/Dashboard/Dashboard';
import { ServerIntlProvider } from '@/components/basics/ServerIntlProvider';
import { getIntl } from '@/lib/intl';
// import background from "@/assets/images/background.png";

type Props = {
  params: Promise<{ locale: string }>;
  children: ReactNode;
};

async function ContestLayout({ children, params }: Props) {
  const { locale } = await params;
  const dir = await getIntl(locale);

  return (
    <ServerIntlProvider locale={dir.locale} messages={dir.messages}>
      <div className="flex w-full flex-col gap-28">
        <Dashboard>{children}</Dashboard>
      </div>
    </ServerIntlProvider>
  );
}

export default ContestLayout;
