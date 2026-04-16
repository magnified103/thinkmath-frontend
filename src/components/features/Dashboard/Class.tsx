"use client";
import type { ClassDto } from "@/types/classes";
import Image from "next/image";
import React, { useEffect } from "react";
import { FaStar } from "react-icons/fa";
import { getMyClasses } from "@/actions/server/classes";
import Calendar from "@/assets/icons/features/cal.svg";
import Star from "@/assets/icons/features/star.svg";
import { ClassCard } from "@/components/users/Card/ClassCard";

function Class() {
  const [classList, setClassList] = React.useState<ClassDto[]>([]);
  useEffect(() => {
    getMyClasses().then((res) => {
      setClassList(res.data ? res.data.content : []);
    });
  }, []);

  return (
    <div className="w-full">
      <div className="mt-12 flex w-full items-center justify-between">
        <div className="flex w-fit items-center gap-4">
          <div className="relative flex items-center gap-3 rounded-full border border-[#00000080] pl-3 text-[18px] font-bold">
            <span className="">Basic</span>
            <span
              className=" rounded-full bg-[#E2E9FA] px-3 text-[#3F3C8B]"
              style={{
                width: "fit-content",
              }}
            >
              Change
            </span>
          </div>
          <div className="flex items-center gap-1">
            <Image src={Star} width={28} height={28} alt="" />
            <span className="font-bold">15</span>
            <span>/6</span>
          </div>
        </div>
        <div className="">
          <div className="flex gap-5">
            <div className="flex w-[270px] rounded-[30px] border">
              <div className="flex w-1/2 flex-col items-center justify-center rounded-l-[30px] p-1">
                <span>
                  <b>Skill</b>
                </span>
                <span>
                  <b>80%</b>
                </span>
              </div>
              <div className="flex w-1/2 flex-col items-center rounded-r-[30px] bg-royalBlue p-1 text-white">
                <span>
                  <b>High Score</b>
                </span>
                <div className="flex items-center">
                  <FaStar size={17} />
                  <FaStar size={17} />
                  <FaStar size={17} />
                </div>
              </div>
            </div>
            <div className="flex items-end gap-4 rounded-[30px] border border-[#0000004D] p-1 px-6 font-bold">
              <Image src={Calendar} width={63} height={46} alt="" />
              <span className="text-2xl text-[#8F8F8F]">Deadline</span>
            </div>
          </div>
        </div>
      </div>
      <div className="flex w-full justify-center">
        <div className="flex w-3/5 flex-col gap-10 py-14">
          {classList.map(item => (
            <ClassCard key={item.id} classInfo={item} />
          ))}
        </div>
      </div>
    </div>
  );
}

export { Class };
