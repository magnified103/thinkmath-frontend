"use client";
import type { LectureInClassCreationDetail } from "@/types";
import type { LectureCategory } from "@/types/lecture-category";
import type { ModuleCreation } from "@/types/modules";
import { useRouter } from "next/navigation";
import React, { useCallback, useEffect, useState } from "react";
import { addLectureCategories } from "@/actions/server/lecture/addLectureCategories";
import { addLectureInClass } from "@/actions/server/lecture/addLectureInClass";
import { getLectureCategories } from "@/actions/server/lecture/getLectureCategories";
import { getLectureCategoryById } from "@/actions/server/lecture/getLectureCategoryById";
import { updateLectureCategoryById } from "@/actions/server/lecture/updateLectureCategoryById";
import { getModulesByClass } from "@/actions/server/modules";
import { createModuleInClass } from "@/actions/server/modules/createModuleInClass";
import {
  BackButton,
  Checkbox,
  DatePicker,
  Input,
  Modal,
  ModalUploadImmediately,
  SelectCustom,
  Textarea,
} from "@/components";
import { Container } from "@/components/basics/Container";
import { InputSelect } from "@/components/basics/Input/InputSelect";
import { DATE_FORMAT } from "@/constants";
import { useProfileDetailStore } from "@/stores";
import { showError, showMessageSuccess } from "@/utils";

export type LectureClassEditorProps = {
  classId: string;
};

export function LectureClassEditor({ classId }: LectureClassEditorProps) {
  const gradeList = [
    { label: "1", value: "1" },
    { label: "2", value: "2" },
    { label: "3", value: "3" },
    { label: "4", value: "4" },
    { label: "5", value: "5" },
    { label: "6", value: "6" },
    { label: "7", value: "7" },
    { label: "8", value: "8" },
    { label: "9", value: "9" },
    { label: "10", value: "10" },
    { label: "11", value: "11" },
    { label: "12", value: "12" },
  ];
  const { user } = useProfileDetailStore();
  const router = useRouter();
  const [uploadFile, setUploadFile] = useState<"PDF" | "VIDEO" | null>(null);
  const [videoLink, setVideoLink] = useState("");
  const [lecture, setLecture] = useState<LectureInClassCreationDetail>({
    createDto: {
      name: "",
      description: "",
      content: "",
      level: 12,
      userId: user?.id || "",
      metadata: [],
      categories: [],
      public: true,
    },
    moduleId: "",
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

  const [subject, setSubject] = useState<LectureCategory[]>([]);
  const [modules, setModules] = useState<{ id: string; name: string }[]>([]);

  const fetchInitialData = useCallback(() => {
    getLectureCategories().then((res) => {
      setSubject(res.data.content);
    });
    getModulesByClass(classId).then((res) => {
      setModules((res.data as any).content || []);
    });
  }, [classId]);

  useEffect(() => {
    fetchInitialData();
  }, [fetchInitialData]);

  return (
    <div className="flex h-auto w-full justify-center">
      <div className="mt-4 flex h-auto w-3/4 flex-col gap-4">
        <BackButton />

        <Container title="Lecture">
          <h2 className="pb-1 text-lg font-medium">Lecture name</h2>
          <Input
            placeholder="Enter lecture name"
            value={lecture.createDto.name}
            onChange={e =>
              setLecture(prev => ({
                ...prev,
                createDto: { ...prev.createDto, name: e.target.value },
              }))}
          />
          <h2 className="mt-3 pb-1 text-lg font-medium">Lecture content</h2>
          <Textarea
            placeholder="Enter lecture content"
            onChange={e =>
              setLecture(prev => ({
                ...prev,
                createDto: { ...prev.createDto, content: e.target.value },
              }))}
          />
          <h2 className="mt-3 pb-1 text-lg font-medium">Grade</h2>
          <InputSelect
            options={gradeList}
            placeholder={lecture.createDto.level.toString()}
            value={lecture.createDto.level.toString()}
            onChange={(e) => {
              if ((e as any).value) {
                setLecture(prev => ({
                  ...prev,
                  createDto: { ...prev.createDto, level: (e as any).value },
                }));
                if (
                  lecture.createDto.categories &&
                  lecture.createDto.categories.length > 0
                ) {
                  getLectureCategoryById(lecture.createDto.categories[0]).then(
                    (res) => {
                      if (res.data) {
                        if (
                          res.data.levels &&
                          res.data.levels.includes(Number((e as any).value))
                        ) {
                          /* empty */
                        } else {
                          updateLectureCategoryById({
                            id: res.data.id,
                            name: res.data.name,
                            description: res.data.description,
                            levels: res.data.levels
                              ? [
                                  ...new Set([
                                    ...res.data.levels,
                                    Number((e as any).value),
                                  ]),
                                ]
                              : [lecture.createDto.level],
                          }).then(() => {
                            setLecture(prev => ({
                              ...prev,
                              createDto: {
                                ...prev.createDto,
                                categories: [res.data.id],
                              },
                            }));
                          });
                        }
                      }
                    }
                  );
                }
              }
            }}
          />

          <div className="mt-4 flex items-center gap-4">
            <button
              type="button"
              className="rounded-lg bg-amberGold px-6 py-2 font-bold text-black"
              onClick={() => {
                setUploadFile("VIDEO");
              }}
            >
              Upload video
            </button>
            <button
              type="button"
              className="rounded-lg bg-amberGold px-6 py-2 font-bold text-black"
              onClick={() => {
                setUploadFile("PDF");
              }}
            >
              Upload pdf
            </button>
          </div>
          {uploadFile &&
            ["PDF", "VIDEO"].includes(uploadFile || "") &&
            (uploadFile === "PDF"
              ? (
                  <ModalUploadImmediately
                    folderName="lecture-metadata"
                    type=".pdf"
                    isOpen
                    onClose={() => {
                      setUploadFile(null);
                    }}
                    setResult={(value) => {
                      if (value) {
                        setLecture(prev => ({
                          ...prev,
                          createDto: {
                            ...prev.createDto,
                            metadata: [
                              ...(prev.createDto.metadata || []),
                              {
                                dataLink: (value as any).url,
                                type: uploadFile,
                              },
                            ],
                          },
                        }));
                        setUploadFile(null);
                      }
                    }}
                  />
                )
              : (
                  <Modal
                    isOpen
                    onClose={() => {
                      setUploadFile(null);
                    }}
                  >
                    <Input
                      placeholder="Enter video link"
                      onChange={(e) => {
                        setVideoLink(e.target.value);
                      }}
                      value={videoLink}
                    />
                    <button
                      type="button"
                      className="mt-4 rounded-xl bg-amberGold px-6 py-2 font-bold text-white"
                      onClick={() => {
                        setLecture(prev => ({
                          ...prev,
                          createDto: {
                            ...prev.createDto,
                            metadata: [
                              ...(prev.createDto.metadata || []),
                              {
                                dataLink: videoLink,
                                type: uploadFile,
                              },
                            ],
                          },
                        }));
                        setVideoLink("");
                        setUploadFile(null);
                      }}
                    >
                      Save
                    </button>
                  </Modal>
                ))}

          {lecture.createDto.metadata.length > 0 && (
            <>
              <h2 className="mt-3 pb-1 text-xl font-medium">
                Lecture metadata
              </h2>
              <div className="my-2 flex max-h-[200px] flex-col gap-2 overflow-y-auto rounded-lg border p-2">
                {lecture.createDto.metadata.map((m, index) => (
                  <div key={`${m.type}-${m.dataLink}`} className="flex items-center gap-4">
                    <p className="rounded-lg bg-slate-200 px-3 py-1">
                      {m.type}
                    </p>
                    <a
                      href={m.dataLink}
                      target="_blank"
                      rel="noreferrer"
                      className="line-clamp-1 w-full overflow-hidden whitespace-nowrap"
                    >
                      {m.dataLink.split("/").pop()}
                    </a>
                    <button
                      type="button"
                      className="rounded-lg bg-amberGold px-6 py-2 font-bold text-black"
                      onClick={() => {
                        setLecture(prev => ({
                          ...prev,
                          createDto: {
                            ...prev.createDto,
                            metadata: prev.createDto.metadata.filter(
                              (_, i) => i !== index
                            ),
                          },
                        }));
                      }}
                    >
                      Remove
                    </button>
                  </div>
                ))}
              </div>
            </>
          )}
          <div className="mt-4 flex items-center gap-4">
            <div className="w-1/2">
              <h2 className="pb-1 text-lg font-medium">Subject</h2>
              <InputSelect
                options={subject.map(s => ({
                  label: s.name,
                  value: s.id || "",
                }))}
                placeholder="Select subject"
                _custom
                customTitle="Add subject"
                customPlaceholder="Enter subject"
                render={({ onCustomChange }) => (
                  <>
                    <h2>Grade</h2>
                    <SelectCustom
                      options={gradeList}
                      placeholder="Select grades"
                      onChange={(value) => {
                        onCustomChange({
                          levels: value.map(Number),
                        });
                      }}
                    />
                  </>
                )}
                onCustomChange={(value: any) => {
                  if (value) {
                    if (!value.name || value.name.trim() === "") {
                      showError("Please fill all fields");
                      return;
                    }
                    addLectureCategories({
                      name: value.name,
                      description: value.name,
                      userId: user?.id || "",
                      levels: value.levels.includes(
                        Number(lecture.createDto.level)
                      )
                        ? value.levels
                        : [...value.levels, Number(lecture.createDto.level)],
                    }).then((res) => {
                      setSubject(prev => [...prev, res.data]);
                      setLecture(prev => ({
                        ...prev,
                        categories: [res.data.id],
                      }));
                    });
                  } else {
                    showError("Please fill all fields");
                  }
                }}
                onChange={(e: any) => {
                  if ((e as any).value) {
                    getLectureCategoryById((e as any).value).then((res) => {
                      if (res.data) {
                        if (
                          res.data.levels &&
                          res.data.levels.includes(
                            Number(lecture.createDto.level)
                          )
                        ) {
                          setLecture(prev => ({
                            ...prev,
                            createDto: {
                              ...prev.createDto,
                              categories: [res.data.id],
                            },
                          }));
                        } else {
                          updateLectureCategoryById({
                            id: res.data.id,
                            name: res.data.name,
                            description: res.data.description,
                            levels: res.data.levels
                              ? [
                                  ...new Set([
                                    ...res.data.levels,
                                    Number(lecture.createDto.level),
                                  ]),
                                ]
                              : [lecture.createDto.level],
                          }).then(() => {
                            setLecture(prev => ({
                              ...prev,
                              createDto: {
                                ...prev.createDto,
                                categories: [res.data.id],
                              },
                            }));
                          });
                        }
                      }
                    });
                    setLecture(prev => ({
                      ...prev,
                      createDto: {
                        ...prev.createDto,
                        categories: [(e as any).value],
                      },
                    }));
                  }
                }}
              />
            </div>
            <div className="w-1/2">
              <h2 className="pb-1 text-lg font-medium">Module</h2>
              <InputSelect
                options={modules.map(m => ({
                  label: m.name,
                  value: m.id || "",
                }))}
                placeholder="Select module"
                value={lecture.moduleId}
                _custom
                customTitle="Create module"
                customPlaceholder="Enter module name"
                render={({ onCustomChange }) => (
                  <>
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
                  </>
                )}
                onCustomChange={(value) => {
                  createModuleInClass({
                    classId,
                    name: value.name,
                    startedAt: (moduleCreation.startedAt as Date).toISOString(),
                    endedAt: (moduleCreation.endedAt as Date).toISOString(),
                    isHidden: false,
                  }).then((res) => {
                    setModules(prev => [
                      ...prev,
                      { id: res.data.id, name: value.name },
                    ]);
                    setLecture(prev => ({
                      ...prev,
                      moduleId: res.data.id,
                    }));
                    setModuleCreation({
                      ...moduleCreation,
                      name: "",
                    });
                  });
                }}
                onChange={(value) => {
                  if ((value as any).value) {
                    setLecture(prev => ({
                      ...prev,
                      moduleId: (value as any).value,
                    }));
                  }
                }}
              />
            </div>
          </div>
          <div className="mt-4 flex items-center gap-4">
            <div className="w-1/3">
              <h2 className="pb-1 text-lg font-medium">Open Lecture</h2>
              <Checkbox
                name="openLecture"
                checked={lecture.open}
                onChange={(e) => {
                  setLecture(prev => ({
                    ...prev,
                    open: e.target.checked,
                  }));
                }}
              />
            </div>
            <div className="w-1/3">
              <h2 className="pb-1 text-lg font-medium">Open At</h2>
              <DatePicker
                className="w-full"
                dateFormat={DATE_FORMAT.DMY_SPLIT_HM}
                showTimeInput
                value={lecture.openAt.toString()}
                onChange={(date) => {
                  setLecture(prev => ({ ...prev, openAt: date }));
                }}
              />
            </div>
            <div className="w-1/3">
              <h2 className="pb-1 text-lg font-medium">Close At</h2>
              <DatePicker
                className="w-full"
                dateFormat={DATE_FORMAT.DMY_SPLIT_HM}
                showTimeInput
                value={lecture.closeAt.toString()}
                onChange={(date) => {
                  if (date < lecture.openAt) {
                    showError("Close At must be after Open At");
                    return;
                  }
                  setLecture(prev => ({ ...prev, closeAt: date }));
                }}
              />
            </div>
          </div>
          <button
            type="button"
            className="mt-4 rounded-xl bg-freshGreen px-6 py-2 font-bold text-white"
            onClick={() => {
              console.log(lecture);
              if (
                !lecture.createDto.name ||
                !lecture.createDto.content ||
                lecture.createDto.categories.length === 0 ||
                !user?.id
              ) {
                showError("Please fill all the fields");
                return;
              }
              setLecture(prev => ({
                ...prev,
                createDto: {
                  ...prev.createDto,
                  userId: user?.id,
                },
              }));
              addLectureInClass(lecture).then(() => {
                router.push("/teacher/classes");
                showMessageSuccess("Lecture Created");
              });
            }}
          >
            Save
          </button>
        </Container>
      </div>
    </div>
  );
}
