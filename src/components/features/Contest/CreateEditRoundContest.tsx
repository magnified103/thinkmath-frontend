"use client";
import type {
  CreateAssignmentRequest,
  ProblemSetInAssignment,
} from "@/actions/server/assignment/createAssignment";
import type { AssignmentProblemDetail } from "@/actions/server/assignment/getAssignmentDetailTeacher";
import type { AssignmentProblemSet } from "@/types/assignment";
import { zodResolver } from "@hookform/resolvers/zod";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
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
import { getContestById } from "@/actions/server/contest";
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
import { APP_ROUTERS, DATE_FORMAT } from "@/constants";
import { useProfileDetailStore } from "@/stores";
import { showError, showMessageSuccess } from "@/utils";
import { sameDay } from "@/utils/others/sameDay";
import { ModalAddExam } from "./ModalAddExam";
import { transformAssignmentToForm } from "./utils";

export type ProblemData = AssignmentProblemSet & ProblemSetInAssignment;

const CreateEditRoundContest = () => {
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
  const [uploadExamModal, setUploadExamModal] = useState<boolean>(false);
  const [uploadProblemsModal, setUploadProblemsModal] =
    useState<boolean>(false);
  const [isOpenModalUpdate, setIsOpenModalUpdate] = useState<boolean>(false);
  const [nameContest, setNameContest] = useState<string>("");
  const [listProblem, setListProblem] = useState<ProblemData[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const { user } = useProfileDetailStore();
  const searchParams = useSearchParams();
  const router = useRouter();
  const pathname = usePathname();
  const match = pathname.match(/contest\/([^/]+)\//);
  const contestId = match ? match[1] : "";
  const assignmentId = searchParams?.get("assignmentId") ?? "";
  const daily = pathname.includes("daily-challenges");
  const intl = useIntl();
  const [examData, setExamData] = useState<{
    level: number | null;
    duration: number | null;
    submitLimit: number | null;
  }>({
    level: gradeList.length > 0 ? Number(gradeList[0].value) : null,
    duration: null,
    submitLimit: null,
  });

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
    },
  });

  const convertData = useCallback((data: AssignmentProblemDetail[]): ProblemData[] => {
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
  }, []);

  const getNameContest = useCallback(async () => {
    const resContest = await getContestById(contestId);
    const resData = resContest.data;
    if (!resData) {
      return;
    }
    setNameContest(resData.name);
    setLoading(false);
  }, [contestId]);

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
    setLoading(false);
  }, [assignmentId, form, convertData]);

  const handleDeleteProblem = (problemId: string) => {
    setListProblem(prev =>
      prev.filter(problem => problem.id !== problemId)
    );
  };

  useEffect(() => {
    if (contestId && !daily) {
      getNameContest();
    } else {
      setLoading(false);
    }
    if (!assignmentId) {
      return;
    }
    fillData();
  }, [contestId, daily, assignmentId, getNameContest, fillData]);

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
      contestId,
      classGroupId: null,
      classId: null,
      lectureId: null,
      moduleId: null,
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
      if (!contestId && daily) {
        router.push("/dashboard/teacher/daily-challenges");
      } else {
        router.push(`${APP_ROUTERS.TEACHER_LIST_CONTEST}/${contestId}`);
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
    const totalScorePercent = listProblem.reduce(
      (total, item) => total + item.scorePercent,
      0
    );
    return totalScorePercent === 100 || totalScorePercent === 0;
  }, [listProblem]);

  const handleEdit = async () => {
    const isValid = await form.trigger();
    if (!isValid) {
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
          maxScore: data.maxScore,
        },
        problemInAssignmentDto: data.problemSetsInAssignment,
      };
      // const dataEdit: EditAssignmentRequest = {
      //   name: data.name,
      //   openAt: data.openAt,
      //   publicTime: data.publicTime,
      //   closeAt: data.closeAt,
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

      if (!contestId && daily) {
        router.push("/dashboard/teacher/daily-challenges");
      } else {
        router.push(`${APP_ROUTERS.TEACHER_LIST_CONTEST}/${contestId}`);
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
            daily ? "daily challenge" : `assignment - Contest ${nameContest}`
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
                    value={problem.scorePercent}
                    onChange={e =>
                      handleChangeData(
                        problem.id,
                        "scorePercent",
                        Number(e.target.value)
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

export { CreateEditRoundContest };
