"use client";
import type { LectureCreationDetail } from "@/types";
import type { LectureCategory } from "@/types/lecture-category";
import { useRouter } from "next/navigation";
import React, { useEffect, useState } from "react";
import { addLecture } from "@/actions/server/lecture/addLecture";
import { addLectureCategories } from "@/actions/server/lecture/addLectureCategories";
import { getLectureCategories } from "@/actions/server/lecture/getLectureCategories";
import { getLectureCategoryById } from "@/actions/server/lecture/getLectureCategoryById";
import { updateLectureCategoryById } from "@/actions/server/lecture/updateLectureCategoryById";
import {
  Input,
  Modal,
  ModalUploadImmediately,
  SelectCustom,
  Textarea,
} from "@/components";
import { Container } from "@/components/basics/Container";
import { InputSelect } from "@/components/basics/Input/InputSelect";
import { Sidebar } from "@/components/layout/sidebar";
import { useHeaderHeight } from "@/hooks";
import { useProfileDetailStore } from "@/stores";
import { showError, showMessageSuccess } from "@/utils";

function LectureCreator() {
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
  const height = useHeaderHeight();
  const [uploadFile, setUploadFile] = useState<"PDF" | "VIDEO" | null>(null);
  const [videoLink, setVideoLink] = useState("");
  const [lecture, setLecture] = useState<LectureCreationDetail>({
    name: "",
    description: "",
    content: "",
    level: 12,
    userId: user?.id || "",
    metadata: [],
    categories: [],
    public: true,
  });

  const [subject, setSubject] = useState<LectureCategory[]>([]);

  useEffect(() => {
    getLectureCategories().then((res) => {
      setSubject(res.data.content);
    });
  }, []);

  return (
    <div className="flex h-fit w-full" style={{ paddingTop: `${height}px` }}>
      <Sidebar />
      <div className="flex h-auto w-full justify-center">
        <div className="mt-8 h-auto w-3/4 p-4">
          <Container title="Lecture">
            <h2 className="pb-1 text-lg font-medium">Lecture name</h2>
            <Input
              placeholder="Enter lecture name"
              value={lecture.name}
              onChange={e =>
                setLecture(prev => ({ ...prev, name: e.target.value }))}
            />
            <h2 className="mt-3 pb-1 text-lg font-medium">Lecture content</h2>
            <Textarea
              placeholder="Enter lecture content"
              onChange={e =>
                setLecture(prev => ({ ...prev, content: e.target.value }))}
            />
            <h2 className="mt-3 pb-1 text-lg font-medium">Grade</h2>
            <InputSelect
              options={gradeList}
              placeholder={lecture.level.toString()}
              value={lecture.level.toString()}
              onChange={(e) => {
                if ((e as any).value) {
                  setLecture(prev => ({ ...prev, level: (e as any).value }));
                  if (lecture.categories && lecture.categories.length > 0) {
                    getLectureCategoryById(lecture.categories[0]).then(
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
                                : [lecture.level],
                            }).then(() => {
                              setLecture(prev => ({
                                ...prev,
                                categories: [res.data.id],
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
                            metadata: [
                              ...(prev.metadata || []),
                              {
                                dataLink: (value as any).url,
                                type: uploadFile,
                              },
                            ],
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
                            metadata: [
                              ...(prev.metadata || []),
                              {
                                dataLink: videoLink,
                                type: uploadFile,
                              },
                            ],
                          }));
                          setVideoLink("");
                          setUploadFile(null);
                        }}
                      >
                        Save
                      </button>
                    </Modal>
                  ))}

            {lecture.metadata.length > 0 && (
              <>
                <h2 className="mt-3 pb-1 text-xl font-medium">
                  Lecture metadata
                </h2>
                <div className="my-2 flex max-h-[200px] flex-col gap-2 overflow-y-auto rounded-lg border p-2">
                  {lecture.metadata.map((m, index) => (
                    <div key={m.dataLink} className="flex items-center gap-4">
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
                            metadata: prev.metadata.filter(
                              (_, i) => i !== index
                            ),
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
                        levels: value.levels.includes(Number(lecture.level))
                          ? value.levels
                          : [...value.levels, Number(lecture.level)],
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
                            res.data.levels.includes(Number(lecture.level))
                          ) {
                            setLecture(prev => ({
                              ...prev,
                              categories: [res.data.id],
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
                                      Number(lecture.level),
                                    ]),
                                  ]
                                : [lecture.level],
                            }).then(() => {
                              setLecture(prev => ({
                                ...prev,
                                categories: [res.data.id],
                              }));
                            });
                          }
                        }
                      });
                      setLecture(prev => ({
                        ...prev,
                        categories: [(e as any).value],
                      }));
                    }
                  }}
                />
              </div>
              {/* <div className="w-1/2">
                <h2 className="pb-1 text-lg font-medium">Publish Date</h2>
                <DatePicker />
              </div> */}
            </div>
            <button
              type="button"
              className="mt-4 rounded-xl bg-freshGreen px-6 py-2 font-bold text-white"
              onClick={() => {
                if (
                  !lecture.name ||
                  !lecture.content ||
                  !lecture.categories.length
                ) {
                  showError("Please fill all the fields");
                  return;
                }
                addLecture({
                  ...lecture,
                  userId: user?.id || "",
                }).then(() => {
                  router.push("/dashboard/teacher/lectures");
                  showMessageSuccess("Lecture Created");
                });
              }}
            >
              Save
            </button>
          </Container>
        </div>
      </div>
    </div>
  );
}

export default LectureCreator;
