"use client";

import type React from "react";
import type { ClassDto } from "@/types/classes";
import { Avatar } from "flowbite-react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import TimeIcon from "@/assets/icons/features/time.svg";
import { formatToVNTime } from "@/utils";

type ClassCardProps = {
  classDto: ClassDto;
};

export const ClassCard: React.FC<ClassCardProps> = ({ classDto }) => {
  const router = useRouter();

  return (
    <div className="flex w-full items-center overflow-hidden rounded-xl border border-gray-100 bg-white shadow-sm">
      {/* Left - Class Image */}
      <div className="h-[100px] w-[140px] shrink-0 overflow-hidden rounded-2xl border-[3px] border-amberGold lg:h-[150px] lg:w-[220px]">
        <Image
          src={classDto.avatar || "/images/class-avatar.jpeg"}
          alt={classDto.name}
          width={220}
          height={140}
          className="size-full object-cover"
        />
      </div>

      {/* Middle - Class Info */}
      <div className="flex-1 p-3 lg:px-6 lg:py-5">
        <h3 className="text-xl font-semibold text-gray-800">{classDto.name}</h3>

        <div className="mt-2 flex">
          <div className="flex flex-col gap-2 pr-4">
            <div className="flex items-center text-xs text-gray-600">
              <Image src={TimeIcon} alt="Time icon" className="mr-2 size-4" />
              <span>{`Open: ${formatToVNTime(classDto.startedAt)}`}</span>
            </div>

            <div className="flex items-center text-xs text-gray-600">
              <Image src={TimeIcon} alt="Time icon" className="mr-2 size-4" />
              <span>{`Close: ${formatToVNTime(classDto.endedAt)}`}</span>
            </div>
          </div>

          {/* Teacher Info */}
          <div className="flex items-center border-l px-4">
            <div className="relative size-10 overflow-hidden rounded-full">
              <Avatar
                img={
                  (classDto.owner?.profile && classDto.owner?.profile.avatar) ||
                  "/images/teacher.png"
                }
                placeholderInitials="/images/teacher.png"
                alt={
                  (classDto.owner?.profile &&
                    classDto.owner?.profile.lastName) ||
                    "No name"
                }
              />
            </div>
            <div className="ml-3">
              <p className="text-xs text-gray-500">Teacher</p>
              <p className="text-sm font-semibold">
                {(classDto.owner?.profile &&
                  classDto.owner?.profile.lastName) ||
                  "No name"}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Right - Buttons */}
      <div className="flex flex-col gap-3 border-l px-6 py-3">
        <button
          type="button"
          onClick={() => router.push(`classes/${classDto.id}`)}
          className="w-36 rounded-2xl bg-royalBlue py-1 text-sm font-medium text-white transition-colors hover:bg-blue-600"
        >
          See Details
        </button>
        <button
          type="button"
          onClick={() => router.push(`classes/${classDto.id}/edit`)}
          className="w-36 rounded-2xl bg-royalBlue py-1 text-sm font-medium text-white transition-colors hover:bg-blue-600"
        >
          Edit
        </button>
      </div>
    </div>
  );
};
