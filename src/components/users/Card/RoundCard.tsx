"use client";
import Image from "next/image";
import { useState } from "react";
import Complete from "@/assets/icons/features/complete.svg";
import Heart from "@/assets/icons/features/heart.svg";
import Locked from "@/assets/icons/features/locked.svg";
import Star from "@/assets/icons/features/star.svg";
import Time from "@/assets/icons/features/time.svg";
import Unlocked from "@/assets/icons/features/unlocked.svg";
import { ModalStartDailyChallenge } from "@/components/features/Dashboard/ModalStartDailyChallenge";
import { APP_ROUTERS } from "@/constants";
import { Cover } from "../Cover/Cover";

export type RoundCardProps = {
  status: "complete" | "locked" | "unlocked";
  problemSetId: string;
  assignmentId: string;
  contestId: string;
  time: string;
  imageUrl?: string;
  // score: number;
  submitLimit: number;
  submitCount: number;
  highestScore: number;
};

export function RoundCard({
  status,
  problemSetId,
  assignmentId,
  contestId,
  time,
  // score,
  imageUrl,
  submitLimit,
  submitCount,
  highestScore,
}: RoundCardProps) {
  const [isOpenModalDaily, setIsOpenModalInfo] = useState<boolean>(false);
  const background =
    status === "complete"
      ? "#FFB800"
      : status === "unlocked"
        ? "#427DE1"
        : "#C8E1F7";
  const Icon =
    status === "complete"
      ? Complete
      : status === "unlocked"
        ? Unlocked
        : Locked;

  const handleModal = () => {
    setIsOpenModalInfo(true);
  };
  const handleCloseModal = () => {
    setIsOpenModalInfo(false);
  };

  return (
    <>
      <ModalStartDailyChallenge
        isOpen={isOpenModalDaily}
        closeModal={handleCloseModal}
        url={`${APP_ROUTERS.EXERCISE}?problemSetId=${problemSetId}&assignmentId=${assignmentId}&contestId=${contestId}`}
      />
      <button
        type="button"
        className="relative h-full min-h-44 min-w-44 duration-300 hover:scale-110"
        onClick={status !== "locked" ? handleModal : undefined}
        disabled={status === "locked"}
      >
        <Cover
          className="aspect-square min-h-44 min-w-44 object-cover"
          height="100%"
          imageUrl={imageUrl ?? "/images/banner.jpg"}
          type={status}
        />
        <div
          className="absolute left-0 top-0 flex items-center gap-2 rounded-br-[16px] rounded-tl-[16px] px-5 py-1"
          style={{ background }}
        >
          <Image src={Time} width={15} height={15} alt="" />
          <span className="text-[13px] font-bold">{time}</span>
        </div>
        <div
          className="absolute right-0 top-0 rounded-bl-[16px] rounded-tr-[16px] p-3 px-4 text-center text-[46px] font-semibold"
          style={{ background }}
        >
          <Image src={Icon} width={18} height={18} alt="" />
        </div>
        <div
          className="absolute bottom-0 left-0 flex w-full rounded-b-[16px] px-2 py-1"
          style={{ background }}
        >
          <div className="flex w-full justify-between py-1">
            <div className="flex items-center gap-2 text-xs">
              <Image src={Star} width={16} height={16} alt="" />
              <span className="text-white">
                {/* <b className="text-black">{score}</b>
                {' '}
                / */}
                {Math.round(highestScore)}
              </span>
            </div>
            <div className="flex items-center gap-2 text-xs">
              <Image src={Heart} width={18} height={18} alt="" />
              <span className="text-white">
                <b className="text-black">{submitCount}</b>
                {' '}
                /
                {submitLimit}
              </span>
            </div>
          </div>
        </div>
      </button>
    </>
  );
}
