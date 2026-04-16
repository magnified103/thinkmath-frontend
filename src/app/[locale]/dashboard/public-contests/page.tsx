import React from "react";
import { Dashboard } from "@/components/basics/Layout/Dashboard/Dashboard";
import { TitleBar } from '@/components/basics/Layout/TittleBar';
import { PublicContest } from "./public-contest";

export const metadata = {
  title: 'ThinkMath - Contest',
};

function Contest() {
  return (
    <div className="flex w-full flex-col gap-28">
      <Dashboard>
        <TitleBar title="Public Contest" backHref="/dashboard/contests" />
        <div className="flex w-4/5">
          <PublicContest />
        </div>
      </Dashboard>
    </div>
  );
}

export default Contest;
