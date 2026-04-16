import type { ReactNode } from "react";

import { Me } from "@/components/features/Auth/@Me";
import { DashboardHeader } from "@/components/layout/header";

// import background from "@/assets/images/background.png";

type Props = {
  children: ReactNode;
};

async function DashboardLayout({ children }: Props) {
  return (
    <>
      <DashboardHeader />
      <Me>
        <main className="flex before:absolute before:left-0 before:top-0 before:-z-10 before:h-[136%] before:w-full before:bg-[url('/background.png')] before:bg-cover">
          <div className="flex w-full">{children}</div>
        </main>
      </Me>
    </>
  );
}

export default DashboardLayout;
