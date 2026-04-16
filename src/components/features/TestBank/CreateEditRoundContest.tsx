"use client";
import type {
  CreateAssignmentRequest,
  ProblemSetInAssignment,
} from "@/actions/server/assignment/createAssignment";
import type { EditProblemAssignmentParam } from "@/actions/server/assignment/editProblemAssignment";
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
  Button,
  DatePicker,
  Form,
  FormControl,
  Input,
  LoadingContainer,
} from "@/components/basics";
import { Table } from "@/components/basics/Table";
import { APP_ROUTERS, DATE_FORMAT } from "@/constants";
import { useProfileDetailStore } from "@/stores";
import { showError, showMessageSuccess } from "@/utils";
import { ModalAddExam } from "./ModalAddExam";
import { transformAssignmentToForm } from "./utils";

export type ProblemData = AssignmentProblemSet & ProblemSetInAssignment;

const CreateEditRoundContest = () => {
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
    })
    .refine(data => data.closeAt > data.openAt, {
      message: "End time must be after start time",
      path: ["closeAt"],
    })
    .refine(data => data.closeAt > data.publicTime, {
      message: "End time must be after public time",
      path: ["closeAt"],
    });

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
        submitLimit,
        mixedOrder,
      }) => ({
        ...problemSetDto,
        problemSetId: problemSetDto.id,
        scorePercent,
        duration,
        allowViewDetail,
        allowViewScore,
        submitLimit,
        mixedOrder,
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
    getNameContest();
    if (!assignmentId) {
      return;
    }
    fillData();
  }, [assignmentId, fillData, getNameContest]);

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
      daily: false,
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
      await createAssignment(data);
      showMessageSuccess(
        intl.formatMessage({
          id: "common.message.success",
        })
      );
      router.push(`${APP_ROUTERS.TEACHER_LIST_CONTEST}/${contestId}`);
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
    return (
      Math.round(totalScorePercent) === 100 ||
      Math.round(totalScorePercent) === 0
    );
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

      const dataEditProblem: EditProblemAssignmentParam = {
        assignmentUpdateDto: {
          openAt: data.openAt,
          closeAt: data.closeAt,
          publicTime: data.publicTime,
          daily: false,
          name: data.name,
          maxScore: data.maxScore,
        },
        problemInAssignmentDto: data.problemSetsInAssignment,
      };
      await editAssignment(assignmentId ?? "", dataEditProblem);
      await editProblemAssignment(assignmentId ?? "", dataEditProblem);

      showMessageSuccess(
        intl.formatMessage({
          id: "common.message.success",
        })
      );
      router.push(`${APP_ROUTERS.TEACHER_LIST_CONTEST}/${contestId}`);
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
      <div className="mx-auto mt-8 flex w-[90%] flex-col gap-3 rounded-3xl border bg-white p-8 shadow-xl">
        <span className="text-3xl font-bold">
          {`${
            assignmentId ? "Edit" : "Create"
          } assignment - Contest ${nameContest}`}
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
        <Button
          name="Add exam"
          className="w-fit rounded-lg bg-freshGreen text-white"
          onClick={() => {
            setIsOpenModalUpdate(true);
          }}
        />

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
