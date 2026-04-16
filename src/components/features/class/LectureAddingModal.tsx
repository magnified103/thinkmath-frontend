import type { ExistLectureCreationDetail, LectureDetail } from "@/types";
import type { ModuleCreation } from "@/types/modules";
import { debounce } from "lodash-es";
import Image from "next/image";
import { useCallback, useEffect, useMemo, useState } from "react";
import { twMerge } from "tailwind-merge";
import { getLectureOwned } from "@/actions/server/lecture/getLecturesOwned";
import { searchLectureOwned } from "@/actions/server/lecture/searchLecturesOwned";
import { getModulesByClass } from "@/actions/server/modules";
import { createModuleInClass } from "@/actions/server/modules/createModuleInClass";
import { Checkbox, DatePicker, Input, Modal } from "@/components/basics";
import { InputSelect } from "@/components/basics/Input/InputSelect";
import { Pagination } from "@/components/ui/pagination";
import { DATE_FORMAT } from "@/constants";
import { showError } from "@/utils";

export type LectureAddingModalProps = {
  classId: string;
  isOpen: boolean;
  moduleId?:
    | {
      id: string;
      name: string;
    }
    | "all"
    | null;
  onClose: () => void;
  onChange?: (lectures: ExistLectureCreationDetail) => void;
};

export function LectureAddingModal({
  isOpen,
  onClose,
  moduleId,
  classId,
  onChange,
}: LectureAddingModalProps) {
  const [lectures, setLectures] = useState<LectureDetail[]>([]);
  const [existLectureCreation, setExistLectureCreation] =
    useState<ExistLectureCreationDetail>({
      lectureId: "",
      name: "",
      moduleId: "",
      moduleName: "",
      openAt: new Date(),
      closeAt: new Date(),
      open: true,
    });
  const [moduleCreation, setModuleCreation] = useState<ModuleCreation>({
    name: "",
    classId,
    startedAt: new Date(),
    endedAt: new Date(),
  });
  const [currentPage, setCurrentPage] = useState<number>(1);
  const [totalPage, setTotalPage] = useState<number>(0);
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [modules, setModules] = useState<{ id: string; name: string }[]>([]);

  const fetchLectures = useCallback(async (query: string, page: number) => {
    try {
      if (query) {
        const res = await searchLectureOwned(query, page);
        setLectures(res.data.content);
        setTotalPage(res.data.totalPages);
      } else {
        const res = await getLectureOwned(page);
        setLectures(res.data.content);
        setTotalPage(res.data.totalPages);
      }
    } catch (error) {
      console.error("Failed to fetch:", error);
      setLectures([]);
      setTotalPage(0);
    }
  }, []);

  const searchDebounced = useMemo(() => {
    return debounce((query: string, page: number) => {
      fetchLectures(query, page);
    }, 500);
  }, [fetchLectures]);

  useEffect(() => {
    getModulesByClass(classId).then((res) => {
      setModules((res.data as any).content);
    });
  }, [classId]);

  useEffect(() => {
    if (isOpen) {
      if (searchQuery) {
        setCurrentPage(1);
        searchDebounced(searchQuery, currentPage);
      } else {
        fetchLectures(searchQuery, currentPage);
      }
    }

    return () => {
      searchDebounced.cancel();
    };
  }, [searchQuery, currentPage, isOpen, searchDebounced, fetchLectures]);

  useEffect(() => {
    if (!isOpen) {
      setLectures([]);
      setExistLectureCreation({
        lectureId: "",
        name: "",
        moduleId: moduleId ? (moduleId === "all" ? "" : moduleId.id) : "",
        moduleName: moduleId ? (moduleId === "all" ? "" : moduleId.name) : "",
        openAt: new Date(),
        closeAt: new Date(),
        open: true,
      });
      setCurrentPage(1);
      setTotalPage(0);
      setSearchQuery("");
      searchDebounced.cancel();
    }
  }, [isOpen, searchDebounced, moduleId]);

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title="Add Existing Lecture"
      dialogPanelClassName="w-[80vw] md:w-[70vw]"
    >
      <Input
        placeholder="Search lectures..."
        className="mb-4"
        onChange={(e) => {
          setSearchQuery(e.target.value);
        }}
      />
      <div className="grid grid-cols-[repeat(auto-fill,minmax(140px,1fr))] gap-6 pt-5">
        {lectures &&
          lectures.map(item => (
            <div className="flex max-w-40 flex-col px-1" key={item.id}>
              <button
                type="button"
                className={twMerge(
                  "relative flex max-w-40 flex-col rounded-lg border bg-white text-left shadow-lg duration-300 hover:scale-110",
                  existLectureCreation.lectureId === item.id
                    ? "border-4 border-amberGold"
                    : "border border-gray-200"
                )}
                onClick={() => {
                  setExistLectureCreation({
                    ...existLectureCreation,
                    lectureId:
                      existLectureCreation.lectureId === item.id
                        ? ""
                        : (item.id as string),
                    name:
                      existLectureCreation.lectureId === item.id
                        ? ""
                        : item.name,
                  });
                }}
              >
                <Image
                  src="/images/cover.png"
                  alt="cover"
                  width={160}
                  height={200}
                  className="h-44 w-full max-w-40 rounded-t-lg object-cover"
                />
                <div className="flex flex-col p-1">
                  <h3 className="truncate text-xs font-bold">{item.name}</h3>
                </div>
              </button>
            </div>
          ))}
      </div>
      <div className="mt-4 flex justify-center">
        <Pagination
          currentPage={currentPage}
          setCurrentPage={setCurrentPage}
          totalPages={totalPage}
        />
      </div>
      {existLectureCreation.lectureId && (
        <div className="flex items-end justify-between">
          <div className="flex flex-col gap-2">
            <div className="flex items-center gap-2">
              <h2>Open Lecture</h2>
              <Checkbox
                name="openLecture"
                checked={existLectureCreation.open}
                onChange={(e) => {
                  setExistLectureCreation(prev => ({
                    ...prev,
                    open: e.target.checked,
                  }));
                }}
              />
            </div>
            <div className="flex items-center gap-2">
              <div>
                <h2>Open At</h2>
                <DatePicker
                  className="w-full"
                  dateFormat={DATE_FORMAT.DMY_SPLIT_HM}
                  showTimeInput
                  value={existLectureCreation.openAt.toString()}
                  onChange={(date) => {
                    setExistLectureCreation(prev => ({
                      ...prev,
                      openAt: date,
                    }));
                  }}
                />
              </div>
              <div>
                <h2>Close At</h2>
                <DatePicker
                  className="w-full"
                  dateFormat={DATE_FORMAT.DMY_SPLIT_HM}
                  showTimeInput
                  value={existLectureCreation.closeAt.toString()}
                  onChange={(date) => {
                    setExistLectureCreation(prev => ({
                      ...prev,
                      closeAt: date,
                    }));
                    if (date < existLectureCreation.openAt) {
                      showError("Close At must be after Open At");
                    }
                  }}
                />
              </div>
            </div>
            {!moduleId ||
              (moduleId === "all" && (
                <InputSelect
                  options={modules.map(m => ({
                    label: m.name,
                    value: m.id || "",
                  }))}
                  placeholder="Select module"
                  _custom
                  customTitle="Create module"
                  customPlaceholder="Enter module name"
                  render={({ onCustomChange }) => (
                    <div className="flex gap-3">
                      <div className="w-1/2">
                        <h2>Started At</h2>
                        <DatePicker
                          className="w-full"
                          dateFormat={DATE_FORMAT.DMY_SPLIT_HM}
                          showTimeInput
                          value={moduleCreation.startedAt.toString()}
                          onChange={(date) => {
                            setModuleCreation(prev => ({
                              ...prev,
                              startedAt: date,
                            }));
                            onCustomChange({
                              startedAt: date,
                              endedAt: moduleCreation.endedAt,
                            });
                          }}
                        />
                      </div>
                      <div className="w-1/2">
                        <h2>Ended At</h2>
                        <DatePicker
                          className="w-full"
                          dateFormat={DATE_FORMAT.DMY_SPLIT_HM}
                          showTimeInput
                          value={moduleCreation.endedAt.toString()}
                          onChange={(date) => {
                            setModuleCreation(prev => ({
                              ...prev,
                              endedAt: date,
                            }));
                            if (date < moduleCreation.startedAt) {
                              showError("Ended At must be after Started At");
                              return;
                            }

                            onCustomChange({
                              startedAt: moduleCreation.startedAt,
                              endedAt: date,
                            });
                          }}
                        />
                      </div>
                    </div>
                  )}
                  onCustomChange={(value) => {
                    createModuleInClass({
                      classId,
                      name: value.name,
                      startedAt: (
                        moduleCreation.startedAt as Date
                      ).toISOString(),
                      endedAt: (moduleCreation.endedAt as Date).toISOString(),
                      isHidden: false,
                    }).then((res) => {
                      setModules(prev => [
                        ...prev,
                        { id: res.data.id, name: value.name },
                      ]);
                      setExistLectureCreation({
                        ...existLectureCreation,
                        moduleId: res.data.id,
                      });
                      setModuleCreation({
                        ...moduleCreation,
                        name: "",
                      });
                    });
                  }}
                  onChange={(value) => {
                    setExistLectureCreation({
                      ...existLectureCreation,
                      moduleId: (value as any).value,
                      moduleName: (value as any).label,
                    });
                  }}
                />
              ))}
          </div>

          <div className="mt-4 flex justify-end gap-2">
            <button
              type="button"
              onClick={onClose}
              className="rounded-xl bg-gray-300 px-4 py-2 text-gray-700 duration-200 hover:scale-105"
            >
              Cancel
            </button>
            <button
              type="button"
              onClick={() => {
                onChange?.(existLectureCreation);
                onClose();
              }}
              className="rounded-xl bg-amberGold px-4 py-2 text-white duration-200 hover:scale-105"
            >
              Add Lecture
            </button>
          </div>
        </div>
      )}
    </Modal>
  );
}
