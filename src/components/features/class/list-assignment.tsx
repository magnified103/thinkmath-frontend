"use client";

import type { AssignmentAndProblemSetsDto } from "@/types/assignment/dto";
import { ChevronDownIcon } from "@heroicons/react/24/outline";
import { useRouter } from "next/navigation";
import React, { useEffect, useState } from "react";
import { BiDotsVerticalRounded } from "react-icons/bi";
import { IoMdAdd } from "react-icons/io";
import { deleteAssignment } from "@/actions/server/assignment/deleteAssignment";
import { getAssignmentsByClassId } from "@/actions/server/assignment/getAssignmentsByClass";
import { ManagerButton, Modal } from "@/components";
import { DropdownAssignment } from "@/components/features/class";
import { Pagination } from "@/components/ui/pagination";
import { showError } from "@/utils";

const renderNodata = () => {
  return (
    <div className="flex items-center justify-between border bg-[#F6F6F6] text-[#7F7F7F]">
      <button
        type="button"
        className="flex cursor-default items-center gap-1 px-3"
      >
        <ChevronDownIcon className="size-5" strokeWidth={2} />

        <span className="text-xl font-semibold">No Assignments</span>
      </button>
      <div className="flex items-center gap-2">
        <IoMdAdd className="size-10" />
        <BiDotsVerticalRounded size={24} onClick={() => {}} />
      </div>
    </div>
  );
};

const ListAssignment = ({ classId }: { classId: string }) => {
  const router = useRouter();
  const [currentPage, setCurrentPage] = useState(1);
  const [assignments, setAssignments] = useState<AssignmentAndProblemSetsDto[]>(
    []
  );
  const [totalPages, setTotalPages] = useState(1);
  const [selectedAssignment, setSelectedAssignment] = useState<string | null>(
    null
  );

  const getAssignment = async (classId: string, page: number) => {
    getAssignmentsByClassId(classId).then((res) => {
      setAssignments(res.data ? res.data.content : []);
      setTotalPages(res.data ? res.data.totalPages : 1);
    });
  };

  useEffect(() => {
    getAssignment(classId, currentPage);
  }, [classId, currentPage]);

  return (
    <div className="w-full">
      {selectedAssignment && (
        <Modal
          title="Warning"
          isOpen
          onClose={() => {
            setSelectedAssignment(null);
          }}
        >
          <p>Are you sure you want to delete this assigment?</p>
          <div className="flex w-full items-center justify-end gap-2">
            <button
              type="button"
              className="rounded-lg bg-amberGold px-5 py-1 "
              onClick={() => {
                setSelectedAssignment(null);
              }}
            >
              Cancel
            </button>
            <button
              type="button"
              className="rounded-lg bg-amberGold px-5 py-1 "
              onClick={() => {
                deleteAssignment(selectedAssignment)
                  .then((res) => {
                    if ((res as any).data.success === false) {
                      showError("Failed to delete");
                      return;
                    }
                    getAssignment(classId, currentPage);
                  })
                  .catch(() => {
                    showError("Failed to delete");
                  })
                  .finally(() => {
                    setSelectedAssignment(null);
                  });
              }}
            >
              Delete
            </button>
          </div>
        </Modal>
      )}
      <div className="flex w-full justify-between">
        <div className="w-3/4 rounded-b-[30px] rounded-t-[13px]">
          <div className="flex w-full flex-col gap-4">
            {assignments?.length > 0
              ? assignments.map((item) => {
                  return (
                    <DropdownAssignment
                      key={item.assignment.id}
                      classId={classId}
                      data={item}
                      onDelete={() => {
                        setSelectedAssignment(item.assignment.id);
                      }}
                      onChange={() => {
                        getAssignment(classId, currentPage);
                      }}
                    />
                  );
                })
              : renderNodata()}
          </div>
        </div>
        <div>
          <ManagerButton
            onClick={() => {
              router.push(`/teacher/classes/${classId}/assignments/create`);
            }}
            content="Create Assignment"
            icon={<IoMdAdd />}
          />
        </div>
      </div>

      <div className="mt-10 flex items-center justify-center">
        <Pagination
          currentPage={currentPage}
          setCurrentPage={setCurrentPage}
          totalPages={totalPages}
        />
      </div>
    </div>
  );
};

export { ListAssignment };
