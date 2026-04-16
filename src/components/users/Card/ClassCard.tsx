"use client";
import type { ClassDto } from "@/types/classes";
import { Avatar } from "flowbite-react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import Time from "@/assets/icons/features/time.svg";
import { Cover } from "../Cover/Cover";

type Props = {
  classInfo: ClassDto;
};

export function ClassCard({ classInfo }: Props) {
  const router = useRouter();

  return (
    <>
      <div className="flex w-full items-center justify-between rounded-[30px] border border-[#00000080] bg-white drop-shadow-4xl">
        <button
          type="button"
          className="relative duration-200 hover:scale-105"
          onClick={() => router.push(`/dashboard/class/${classInfo.id}`)}
        >
          <Cover
            imageUrl="/images/cover.png"
            width="143px"
            height="106px"
            type="complete"
          />
        </button>
        <div className="flex w-[calc(100%-350px)] flex-col gap-2 px-5">
          <h2 className="text-[13px] font-bold">{classInfo.name}</h2>
          <div className="flex items-center gap-2 text-[8px]">
            <Image src={Time} width={10} height={10} alt="" />
            <span>{classInfo.startedAt}</span>
          </div>
          <div className="flex items-end gap-5 text-lg">
            <Avatar
              img={classInfo.owner.profile.avatar || "/images/teacher.png"}
              size="sm"
              rounded
            />
            <div className="flex flex-col">
              <span className="text-[8px]">Teacher</span>
              <span className="text-xs font-semibold">
                {classInfo.owner.profile.lastName}
              </span>
            </div>
          </div>
        </div>
        <div className="h-[80px] w-px bg-[#0000004D]"></div>
        <div className="flex items-center justify-center px-5">
          <button
            type="button"
            className="flex items-center gap-2 rounded-[30px] bg-royalBlue p-2 px-8 text-xs font-bold text-white hover:bg-blazeOrange"
            onClick={() => router.push(`/dashboard/class/${classInfo.id}`)}
          >
            View detail
          </button>
        </div>
      </div>
    </>
  );
}
