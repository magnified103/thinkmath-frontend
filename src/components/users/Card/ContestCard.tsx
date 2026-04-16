"use client";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { IoIosArrowBack } from "react-icons/io";
import { createEnrollment } from "@/actions/server/contest/createEnrollment";
import Time from "@/assets/icons/features/time.svg";
import { Modal, TooltipEllipsis } from "@/components/basics";
import { showMessageSuccess } from "@/utils";
import { Cover } from "../Cover/Cover";

type ContestCardProps = {
  userId: string;
  status: "joined" | "not-joined" | "prepare" | "revised" | "revised-joined";
  title: string;
  endAt: string;
  members: number;
  banner?: string;
  id: string;
};

export function ContestCard({
  id,
  status,
  title,
  endAt,
  // members,
  userId,
  banner,
}: ContestCardProps) {
  const router = useRouter();
  const [enroll, setEnroll] = useState(false);
  // const background = status === "joined" ? "#FFB800" : "#C8E1F7";
  // const color = status === "joined" ? "#FFFFFF" : "#7F7E7E";

  console.log(banner);
  const handleJoin = () => {
    createEnrollment(userId, id, true, "PENDING").then(() => {
      setEnroll(false);
      showMessageSuccess("Successfully");
      window.location.reload();
    });
  };
  return (
    <div className="flex w-full min-w-44 flex-col items-center gap-2 text-center">
      <Modal
        isOpen={enroll}
        onClose={() => {
          setEnroll(false);
        }}
      >
        <div className="flex flex-col items-center gap-2">
          <h2 className="text-xl font-bold">
            Are you sure you want to join this contest?
          </h2>
          <div className="flex items-center gap-4">
            <button
              type="button"
              className="rounded-lg bg-amberGold px-6 py-2 font-bold text-black"
              onClick={() => {
                handleJoin();
              }}
            >
              Join now
            </button>
            <button
              type="button"
              className="rounded-lg bg-amberGold px-6 py-2 font-bold text-black"
              onClick={() => {
                setEnroll(false);
              }}
            >
              Cancel
            </button>
          </div>
        </div>
      </Modal>
      <div
        className="relative w-full duration-300 hover:scale-110"
        tabIndex={0}
        role="button"
        onClick={() => {
          if (status === "joined") {
            router.push(`/dashboard/contest/${id}`);
          } else if (status === "revised") {
            setEnroll(true);
          } else if (status === "revised-joined") {
            router.push(`/dashboard/revised-contest/${id}`);
          } else {
            setEnroll(true);
          }
        }}
        onKeyPress={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            if (status === "joined") {
              router.push(`/dashboard/contest/${id}`);
            } else if (status === "revised") {
              setEnroll(true);
              // router.push(`/dashboard/revised-contest/${id}`);
            } else if (status === "revised-joined") {
              router.push(`/dashboard/revised-contest/${id}`);
            } else {
              setEnroll(true);
            }
          }
        }}
      >
        <Cover
          className="aspect-[1.72] w-full"
          imageUrl={banner || "/images/banner.jpg"}
          type={
            status === "joined" || status === "revised-joined"
              ? "complete"
              : "locked"
          }
        />
        {/* <div
          className="absolute left-0 top-0 flex items-center gap-2 rounded-br-2xl rounded-tl-2xl px-5 py-1"
          style={{
            background,
          }}
        >
          <Image
            src={status === 'joined' ? Account : DarkAccount}
            width={11}
            height={11}
            alt=""
          />
          <span
            className="text-[10px] font-bold"
            style={{
              color,
            }}
          >
            {members}
          </span>
        </div> */}
        {/* <div
          className="absolute right-0 top-0 flex items-center gap-2 rounded-bl-2xl rounded-tr-2xl px-5 py-1"
          style={{
            background,
          }}
        >
          <span
            className="text-[10px] font-bold"
            style={{
              color,
            }}
          >
            Round 1
          </span>
        </div> */}
      </div>
      <TooltipEllipsis
        className="mb-1 max-w-44 rounded-lg bg-amberGold text-white shadow-none"
        showArrow
        text={title ?? ""}
        wrapperClassName="font-semibold max-w-48"
      />

      <div className="flex items-center gap-2 text-[9px]">
        <Image src={Time} width={11} height={11} alt="" />
        <span>
          End:
          {' '}
          <b>{endAt}</b>
        </span>
      </div>
      <button
        type="button"
        className="flex items-center justify-between rounded-[30px] p-1 px-4 text-[10px] font-bold text-white"
        style={{
          background:
            status === "joined" || status === "revised-joined"
              ? "#74BE2D"
              : status === "prepare"
                ? "#FF5C00"
                : "#427DE1",
        }}
        onClick={() => {
          if (status === "joined") {
            router.push(`/dashboard/contest/${id}`);
          } else if (status === "revised") {
            setEnroll(true);
          } else if (status === "revised-joined") {
            router.push(`/dashboard/revised-contest/${id}`);
          } else {
            setEnroll(true);
          }
        }}
      >
        {status === "joined" || status === "revised-joined"
          ? "Joined"
          : status === "prepare"
            ? "Prepare"
            : status === "revised"
              ? "Join"
              : "Join now"}
        <IoIosArrowBack className="rotate-180" size={11} />
      </button>
    </div>
  );
}
