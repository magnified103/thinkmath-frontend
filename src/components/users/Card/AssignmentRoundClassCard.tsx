"use client";
import type { StatusQuizzType } from "@/types/quizz";
import { ChevronRightIcon } from "@heroicons/react/24/outline";
import Image from "next/image";
import { useRouter } from "next/navigation";
import React from "react";
import { useIntl } from "react-intl";
import { twMerge } from "tailwind-merge";
import Heart from "@/assets/icons/features/heart.svg";
import Star from "@/assets/icons/features/star.svg";
import Time from "@/assets/icons/features/time.svg";
import { QUIZZ_STATUS } from "@/constants";

export type RoundDetailType = {
  imgUrl: string;
  status: StatusQuizzType;
  title: string;
  attemps: {
    curAttempts: number;
    limit: number;
  };
  point: {
    curPoint: number;
    maxPoint: number;
  };
  time?: {
    start: string;
    end: string;
  };
  assignmentId: string;
  problemId: string;
};

type AssignmentRoundClassCardProps = {
  className?: string;
  roundDetail: RoundDetailType;
  isSelect: boolean;
  onClick?: () => void;
};

const AssignmentRoundClassCard = ({
  className,
  roundDetail,
  isSelect,
  onClick,
}: AssignmentRoundClassCardProps) => {
  const router = useRouter();
  const intl = useIntl();
  const color =
    roundDetail.status === QUIZZ_STATUS.COMPLETED
      ? "bg-green-500 border-green-500"
      : "bg-blue-500 border-blue-500";
  return (
    <div
      className={twMerge(
        `flex aspect-[7.732] w-full rounded-3xl border-2 ${
          isSelect ? "border-amberGold" : ""
        }`,
        className
      )}
    >
      <div
        className={twMerge(
          `relative w-1/5 rounded-3xl border-4 ${color} hover:scale-110 duration-300`
        )}
        onClick={() => onClick?.()}
        tabIndex={0}
        role="button"
        onKeyDown={() => onClick?.()}
      >
        <Image
          src={roundDetail.imgUrl || "/images/cover.png"}
          alt=""
          fill
          className="rounded-3xl object-cover"
          style={{
            maxWidth: "100%",
            height: "100%",
          }}
        />
        {roundDetail.attemps.curAttempts > 0 && (
          <div
            className={twMerge(
              `absolute right-0 top-0 rounded-bl-3xl rounded-tr-xl px-2 py-1 font-medium text-white text-xs  ${color}`
            )}
          >
            {roundDetail.status}
          </div>
        )}
      </div>
      <div
        className="mx-8 flex w-1/2 justify-between"
        onClick={() => onClick?.()}
        tabIndex={0}
        role="button"
        onKeyDown={() => onClick?.()}
      >
        <div className="flex h-full flex-col justify-center gap-1 py-2">
          <span className="text-lg font-semibold">{roundDetail.title}</span>
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-1 text-xs">
              <Image
                src={Star}
                alt=""
                width={20}
                height={20}
                className="rounded-lg object-cover"
                style={{
                  maxWidth: "100%",
                  height: "auto",
                }}
              />
              <p className="font-semibold text-neutral-400">
                <span className="text-black">{roundDetail.point.curPoint}</span>
              </p>
            </div>
            <div className="h-full w-0.5 bg-neutral-500"></div>
            <div className="flex items-center gap-1 text-xs">
              <Image
                src={Heart}
                alt=""
                width={20}
                height={20}
                className="rounded-lg object-cover"
                style={{
                  maxWidth: "100%",
                  height: "auto",
                }}
              />
              <span className="font-semibold">
                {roundDetail.attemps.limit - roundDetail.attemps.curAttempts}
                {' '}
                /
                {roundDetail.attemps.limit}
              </span>
            </div>
          </div>
          <div className="flex flex-col gap-0.5">
            <p className="flex items-center gap-0.5 text-xs font-semibold">
              <Image
                src={Time}
                alt=""
                width={10}
                height={10}
                className="rounded-lg object-cover"
                style={{
                  maxWidth: "100%",
                  height: "auto",
                }}
              />
              <span className="font-light">
                {intl.formatMessage({ id: "common.button.start" })}
                :
              </span>
              {roundDetail?.time?.start ?? ""}
            </p>
            <p className="flex items-center gap-0.5 text-xs font-semibold">
              <Image
                src={Time}
                alt=""
                width={10}
                height={10}
                className="rounded-lg  object-cover"
                style={{
                  maxWidth: "100%",
                  height: "auto",
                }}
              />
              <span className="font-light">
                {intl.formatMessage({ id: "common.button.end" })}
                :
              </span>
              {roundDetail?.time?.end ?? ""}
            </p>
          </div>
        </div>
        <div className="my-auto h-4/5 w-0.5 bg-neutral-300"></div>
      </div>
      <div className="flex w-1/5 flex-col items-center justify-center gap-2">
        <button
          onClick={onClick}
          type="button"
          className="mr-2 flex items-center gap-1 rounded-3xl bg-royalBlue px-4 py-1"
        >
          <span className="text-xs font-semibold text-white">
            {intl.formatMessage({ id: "lesson.text.take_the_test" })}
          </span>
          <ChevronRightIcon
            className="size-5 text-xs text-white"
            strokeWidth={2.5}
          />
        </button>
        {roundDetail.attemps.curAttempts > 0 && (
          <button
            onClick={() => {
              router.push(
                `/dashboard/history?problemSetId=${roundDetail.problemId}&assignmentId=${roundDetail.assignmentId}`
              );
            }}
            type="button"
            className="mr-2 flex items-center gap-1 rounded-3xl bg-royalBlue px-4 py-1"
          >
            <span className="text-xs font-semibold text-white">
              View history
            </span>
            <ChevronRightIcon
              className="size-5 text-xs text-white"
              strokeWidth={2.5}
            />
          </button>
        )}
      </div>
    </div>
  );
};

export { AssignmentRoundClassCard };
