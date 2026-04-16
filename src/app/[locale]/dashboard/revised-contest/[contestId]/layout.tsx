import type { ReactNode } from 'react';
import { ServerIntlProvider } from '@/components/basics/ServerIntlProvider';
import { getIntl } from '@/lib/intl';
// import background from "@/assets/images/background.png";

type Props = {
  params: Promise<{ locale: string }>;
  children: ReactNode;
};

async function RevisedContestLayout({ children, params }: Props) {
  const { locale } = await params;
  const dir = await getIntl(locale);

  return (
    <ServerIntlProvider locale={dir.locale} messages={dir.messages}>
      <main className="flex w-full flex-col items-center before:absolute before:left-0 before:top-0 before:-z-10 before:h-[136%] before:w-full before:bg-[url('/background.png')] before:opacity-5">
        <div className="w-full">{children}</div>
      </main>
    </ServerIntlProvider>
  );
}

export default RevisedContestLayout;
