/* eslint-disable @next/next/no-css-tags */
import type { ReactNode } from "react";
import { Mulish } from "next/font/google";
import { ToastProvider } from "@/components";
import { ServerIntlProvider } from "@/components/basics/ServerIntlProvider";
import { Me } from "@/components/features/Auth/@Me";
import { getDirection, getIntl } from "@/lib/intl";

import "./globals.css";
import "@/styles/index.scss";
import "react-toastify/dist/ReactToastify.css";

type Props = {
  children: ReactNode;
};

export const metadata = {
  title: "ThinkMath",
  icons: {
    icon: "favicon.png",
  },
};

const font = Mulish({ subsets: ["latin"] });

const DEFAULT_LOCALE = "en";

export default async function RootLayout({ children }: Props) {
  const intl = await getIntl(DEFAULT_LOCALE);
  const dir = getDirection(DEFAULT_LOCALE);

  return (
    <html lang={DEFAULT_LOCALE} dir={dir}>
      <head>
        <link rel="stylesheet" href="/fonts.css" />
        <script src="/tikzjax.js" defer></script>
        <script src="/tikz-shim.js" defer></script>
      </head>
      <body className={font.className}>
        <ServerIntlProvider messages={intl.messages} locale={intl.locale}>
          <Me>{children}</Me>
        </ServerIntlProvider>
        <ToastProvider />
      </body>
    </html>
  );
}
