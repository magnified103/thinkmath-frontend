"use client";
import type {
  CreateAssignmentRequest,
  ProblemSetInAssignment,
} from "@/actions/server/assignment/createAssignment";
import type { AssignmentProblemDetail } from "@/actions/server/assignment/getAssignmentDetailTeacher";
import type { AssignmentProblemSet } from "@/types/assignment";
import type { ModuleCreation } from "@/types/modules";
import { zodResolver } from "@hookform/resolvers/zod";
import { usePathname, useRouter } from "next/navigation";
import React, { useCallback, useEffect, useMemo, useState } from "react";
import { useForm } from "react-hook-form";
import { useIntl } from "react-intl";
import { z } from "zod";
import {
  editAssignment,
  editProblemAssignment,
  getAssignmentDetailTeacher,
} from "@/actions/server/assignment";
import { createAssignment } from "@/actions/server/assignment/createAssignment";
import { getClassById } from "@/actions/server/classes";
import { getModulesByClass } from "@/actions/server/modules";
import { createModuleInClass } from "@/actions/server/modules/createModuleInClass";
import {
  BackButton,
  Button,
  DatePicker,
  Form,
  FormControl,
  Input,
  LoadingContainer,
  Modal,
  ModalUploadImmediately,
} from "@/components/basics";
import { InputSelect } from "@/components/basics/Input/InputSelect";
import { Table } from "@/components/basics/Table";
import { ModalAddExam } from "@/components/features/Contest/ModalAddExam";
import { transformAssignmentToForm } from "@/components/features/Contest/utils";
import { DATE_FORMAT } from "@/constants";
import { useProfileDetailStore } from "@/stores";
import { showError, showMessageSuccess } from "@/utils";
import { sameDay } from "@/utils/others/sameDay";

export type ProblemData = AssignmentProblemSet & ProblemSetInAssignment;

type Props = {
  classId: string;
  assignmentId?: string;
};

const AssignmentForm = ({ classId, assignmentId }: Props) => {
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
  const [isOpenModalUpdate, setIsOpenModalUpdate] = useState<boolean>(false);
  const [nameClass, setNameClass] = useState<string>("");
  const [uploadExamModal, setUploadExamModal] = useState<boolean>(false);
  const [uploadProblemsModal, setUploadProblemsModal] =
    useState<boolean>(false);
  const [listProblem, setListProblem] = useState<ProblemData[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [modules, setModules] = useState<{ id: string; name: string }[]>([]);
  const [moduleCreation, setModuleCreation] = useState<ModuleCreation>({
    name: "",
    classId,
    startedAt: new Date(),
    endedAt: new Date(),
  });
  const [examData, setExamData] = useState<{
    level: number | null;
    duration: number | null;
    submitLimit: number | null;
  }>({
    level: gradeList.length > 0 ? Number(gradeList[0].value) : null,
    duration: null,
    submitLimit: null,
  });
  const { user } = useProfileDetailStore();
  const pathname = usePathname();
  const router = useRouter();
  const daily = pathname.includes("daily-challenges");
  const intl = useIntl();

  const schemaCreateRound = z
    .object({
      name: z.string().min(1, `Please enter exam's name`),
      openAt: z.date({
        required_error: "Please select open at",
      }),
      publicTime: z.date({
        required_error: "Please select public time",
      }),
      closeAt: z.date({
        required_error: "Please select close at",
      }),
      moduleId: z.string({
        required_error: "Please select module",
      }),
    })
    .refine(
      data =>
        daily ? sameDay(data.openAt, data.closeAt) : data.closeAt > data.openAt,
      {
        message: daily
          ? "Open and close time must be on the same day"
          : "End time must be after start time",
        path: ["closeAt"],
      }
    )
    .refine(
      data =>
        daily
          ? data.closeAt > data.publicTime && sameDay(data.openAt, data.closeAt)
          : data.closeAt > data.publicTime,
      {
        message: daily
          ? "Open and close time must be on the same day"
          : "End time must be after public time",
        path: ["closeAt"],
      }
    );

  const form = useForm({
    resolver: zodResolver(schemaCreateRound),
    defaultValues: {
      name: "",
      openAt: new Date(),
      publicTime: new Date(),
      closeAt: new Date(),
      moduleId: "",
    },
  });

  const convertData = (data: AssignmentProblemDetail[]): ProblemData[] => {
    return data.map(
      ({
        problemSetDto,
        scorePercent,
        duration,
        allowViewDetail,
        allowViewScore,
        mixedOrder,
        submitLimit,
      }) => ({
        ...problemSetDto,
        problemSetId: problemSetDto.id,
        scorePercent,
        duration,
        allowViewDetail,
        allowViewScore,
        mixedOrder,
        submitLimit,
      })
    );
  };

  const handleAutoPercent = () => {
    if (listProblem.length === 0) {
      return;
    }

    const basePercent = Math.floor((100 / listProblem.length) * 100) / 100;
    const totalOthers = basePercent * (listProblem.length - 1);
    const firstPercent = Math.round((100 - totalOthers) * 100) / 100;

    setListProblem(prev =>
      prev.map((problem, index) => ({
        ...problem,
        scorePercent: index === 0 ? firstPercent : basePercent,
      }))
    );
  };

  const getNameContest = useCallback(async () => {
    const resClass = await getClassById(classId);
    const resData = resClass.data;
    if (!resData) {
      return;
    }
    setNameClass(resData.name);
    setLoading(false);
  }, [classId]);

  const fillData = useCallback(async () => {
    setLoading(true);
    if (!assignmentId) {
      return;
    }
    const resContest = await getAssignmentDetailTeacher(assignmentId);
    const resData = resContest.data;
    if (!resData) {
      return;
    }

    const problemsData = convertData(resData.problemSets);

    setListProblem(problemsData);
    const assignment = transformAssignmentToForm(resData.assignment);

    Object.entries(assignment).forEach(([key, value]) => {
      form.setValue(key as any, value);
    });
    // Ensure moduleId is populated so InputSelect can reflect the selected module in edit mode
    if ((resData as any).assignment?.moduleId) {
      form.setValue("moduleId", (resData as any).assignment.moduleId);
    }
    setLoading(false);
  }, [assignmentId, form]);

  const handleDeleteProblem = (problemId: string) => {
    setListProblem(prev =>
      prev.filter(problem => problem.id !== problemId)
    );
  };

  useEffect(() => {
    if (classId) {
      getNameContest();
      getModulesByClass(classId).then((res) => {
        setModules(
          res.data
            ? res.data.content.map((module: any) => ({
                id: module.id,
                name: module.name,
              }))
            : []
        );
      });
    } else {
      setLoading(false);
    }

    if (assignmentId) {
      void fillData();
    }
  }, [classId, assignmentId, getNameContest, fillData]);

  const handleChangeData = (
    problemId: string,
    field: keyof ProblemData,
    value: any
  ) => {
    setListProblem(prev =>
      prev.map(problem =>
        problem.id === problemId ? { ...problem, [field]: value } : problem
      )
    );
  };

  const createData = () => {
    const values = form.getValues();
    console.log("values", values);
    const problemSetsInAssignment: ProblemSetInAssignment[] = listProblem.map(
      item => ({
        problemSetId: item.id,
        scorePercent: item.scorePercent,
        duration: item.duration,
        allowViewDetail: item.allowViewDetail,
        allowViewScore: item.allowViewScore,
        mixedOrder: item.mixedOrder,
        submitLimit: item.submitLimit,
      })
    );
    const data: CreateAssignmentRequest = {
      ...values,
      openAt: values.openAt.toISOString(),
      closeAt: values.closeAt.toISOString(),
      publicTime: values.publicTime.toISOString(),
      submitLimit: 0,
      contestId: null,
      classGroupId: null,
      classId,
      lectureId: null,
      moduleId: values.moduleId,
      ownerId: user?.id ?? "",
      daily,
      maxScore: 100,
      problemSetsInAssignment,
    };
    return data;
  };

  const handleCreate = async () => {
    const isValid = await form.trigger();

    if (!isValid) {
      return;
    }

    try {
      setLoading(true);
      const data = createData();
      const res = await createAssignment(data);
      if ((res.data as any).error) {
        showError("Something went wrong");
        return;
      }
      showMessageSuccess(
        intl.formatMessage({
          id: "common.message.success",
        })
      );
      if (!classId && daily) {
        router.push("/dashboard/teacher/daily-challenges");
      } else {
        router.push(`/teacher/classes/${classId}#assignments`);
      }
    } catch {
      showError(
        intl.formatMessage({
          id: "common.errors.500",
        })
      );
    } finally {
      setLoading(false);
    }
  };

  const isValidTotalPercent = useMemo(() => {
    let totalScorePercent = 0;
    listProblem.forEach((item) => {
      totalScorePercent += item.scorePercent * 100;
      totalScorePercent = Math.round(totalScorePercent * 1000) / 1000;
    });
    totalScorePercent = totalScorePercent / 100;
    return totalScorePercent === 100 || totalScorePercent === 0;
  }, [listProblem]);

  const handleEdit = async () => {
    const isValid = await form.trigger();
    if (!isValid) {
      console.log("Form is not valid");
      return;
    }
    if (!isValidTotalPercent) {
      showError("The total score percent must be equal to 100");
      return;
    }
    try {
      setLoading(true);
      const data = createData();

      const dataEditProblem: any = {
        assignmentUpdateDto: {
          openAt: data.openAt,
          closeAt: data.closeAt,
          publicTime: data.publicTime,
          daily,
          name: data.name,
          moduleId: data.moduleId || "",
          maxScore: data.maxScore,
        },
        problemInAssignmentDto: data.problemSetsInAssignment,
      };
      console.log("dataEditProblem", dataEditProblem);
      // const dataEdit: EditAssignmentRequest = {
      //   name: data.name,
      //   openAt: data.openAt,
      //   publicTime: data.publicTime,
      //   closeAt: data.closeAt,
      //   moduleId: data.moduleId || "",
      //   daily,
      //   maxScore: data.maxScore,
      // };

      await editAssignment(assignmentId ?? "", dataEditProblem);
      await editProblemAssignment(assignmentId ?? "", dataEditProblem);

      showMessageSuccess(
        intl.formatMessage({
          id: "common.message.success",
        })
      );

      if (!classId && daily) {
        router.push("/dashboard/teacher/daily-challenges");
      } else {
        router.push(`/teacher/classes/${classId}#assignments`);
      }
    } catch {
      showError(
        intl.formatMessage({
          id: "common.errors.500",
        })
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <LoadingContainer
      loading={loading}
      className="md:w-[calc(100%-208px)] lg:w-[calc(100%-208px)] xl:w-[calc(100%-256px)]"
    >
      <div className="mx-auto w-[90%]">
        <BackButton />
      </div>
      <div className="mx-auto mt-4 flex w-[90%] flex-col gap-3 rounded-3xl border bg-white p-8 shadow-xl">
        <span className="text-3xl font-bold">
          {`${assignmentId ? "Edit" : "Create"} ${
            daily ? "daily challenge" : `assignment - Class ${nameClass}`
          }`}
        </span>
        <div className="h-px w-full bg-black"></div>
        <Form form={form} className="w-full">
          <FormControl
            name="name"
            label={<span className="text-lg font-medium">Name assignment</span>}
          >
            <Input />
          </FormControl>

          <div className="grid grid-cols-2 gap-10">
            <FormControl
              name="publicTime"
              label={<span className="text-lg font-medium">Public time</span>}
            >
              <DatePicker dateFormat={DATE_FORMAT.DMY_SPLIT_HM} showTimeInput />
            </FormControl>

            <FormControl
              name="openAt"
              label={<span className="text-lg font-medium">Start time</span>}
            >
              <DatePicker dateFormat={DATE_FORMAT.DMY_SPLIT_HM} showTimeInput />
            </FormControl>
          </div>
          <div className="grid grid-cols-2 gap-10">
            <FormControl
              name="closeAt"
              label={<span className="text-lg font-medium">End time</span>}
            >
              <DatePicker dateFormat={DATE_FORMAT.DMY_SPLIT_HM} showTimeInput />
            </FormControl>
            <div className="flex flex-col">
              <span className="text-lg font-medium">Module</span>
              <InputSelect
                options={modules.map(m => ({
                  label: m.name,
                  value: m.id || "",
                }))}
                placeholder="Select module"
                _custom
                value={form.watch("moduleId")}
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
                    startedAt: (moduleCreation.startedAt as Date).toISOString(),
                    endedAt: (moduleCreation.endedAt as Date).toISOString(),
                    isHidden: false,
                  }).then((res) => {
                    setModules(prev => [
                      ...prev,
                      { id: res.data.id, name: value.name },
                    ]);
                    form.setValue("moduleId", res.data.id);
                    setModuleCreation({
                      ...moduleCreation,
                      name: "",
                    });
                  });
                }}
                onChange={(value) => {
                  console.log("value", value);
                  form.setValue("moduleId", (value as any).value || "");
                }}
              />
            </div>
          </div>
        </Form>

        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Button
              name="Add exam"
              className="w-fit rounded-lg bg-freshGreen text-white"
              onClick={() => {
                setIsOpenModalUpdate(true);
              }}
            />
            {assignmentId && (
              <Button
                name="Upload exam"
                className="w-fit rounded-lg bg-freshGreen text-white"
                onClick={() => {
                  setUploadExamModal(true);
                }}
              />
            )}
          </div>
          <Button
            name="Auto Percent"
            className={`w-fit rounded-lg ${
              isValidTotalPercent ? "bg-freshGreen" : "bg-red-500"
            } text-white`}
            onClick={() => {
              handleAutoPercent();
            }}
          />
        </div>

        <div className="mt-5 flex h-auto w-full flex-col rounded-xl bg-[#FFFAF0]">
          {listProblem.length > 0 && (
            <Table
              data={listProblem.map((problem, index) => ({
                "stt": index + 1,
                "name": problem.name,
                "time": (
                  <input
                    value={problem.duration}
                    onChange={e =>
                      handleChangeData(
                        problem.id,
                        "duration",
                        Number(e.target.value)
                      )}
                  />
                ),
                "Submit time": (
                  <input
                    value={problem.submitLimit}
                    onChange={e =>
                      handleChangeData(
                        problem.id,
                        "submitLimit",
                        Number(e.target.value)
                      )}
                  />
                ),
                "Score percent": (
                  <input
                    type="number"
                    className="border-none outline-none focus:ring-black"
                    step="0.01"
                    value={problem.scorePercent}
                    onChange={e =>
                      handleChangeData(
                        problem.id,
                        "scorePercent",
                        Number.parseFloat(e.target.value) || 0
                      )}
                  />
                ),
                "See details": (
                  <input
                    type="checkbox"
                    className="rounded"
                    checked={problem.allowViewDetail}
                    onChange={e =>
                      handleChangeData(
                        problem.id,
                        "allowViewDetail",
                        e.target.checked
                      )}
                  />
                ),
                "See score": (
                  <input
                    type="checkbox"
                    className="rounded"
                    checked={problem.allowViewScore}
                    onChange={e =>
                      handleChangeData(
                        problem.id,
                        "allowViewScore",
                        e.target.checked
                      )}
                  />
                ),
                "Mix order": (
                  <input
                    type="checkbox"
                    className="rounded"
                    checked={problem.mixedOrder}
                    onChange={e =>
                      handleChangeData(
                        problem.id,
                        "mixedOrder",
                        e.target.checked
                      )}
                  />
                ),
                "action": (
                  <button
                    type="button"
                    onClick={() => handleDeleteProblem(problem.id)}
                  >
                    Delete
                  </button>
                ),
              }))}
            />
          )}
        </div>
        <div className="flex items-center justify-between">
          <Button
            name={assignmentId ? "Save" : "Add assignment"}
            className="w-fit rounded-lg"
            onClick={assignmentId ? handleEdit : handleCreate}
          />
          <Button
            name="Cancel"
            className="w-fit rounded-lg border-2 border-amberGold bg-transparent text-amberGold"
            onClick={() => {
              router.back();
            }}
          />
        </div>

        {uploadExamModal && (
          <Modal
            onClose={() => {
              setUploadExamModal(false);
            }}
            isOpen={uploadExamModal}
          >
            <div className="flex flex-col gap-4">
              <Input
                type="number"
                placeholder="Duration"
                value={examData.duration || ""}
                onChange={e =>
                  setExamData(prev => ({
                    ...prev,
                    duration: Number(e.target.value),
                  }))}
              />
              <Input
                type="number"
                placeholder="Submit limit"
                value={examData.submitLimit || ""}
                onChange={e =>
                  setExamData(prev => ({
                    ...prev,
                    submitLimit: Number(e.target.value),
                  }))}
              />
              <InputSelect
                options={gradeList}
                placeholder="Select level"
                value={examData.level ? String(examData.level) : ""}
                onChange={value =>
                  setExamData(prev => ({
                    ...prev,
                    level: Number((value as any).value),
                  }))}
              />
              <Button
                type="button"
                className="rounded-xl bg-freshGreen px-6 py-2 font-bold text-white"
                onClick={() => {
                  setUploadProblemsModal(true);
                }}
                disable={
                  !examData.level || !examData.duration || !examData.submitLimit
                }
                name="Upload problems"
              />
            </div>
          </Modal>
        )}

        {uploadProblemsModal && assignmentId && examData.level && (
          <ModalUploadImmediately
            title="Upload problems"
            isOpen={uploadProblemsModal}
            folderName="assigment-upload"
            onClose={() => setUploadProblemsModal(false)}
            type=".zip, .tex"
            assignmentId={assignmentId}
            examData={examData}
            setResult={(value) => {
              value && window.location.reload();
              setUploadProblemsModal(false);
              setUploadExamModal(false);
              setExamData({
                level: gradeList.length > 0 ? Number(gradeList[0].value) : null,
                duration: null,
                submitLimit: null,
              });
            }}
          />
        )}

        <ModalAddExam
          setListProblem={setListProblem}
          isOpenModalUpdate={isOpenModalUpdate}
          setIsOpenModalUpdate={setIsOpenModalUpdate}
        />
      </div>
    </LoadingContainer>
  );
};

export { AssignmentForm };
