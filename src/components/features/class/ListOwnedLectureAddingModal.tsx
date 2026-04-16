"use client";
import type { ExistLectureCreationDetail, LectureModule } from "@/types";
import { useEffect, useState } from "react";
import { IoMdAdd } from "react-icons/io";

import { RiDeleteBinFill } from "react-icons/ri";
import { addExistLecture } from "@/actions/server/lecture/addExistLecture";
import { DatePicker, ManagerButton, Modal } from "@/components/basics";
import { Table } from "@/components/basics/Table";
import { DATE_FORMAT } from "@/constants";
import { showError } from "@/utils";
import { LectureAddingModal } from "./LectureAddingModal";

export type ListOwnedLectureAddingModalProps = {
  isOpen: boolean;
  classId: string;
  onClose: () => void;
  selectedModule?:
    | {
      id: string;
      name: string;
    }
    | "all"
    | null;
  onSuccess?: () => void;
  lecturesData: LectureModule[];
};

export function ListOwnedLectureAddingModal({
  isOpen,
  onClose,
  classId,
  selectedModule = "all",
  onSuccess,
  lecturesData,
}: ListOwnedLectureAddingModalProps) {
  const [modalAdding, setModalAdding] = useState<boolean>(false);
  const [existLectures, setExistLectures] = useState<
    ExistLectureCreationDetail[]
  >([]);

  console.log(selectedModule);

  useEffect(() => {
    if (isOpen) {
      setExistLectures(prev => [
        ...prev,
        ...lecturesData.map(
          item =>
            ({
              lectureId: item.id,
              name: item.name,
              moduleId: item.moduleId,
              moduleName: item.moduleName,
              openAt: item.openAt,
              closeAt: item.closeAt,
            } as ExistLectureCreationDetail)
        ),
      ]);
    }
  }, [isOpen, lecturesData]);

  return (
    <>
      <LectureAddingModal
        classId={classId}
        isOpen={modalAdding}
        onClose={() => {
          setModalAdding(false);
        }}
        moduleId={selectedModule}
        onChange={(lecture: ExistLectureCreationDetail) => {
          setExistLectures(prev => [
            ...prev,
            {
              ...lecture,
              openAt: new Date(lecture.openAt).toISOString(),
              closeAt: new Date(lecture.closeAt).toISOString(),
            },
          ]);
        }}
      />

      <Modal
        isOpen={isOpen}
        onClose={() => {
          setExistLectures([]);
          onClose();
        }}
        title="Add lecture"
        dialogPanelClassName="w-[80vw] md:w-[70vw]"
      >
        <ManagerButton
          content="Add existing lecture"
          onClick={() => {
            setModalAdding(true);
          }}
          icon={<IoMdAdd />}
          className="mb-4"
        />
        {existLectures.length > 0 && (
          <Table
            data={existLectures.map((item, index) => ({
              order: index + 1,
              name: item.name,
              module: item.moduleName,
              openAt: (
                <DatePicker
                  value={
                    typeof item.openAt === "string"
                      ? item.openAt
                      : item.openAt.toISOString()
                  }
                  showTimeInput
                  onChange={(date) => {
                    setExistLectures(prev =>
                      prev.map(i =>
                        i.lectureId === item.lectureId
                          ? { ...i, openAt: date.toISOString() }
                          : i
                      )
                    );
                  }}
                  dateFormat={DATE_FORMAT.HMDMY}
                />
              ),
              closeAt: (
                <DatePicker
                  value={
                    typeof item.closeAt === "string"
                      ? item.closeAt
                      : item.closeAt.toISOString()
                  }
                  showTimeInput
                  onChange={(date) => {
                    setExistLectures(prev =>
                      prev.map(i =>
                        i.lectureId === item.lectureId
                          ? { ...i, closeAt: date.toISOString() }
                          : i
                      )
                    );
                  }}
                  dateFormat={DATE_FORMAT.HMDMY}
                />
              ),
              action: (
                <button
                  type="button"
                  onClick={() => {
                    setExistLectures(prev =>
                      prev.filter(i => i.lectureId !== item.lectureId)
                    );
                  }}
                >
                  <RiDeleteBinFill />
                </button>
              ),
            }))}
          />
        )}
        <div className="flex items-center justify-end gap-2">
          <button
            type="button"
            className="mt-4 rounded-lg bg-slate-300 px-5 py-1 text-black"
            onClick={() => {
              onClose();
              setExistLectures([]);
            }}
          >
            Cancel
          </button>
          <button
            type="button"
            className="mt-4 rounded-lg bg-amberGold px-5 py-1 text-white"
            onClick={() => {
              const resolveData = new Map<
                string,
                ExistLectureCreationDetail[]
              >();
              existLectures.forEach((item) => {
                if (!resolveData.has(item.moduleId)) {
                  resolveData.set(item.moduleId, []);
                }
                resolveData.get(item.moduleId)?.push(item);
              });

              resolveData.forEach((lectures, moduleId) => {
                const lectureCreationDetails: ExistLectureCreationDetail[] =
                  lectures.map(lecture => ({
                    ...lecture,
                    openAt: new Date(lecture.openAt).toISOString(),
                    closeAt: new Date(lecture.closeAt).toISOString(),
                  }));

                addExistLecture(moduleId, lectureCreationDetails)
                  .then((res) => {
                    if ((res as any).data.success === false) {
                      showError("Failed to add lectures");
                      return;
                    }
                    onSuccess?.();
                    onClose();
                  })
                  .catch(() => {
                    showError("Failed to add lectures");
                  });
              });
            }}
          >
            Save
          </button>
        </div>
      </Modal>
    </>
  );
}
