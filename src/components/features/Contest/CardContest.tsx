import type { ContestType } from "@/types/dashboard/contest";
import Image from "next/image";
import { useRouter } from "next/navigation";
import React from "react";
import Time from "@/assets/icons/features/time.svg";
import { svgDecorate } from "@/assets/icons/svgsDecorate";
import { TooltipEllipsis } from "@/components/basics";

import { APP_ROUTERS } from "@/constants";

type CardContestProps = {
  rightButtonTitle?: string;
  leftButtonTitle?: string;
  contest: ContestType;
  onDelete?: () => void;
  time?: {
    start: string;
    end: string;
  };
};

const CardContest = ({
  contest,
  time,
  rightButtonTitle,
  leftButtonTitle,
  onDelete,
}: CardContestProps) => {
  const router = useRouter();
  return (
    <div className="flex w-full min-w-44 flex-col items-center gap-2 text-center duration-300 hover:scale-110">
      <div className="relative w-full min-w-44">
        {onDelete && (
          <button
            type="button"
            className="absolute -right-1 -top-1 z-50 aspect-square w-6 rounded-full bg-[#fe2e2e] text-xs font-bold text-white hover:bg-[#ff4f49]"
            onClick={() => {
              onDelete?.();
            }}
          >
            X
          </button>
        )}
        <button
          onClick={() =>
            router.push(`${APP_ROUTERS.TEACHER_LIST_CONTEST}/${contest.id}`)}
          type="button"
          className="relative aspect-[1.72] w-full rounded-3xl border-4 border-amberGold"
        >
          <Image
            src={contest.thumbnail ? contest.thumbnail : "/images/cover.png"}
            alt="My Image"
            layout="fill"
            className="rounded-3xl object-cover"
          />
        </button>
        <div className="absolute left-0 top-0 flex items-center gap-2 rounded-br-2xl rounded-tl-2xl bg-amberGold px-5 py-1">
          <Image
            src={svgDecorate.USER}
            alt=""
            width={13}
            height={16}
            className="rounded-lg object-cover"
          />
          <span className="text-[10px] font-bold text-white">
            {contest.numberOfMembers}
          </span>
        </div>
      </div>
      <button
        type="button"
        onClick={() => {
          router.push(`${APP_ROUTERS.TEACHER_LIST_CONTEST}/${contest.id}`);
        }}
      >
        <TooltipEllipsis
          className="mb-3 max-w-44 rounded-lg bg-amberGold text-white shadow-none"
          showArrow
          text={contest.name ?? ""}
          wrapperClassName="font-semibold max-w-48"
        />

        <div className="flex items-center justify-center gap-2 text-sm">
          <p className="flex items-center gap-0.5 text-xs font-semibold">
            <Image
              src={Time}
              alt=""
              width={16}
              height={16}
              className="min-h-3 min-w-3 rounded-lg object-cover"
            />
            {`${time?.start ?? ""} - ${time?.end ?? ""}`}
          </p>
        </div>
      </button>

      <div className="flex gap-4 text-[10px] font-bold text-white">
        <button
          type="button"
          onClick={() =>
            router.push(`${APP_ROUTERS.TEACHER_LIST_CONTEST}/${contest.id}`)}
          className="rounded-full bg-royalBlue p-1 px-4 hover:bg-blazeOrange"
        >
          {leftButtonTitle}
        </button>
        <button
          type="button"
          onClick={() =>
            router.push(
              `${APP_ROUTERS.TEACHER_LIST_CONTEST}/edit/${contest.id}`
            )}
          className="rounded-full bg-royalBlue p-1 px-4 hover:bg-blazeOrange"
        >
          {rightButtonTitle}
        </button>
      </div>
    </div>
  );
};

export { CardContest };
