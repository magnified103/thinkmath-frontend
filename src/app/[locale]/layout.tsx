import type { ReactNode } from "react";
import { ServerIntlProvider } from "@/components/basics/ServerIntlProvider";
import { SessionInvalidationProvider } from "@/components/providers";
import { getIntl } from "@/lib/intl";
import "@/styles/index.scss";

type Props = {
  params: Promise<{ locale: string }>;
  children: ReactNode;
};

export default async function RootLayout({ params, children }: Props) {
  const { locale } = await params;
  const intl = await getIntl(locale);

  return (
    <ServerIntlProvider messages={intl.messages} locale={intl.locale}>
      <SessionInvalidationProvider>
        {children}
      </SessionInvalidationProvider>
    </ServerIntlProvider>
  );
}
