"use client";
import type { ProblemSetDto } from "@/types";
import type { AssignmentAndProblemSetsDto } from "@/types/assignment/dto";
import { ChevronDownIcon, ChevronUpIcon } from "@heroicons/react/24/outline";

import { format } from "date-fns";
import Image from "next/image";
import { useRouter } from "next/navigation";
import React, { useEffect, useRef, useState } from "react";
import { BiDotsVerticalRounded } from "react-icons/bi";
import { IoMdAdd } from "react-icons/io";
import Time from "@/assets/icons/features/time.svg";
import { svgDecorate } from "@/assets/icons/svgsDecorate";
import { Modal } from "@/components";
import { DATE_FORMAT } from "@/constants";
import { showMessageSuccess } from "@/utils";
import { CopyAssignmentForm } from "./CopyAssignmentForm";

type Props = {
  data: AssignmentAndProblemSetsDto;
  classId: string;
  onDelete?: (assignmentId: string) => void;
  onChange?: () => void;
};

const DropdownAssignment = ({ data, classId, onDelete, onChange }: Props) => {
  const { assignment, problemSets } = data;
  const [isOpen, setIsOpen] = useState<boolean>(false);
  const router = useRouter();
  const [isOpenMenu, setIsOpenMenu] = useState<boolean>(false);
  const [selectedAssignment, setSelectedAssignment] = useState<string | null>(
    null
  );
  const menuRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setIsOpenMenu(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  const renderDetail = (dataDetail: ProblemSetDto) => {
    if (!isOpen) {
      return null;
    }
    return (
      <div className="flex w-full items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <Image
            src={svgDecorate.DOCUMENT}
            width={30}
            height={36}
            alt="document"
          />
          <div className="flex flex-col">
            <span className="text-lg font-semibold">{dataDetail.name}</span>
            <div className="flex items-center gap-1 text-[#696969]">
              <span>{dataDetail?.name ?? ""}</span>
              <div className="h-4 w-[2px] bg-[#696969]"></div>
              <Image src={Time} width={15} height={15} alt="" />
              <span>
                {format(new Date(assignment.closeAt), DATE_FORMAT.HMDMY)}
              </span>
            </div>
          </div>
        </div>

        <div className="flex items-center">
          <Image
            src={svgDecorate.DONE_GREEN}
            width={20}
            height={20}
            alt="document"
          />
          <BiDotsVerticalRounded
            size={24}
            className="cursor-pointer"
            onClick={() => {}}
          />
        </div>
      </div>
    );
  };

  const renderMenu = () => {
    return (
      <div
        ref={menuRef}
        className="absolute left-7 top-0 z-10 w-24 rounded-lg border bg-white py-2 shadow-xl"
      >
        <button
          type="button"
          className="w-full px-2 hover:bg-amberGold hover:text-white"
          onClick={() => {
            router.push(
              `/teacher/classes/${classId}/assignments/${assignment.id}/edit`
            );
          }}
        >
          Edit
        </button>
        <button
          type="button"
          className="w-full px-2 hover:bg-amberGold hover:text-white"
          onClick={() => {
            setSelectedAssignment(assignment.id);
          }}
        >
          Copy
        </button>
        <button
          type="button"
          className="w-full px-2 hover:bg-amberGold hover:text-white"
          onClick={() => {
            onDelete?.(assignment.id);
            setIsOpenMenu(false);
          }}
        >
          Delete
        </button>
        <button
          type="button"
          className="w-full px-2 hover:bg-amberGold hover:text-white"
          onClick={() => {
            router.push(
              `/teacher/classes/${classId}/assignments/${assignment.id}/ranking`
            );
          }}
        >
          Ranking
        </button>
      </div>
    );
  };

  return (
    <div>
      <div className="flex items-center justify-between border bg-[#F6F6F6]">
        <button
          type="button"
          className="flex items-center gap-1 px-3"
          onClick={() => {
            setIsOpen(!isOpen);
          }}
        >
          {isOpen
            ? (
                <ChevronUpIcon className="size-5" strokeWidth={2} />
              )
            : (
                <ChevronDownIcon className="size-5" strokeWidth={2} />
              )}
          <span className="text-xl font-semibold">{assignment.name}</span>
        </button>
        <div className="flex items-center gap-2">
          <Image
            src={svgDecorate.DONE_GREEN}
            width={20}
            height={20}
            alt="document"
          />
          <IoMdAdd className="size-10" />
          <div className="relative">
            <BiDotsVerticalRounded
              size={24}
              className="cursor-pointer"
              onClick={() => {
                setIsOpenMenu(!isOpenMenu);
              }}
            />
            {isOpenMenu && renderMenu()}
          </div>
        </div>
      </div>
      {isOpen && (
        <div className="max-h-64 overflow-y-auto rounded-b-lg border p-3">
          {problemSets.map((item, index) => {
            const hasLine =
              problemSets.length > 0 && index < problemSets.length - 1;
            return (
              <button
                type="button"
                className="flex w-full flex-col rounded-xl px-3 py-1 text-start hover:bg-gray-200"
                key={item.assignmentProblemSetDto.id}
                onClick={() => {
                  router.push(
                    `/dashboard/teacher/exam/${item.assignmentProblemSetDto.id}`
                  );
                }}
              >
                {renderDetail(item.assignmentProblemSetDto)}
                {hasLine && (
                  <div className="mx-auto my-1.5 h-px w-[90%] bg-slate-400"></div>
                )}
              </button>
            );
          })}
        </div>
      )}
      {selectedAssignment && (
        <Modal
          title="Select Class to Copy Assignment"
          isOpen
          onClose={() => {
            setSelectedAssignment(null);
          }}
        >
          <CopyAssignmentForm
            assignmentId={selectedAssignment}
            currentClassId={classId}
            onSuccess={() => {
              setSelectedAssignment(null);
              showMessageSuccess("Assignment copied successfully");
              onChange?.();
            }}
          />
        </Modal>
      )}
    </div>
  );
};

export { DropdownAssignment };
