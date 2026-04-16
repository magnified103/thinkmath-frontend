"use client";

import type { ClassLectureDto } from "@/types/lecture/class-lecture";
import { ChevronDownIcon } from "@heroicons/react/24/outline";
import { useRouter } from "next/navigation";
import React, { useEffect, useState } from "react";
import { BiDotsVerticalRounded } from "react-icons/bi";
import { IoMdAdd } from "react-icons/io";
import { getLectureTeacherByClassId } from "@/actions/server/lecture/getLectureTeacherByClassId";
import { getLectureTeacherByModuleId } from "@/actions/server/lecture/getTeacherLectureByModule";
import { getModulesByClass } from "@/actions/server/modules";
import { createModuleInClass } from "@/actions/server/modules/createModuleInClass";
import { DatePicker, Input, ManagerButton, Modal } from "@/components";
import { ModuleEditor } from "@/components/modules/ModuleEditor";
import { Pagination } from "@/components/ui/pagination";
import { DashboardSelection } from "@/components/users/Selection";
import { DATE_FORMAT } from "@/constants";
import { showError, showMessageSuccess } from "@/utils";
import { LectureListItem } from "./LectureListItem";
import { ListOwnedLectureAddingModal } from "./ListOwnedLectureAddingModal";

const renderNodata = () => {
  return (
    <div className="flex items-center justify-between border bg-[#F6F6F6] text-[#7F7F7F]">
      <button
        type="button"
        className="flex cursor-default items-center gap-1 px-3"
      >
        <ChevronDownIcon className="size-5" strokeWidth={2} />

        <span className="text-xl font-semibold">No Lectures</span>
      </button>
      <div className="flex items-center gap-2">
        <IoMdAdd className="size-10" />
        <BiDotsVerticalRounded size={24} onClick={() => {}} />
      </div>
    </div>
  );
};

const ListLecture = ({ classId }: { classId: string }) => {
  const router = useRouter();
  const [currentPage, setCurrentPage] = useState(1);
  const [lectures, setLectures] = useState<ClassLectureDto[]>([]);
  const [ownedLecturesAddingModal, setOwnedLecturesAddingModal] =
    useState<boolean>(false);
  const [allModules, setAllModules] = useState<{ id: string; name: string }[]>([
    { id: "all", name: "all" },
  ]);
  const [moduleCreation, setModuleCreation] = useState({
    name: "",
    startedAt: new Date(),
    endedAt: new Date(),
    isHidden: false,
  });
  const [moduleAddingModal, setModuleAddingModal] = useState<boolean>(false);
  const [selectedModule, setSelectedModule] = useState<string>("all");
  const [searchModule, setSearchModule] = useState<string>("");

  const totalPages = 1;

  const filteredModules = searchModule
    ? allModules.filter(module =>
        module.name.toLowerCase().includes(searchModule.toLowerCase())
      )
    : allModules;

  useEffect(() => {
    getModulesByClass(classId).then((res) => {
      setAllModules([
        { id: "all", name: "all" },
        ...(res.data
          ? res.data.content.map((module: any) => ({
              id: module.id,
              name: module.name,
            }))
          : []),
      ]);
    });
  }, [classId, currentPage]);

  useEffect(() => {
    if (selectedModule !== "all") {
      getLectureTeacherByModuleId(selectedModule, currentPage).then((res) => {
        setLectures(
          res.data
            ? [
                ...res.data.content.map((item: any) => ({
                  lectureModule: item,
                })),
              ]
            : []
        );
      });
    } else {
      getLectureTeacherByClassId(classId, currentPage).then((res) => {
        setLectures(res.data ? res.data.content : []);
        console.log(res.data);
      });
    }
  }, [selectedModule, classId, currentPage]);

  return (
    <div className="w-full">
      <Modal
        isOpen={moduleAddingModal}
        onClose={() => setModuleAddingModal(false)}
        title="Add Module"
      >
        <Input
          value={moduleCreation.name}
          onChange={(e) => {
            setModuleCreation(prev => ({
              ...prev,
              name: e.target.value,
            }));
          }}
          placeholder="Enter module name"
          className="mb-4"
        />
        {/* add checkbox is hidden */}
        <div className="mb-4 flex w-fit items-center gap-2">
          Hidden
          <input
            type="checkbox"
            className="size-4 rounded-md border border-gray-300"
            value={moduleCreation.isHidden ? "true" : "false"}
            onChange={(e) => {
              setModuleCreation(prev => ({
                ...prev,
                isHidden: e.target.checked,
              }));
            }}
          />
        </div>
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
                if (date < moduleCreation.startedAt) {
                  showError("Ended At must be after Started At");
                  return;
                }
                setModuleCreation(prev => ({
                  ...prev,
                  endedAt: date,
                }));
              }}
            />
          </div>
        </div>
        <div className="mt-4 flex justify-end">
          <button
            type="button"
            className="mr-2 rounded-xl bg-slate-200 px-4 py-2 text-black duration-200 hover:scale-105"
            onClick={() => {
              setModuleCreation({
                name: "",
                startedAt: new Date(),
                endedAt: new Date(),
                isHidden: false,
              });
              setModuleAddingModal(false);
            }}
          >
            Cancel
          </button>
          <button
            type="button"
            onClick={() => {
              if (!moduleCreation.name) {
                showError("Module name is required");
                return;
              }
              if (!moduleCreation.startedAt || !moduleCreation.endedAt) {
                showError("Please select both Started At and Ended At");
                return;
              }
              if (moduleCreation.startedAt >= moduleCreation.endedAt) {
                showError("Ended At must be after Started At");
                return;
              }

              createModuleInClass({
                classId,
                name: moduleCreation.name,
                startedAt: moduleCreation.startedAt.toISOString(),
                endedAt: moduleCreation.endedAt.toISOString(),
                isHidden: moduleCreation.isHidden,
              }).then((res) => {
                if (res.data) {
                  setModuleAddingModal(false);
                  setModuleCreation({
                    name: "",
                    startedAt: new Date(),
                    endedAt: new Date(),
                    isHidden: false,
                  });
                  showMessageSuccess("Module created successfully");
                  window.location.reload();
                } else {
                  showError("Failed to create module");
                }
              });
            }}
            className="rounded-xl bg-amberGold px-4 py-2 text-white duration-200 hover:scale-105"
          >
            Save
          </button>
        </div>
      </Modal>
      <ListOwnedLectureAddingModal
        isOpen={ownedLecturesAddingModal}
        selectedModule={
          selectedModule === "all"
            ? "all"
            : allModules.find(m => m.id === selectedModule) || "all"
        }
        classId={classId}
        onClose={() => setOwnedLecturesAddingModal(false)}
        lecturesData={lectures.map((item) => {
          console.log(item);
          return {
            id: item.lectureModule.lecture.id,
            name: item.lectureModule.lecture.name,
            moduleId: item.lectureModule.module.id,
            moduleName: item.lectureModule.module.name,
            openAt: item.lectureModule.openAt,
            closeAt: item.lectureModule.closeAt,
          };
        })}
        onSuccess={() => {
          // getLectureTeacherByClassId(classId, currentPage).then((res) => {
          //   setLectures(res.data ? res.data.content : []);
          // });
          // getModulesByClass(classId).then((res) => {
          //   setAllModules([
          //     { id: "all", name: "all" },
          //     ...(res.data
          //       ? res.data.content.map((module: any) => ({
          //           id: module.id,
          //           name: module.name,
          //         }))
          //       : []),
          //   ]);
          // });
          window.location.reload();
          setOwnedLecturesAddingModal(false);
        }}
      />
      <div className="flex w-full justify-between">
        <div className="w-3/4 overflow-x-auto overflow-y-visible rounded-b-[30px] rounded-t-[13px] bg-white shadow-[0px_4px_4px_rgba(0,0,0,0.2)]">
          <div className="flex w-full flex-col gap-4">
            {lectures?.length > 0
              ? lectures.map((item) => {
                  return (
                    // <DropdownExercise
                    //   key={item.id}
                    //   data={item}
                    // />
                    <LectureListItem
                      key={item.lectureModule.lecture.id}
                      lectureId={item.lectureModule.lecture.id}
                      name={item.lectureModule.lecture.name}
                      openAt={new Date(item.lectureModule.openAt)}
                      closeAt={new Date(item.lectureModule.closeAt)}
                      classId={classId}
                    />
                  );
                })
              : renderNodata()}
          </div>
        </div>

        <div className="flex flex-col gap-2">
          <DashboardSelection
            options={filteredModules.map(
              (module: { id: string; name: string }) => ({
                label: module.name,
                value: module.id ?? (module.name === "all" ? "all" : ""),
              })
            )}
            isSearchable
            placeholder="Select Module"
            onChange={(e: any) => {
              setSelectedModule(e.value);
            }}
            onValueChange={value => setSearchModule(value)}
          />
          <ManagerButton
            onClick={() => {
              router.push(`/teacher/classes/${classId}/lectures/create`);
            }}
            content="Create Lecture"
            icon={<IoMdAdd />}
          />
          <ManagerButton
            onClick={() => {
              setOwnedLecturesAddingModal(true);
            }}
            content="Add Lecture"
            icon={<IoMdAdd />}
          />
          <ManagerButton
            onClick={() => {
              setModuleAddingModal(true);
            }}
            content="Add Module"
            icon={<IoMdAdd />}
          />
          <ModuleEditor
            classId={classId}
            onChange={() => {
              getModulesByClass(classId).then((res) => {
                setAllModules([
                  { id: "all", name: "all" },
                  ...(res.data
                    ? res.data.content.map((module: any) => ({
                        id: module.id,
                        name: module.name,
                      }))
                    : []),
                ]);
              });
            }}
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

export { ListLecture };
